using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;
using TMPro;

[DisallowMultipleComponent]
public class BoardPainter : MonoBehaviour
{
    [Header("Board")]
    public Renderer boardRenderer;
    public int textureSize = 1024;
    public LayerMask paintLayer = ~0;

    [Header("Brush")]
    public Color brushColor = Color.yellow;
    [Range(1,128)] public int brushRadius = 32;

    [Tooltip("Global swerve strength for free motion (when ray briefly misses)")]
    public float swerveSensitivity = 0.85f;

    [Tooltip("When ray hits the board, how much we still allow swerve (0=only ray, 1=only swerve)")]
    [Range(0f,1f)] public float onBoardSwerve = 0.12f;

    [Tooltip("Max UV step per frame (0 disables clamp). Set higher if you want looser feel.")]
    public float maxUVStep = 0.02f;

    [Header("Completion")]
    [Range(0.90f, 1f)] public float completionThreshold = 0.995f; // %99.5

    [Header("UI")]
    public TMP_Text percentLabel;

    static readonly List<RaycastResult> _uiHits = new List<RaycastResult>();

    // Painting buffers (fast)
    Texture2D _tex;
    Color32[] _pixels;     // whole texture cache
    byte[] _coverage;      // 0=never painted, 1=painted at least once
    Color32 _brush32;

    int _paintedCount, _totalCount;
    Camera _cam;
    Collider _coll;
    Material _mat;

    bool _enabled;
    bool _framePainted;

    Vector2 _lastUV;
    bool _hasLast;

    Vector2 _lastScreenPos;
    bool _hasScreenPos;

    void Awake()
    {
        _cam = Camera.main;
        if (!boardRenderer) boardRenderer = GetComponentInChildren<Renderer>();

        // Ensure MeshCollider on the painted mesh
        var go = boardRenderer.gameObject;
        var mf = go.GetComponent<MeshFilter>();
        var mc = go.GetComponent<MeshCollider>();
        if (!mc) mc = go.AddComponent<MeshCollider>();
        if (mf && mf.sharedMesh)
        {
            mc.sharedMesh = mf.sharedMesh;
            mc.convex = false;
        }
        _coll = mc;

        _mat = boardRenderer.material;

        // Build safety: lock ray to the board's layer (prefab/scene mismatch olmasın)
        paintLayer = 1 << boardRenderer.gameObject.layer;

        // Create white texture + fast buffers
        _tex = new Texture2D(textureSize, textureSize, TextureFormat.RGBA32, false);
        _tex.wrapMode = TextureWrapMode.Clamp;
        _tex.filterMode = FilterMode.Bilinear;

        _pixels = new Color32[textureSize * textureSize];
        for (int i = 0; i < _pixels.Length; i++) _pixels[i] = new Color32(255, 255, 255, 255);
        _tex.SetPixels32(_pixels);
        _tex.Apply(false, false);

        _coverage = new byte[_pixels.Length];
        _brush32 = brushColor;

        if (_mat != null)
        {
            if (_mat.HasProperty("_MainTex")) _mat.SetTexture("_MainTex", _tex); // Built-in
            if (_mat.HasProperty("_BaseMap")) _mat.SetTexture("_BaseMap", _tex); // URP
        }

        _paintedCount = 0;
        _totalCount = textureSize * textureSize;
        UpdatePercentUI();

        // her sahnede garanti olsun
        EnablePainting(true);
    }

    public void EnablePainting(bool on)
    {
        _enabled = on;
        _hasLast = false;
        _hasScreenPos = false;
    }

    void Update()
    {
        if (!_enabled || _cam == null) return;

        // -------- Input (PC + Mobile güvenli) --------
        bool isDown;
        Vector2 pos;
        Vector2 delta;

#if UNITY_EDITOR || UNITY_STANDALONE
        isDown = Input.GetMouseButton(0);
        pos    = (Vector2)Input.mousePosition;
        delta  = isDown ? (Vector2)Input.mousePosition - _lastScreenPos : Vector2.zero;
#else
        isDown = Input.touchCount > 0;
        pos    = isDown ? (Vector2)Input.GetTouch(0).position : Vector2.zero;
        delta  = isDown ? Input.GetTouch(0).deltaPosition : Vector2.zero;
#endif
        // ---------------------------------------------

        // UI blocks painting (build-safe)
        if (IsPointerOverAnyUI(pos))
        {
            ResetStroke();
            LateApplyIfNeeded();
            return;
        }

        if (!isDown)
        {
            ResetStroke();
            LateApplyIfNeeded();
            return;
        }

        bool hitBoard = Physics.Raycast(_cam.ScreenPointToRay(pos), out var hit, 100f, paintLayer) && hit.collider == _coll;

        // Start stroke
        if (!_hasScreenPos || !_hasLast)
        {
            _lastScreenPos = pos;
            _hasScreenPos = true;

            if (hitBoard)
            {
                _lastUV = hit.textureCoord;
                _hasLast = true;

                Stamp(_lastUV);
            }
            else
            {
                // Don’t start until we’re actually on the board
                _hasLast = false;
            }

            LateApplyIfNeeded();
            return;
        }

        // Screen -> UV delta (normalized & time-normalized)
        Vector2 screen = new Vector2(Screen.width, Screen.height);
        Vector2 uvDelta = new Vector2(
            screen.x > 1 ? delta.x / screen.x : 0f,
            screen.y > 1 ? delta.y / screen.y : 0f
        ) * swerveSensitivity;

        // Clamp per-frame UV movement if desired
        if (maxUVStep > 0f)
        {
            float maxStep = maxUVStep * Mathf.Clamp01(Time.deltaTime * 60f);
            if (uvDelta.sqrMagnitude > maxStep * maxStep)
                uvDelta = uvDelta.normalized * maxStep;
        }

        // If ray hits, we mostly follow the ray UV, with a small swerve add.
        Vector2 targetUV;
        if (hitBoard)
        {
            Vector2 followRay = hit.textureCoord; // full pull to ray
            targetUV = followRay + uvDelta * onBoardSwerve;
        }
        else
        {
            // if ray misses briefly, keep moving by swerve so stroke doesn't stall
            targetUV = _lastUV + uvDelta;
        }

        // Clamp to texture edges so strokes don't stall at borders
        targetUV.x = Mathf.Clamp01(targetUV.x);
        targetUV.y = Mathf.Clamp01(targetUV.y);

        // Draw line from last to target
        StampLine(_lastUV, targetUV);

        _lastUV = targetUV;
        _lastScreenPos = pos;

        LateApplyIfNeeded();
    }

    void ResetStroke()
    {
        _hasLast = false;
        _hasScreenPos = false;
    }

    void LateApplyIfNeeded()
    {
        if (_framePainted)
        {
            _tex.SetPixels32(_pixels);
            _tex.Apply(false, false);
            _framePainted = false;
        }
    }

    // --- Painting core (fast, no GetPixel) ---
    void StampLine(Vector2 uvA, Vector2 uvB)
    {
        float dist = Vector2.Distance(uvA, uvB);
        int steps = Mathf.Max(1, Mathf.CeilToInt(dist * textureSize / Mathf.Max(1f, brushRadius * 0.33f)));

        for (int i = 0; i <= steps; i++)
        {
            float t = steps == 0 ? 1f : (i / (float)steps);
            Vector2 uv = Vector2.Lerp(uvA, uvB, t);
            Stamp(uv);
        }
    }

    void Stamp(Vector2 uv)
    {
        int cx = Mathf.RoundToInt(uv.x * (textureSize - 1));
        int cy = Mathf.RoundToInt(uv.y * (textureSize - 1));
        int r = brushRadius, r2 = r * r;

        int x0 = Mathf.Clamp(cx - r, 0, textureSize - 1);
        int x1 = Mathf.Clamp(cx + r, 0, textureSize - 1);
        int y0 = Mathf.Clamp(cy - r, 0, textureSize - 1);
        int y1 = Mathf.Clamp(cy + r, 0, textureSize - 1);

        int w = textureSize;

        for (int y = y0; y <= y1; y++)
        {
            int dy = y - cy;
            int dy2 = dy * dy;
            int row = y * w;

            for (int x = x0; x <= x1; x++)
            {
                int dx = x - cx;
                if (dx * dx + dy2 > r2) continue;

                int idx = row + x;
                if (_coverage[idx] == 0)
                {
                    _coverage[idx] = 1;
                    _paintedCount++;
                }
                _pixels[idx] = _brush32;
            }
        }

        _framePainted = true;
        UpdatePercentUI();
    }

    void UpdatePercentUI()
    {
        float ratio = _paintedCount / (float)_totalCount;
        int pctInt  = Mathf.RoundToInt(ratio * 100f);

        if (percentLabel) percentLabel.text = pctInt + "%";

        if (ratio >= completionThreshold || pctInt >= 100)
        {
            GameManager.I?.CompleteLevel();
            _enabled = false; // lock when complete (optional)
        }
    }

    // Build-safe UI check (IsPointerOverGameObject sadece EDITOR'da)
    bool IsPointerOverAnyUI(Vector2 screenPos)
    {
        if (EventSystem.current == null) return false;

        var data = new PointerEventData(EventSystem.current) { position = screenPos };
        _uiHits.Clear();
        EventSystem.current.RaycastAll(data, _uiHits);
        if (_uiHits.Count > 0) return true;

#if UNITY_EDITOR
        if (EventSystem.current.IsPointerOverGameObject()) return true;
#endif
        return false;
    }

    // --- UI hooks ---
    public void SetBrushColor(Color c)
    {
        brushColor = c;
        _brush32 = c;
    }

    public void SetBrushSize01(float t)
    {
        brushRadius = Mathf.RoundToInt(Mathf.Lerp(4, 80, Mathf.Clamp01(t)));
    }
}
