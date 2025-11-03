using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

[RequireComponent(typeof(Collider))]
public class ScenarioStepZone : MonoBehaviour
{
    [Header("Gate")]
    public bool onlyWhenActive = true;          // aktif değilken girişte hiçbir şey yapma
    public bool completeOnEnter = false;        // direkt tamamla (fill yoksa)
    public bool autoCompleteAfterFill = true;   // fill bittiğinde tamamla

    [Header("Fill (optional)")]
    public Image fillImage;                     // Radial360
    [Min(0.1f)] public float fillSeconds = 2f;  // gerçek dolum süresi
    [Range(0f, 20f)] public float fillSmooth = 8f;

    [Header("Guidance (optional)")]
    public bool guidancePulseWhileWaiting = true;
    [Min(0.2f)] public float guidancePulseSeconds = 1.2f; // beklerken nabız

    [Header("On Complete")]
    public List<GameObject> activateOnComplete = new List<GameObject>();
    public bool focusCamera = false;
    public Collider focusBounds;
    [Min(0.5f)] public float focusFraming = 1.1f;
    public float focusTravelTime = 1.2f;
    public float focusHoldTime = 1.6f;
    public AnimationCurve focusEase = AnimationCurve.EaseInOut(0,0,1,1);
    
    public Transform guideAnchor;

    bool _active;
    bool _running;
    float _uiFill;          // 0..1 (ekranda)
    float _targetFill;      // 0..1 (hedef)
    Coroutine _guidanceCo;

    void Reset()
    {
        var c = GetComponent<Collider>();
        c.isTrigger = true;
    }

    void Awake()
    {
        ScenarioDirector.I?.Register(this);
        if (fillImage)
        {
            fillImage.type = Image.Type.Filled;
            fillImage.fillMethod = Image.FillMethod.Radial360;
            fillImage.fillOrigin = (int)Image.Origin360.Top;
            fillImage.fillClockwise = true;
            fillImage.fillAmount = 0f;
        }
    }

    void OnEnable()
    {
        if (ScenarioDirector.I && !ScenarioDirector.I.steps.Contains(this))
            ScenarioDirector.I.Register(this);
    }
    
    public Vector3 GetGuidePoint()
    {
        return guideAnchor ? guideAnchor.position : transform.position;
    }

    public void SetStepActive(bool v)
    {
        _active = v;
        StopGuidance();
        if (_active && guidancePulseWhileWaiting && fillImage)
            _guidanceCo = StartCoroutine(Co_GuidancePulse());
        if (!_active && fillImage)
        {
            _targetFill = 0f;
            fillImage.fillAmount = 0f;
        }
        _running = false;
    }

    void OnTriggerEnter(Collider other)
    {
        if (!other.CompareTag("Player")) return;
        if (onlyWhenActive && !_active) return;
        if (_running) return;

        if (fillImage)
        {
            StopGuidance();                  // gerçek doluma geç
            StartCoroutine(Co_RunFillThenComplete());
        }
        else if (completeOnEnter)
        {
            StartCoroutine(Co_Complete());
        }
    }

    IEnumerator Co_GuidancePulse()
    {
        while (true)
        {
            float t = 0f;
            while (t < guidancePulseSeconds)
            {
                t += Time.deltaTime;
                float k = Mathf.PingPong(t, guidancePulseSeconds * 0.5f) / (guidancePulseSeconds * 0.5f);
                _targetFill = Mathf.Lerp(0.15f, 0.85f, k);
                if (fillImage)
                {
                    _uiFill = Mathf.MoveTowards(_uiFill, _targetFill, Time.deltaTime * fillSmooth);
                    fillImage.fillAmount = _uiFill;
                }
                yield return null;
            }
            yield return null;
        }
    }

    IEnumerator Co_RunFillThenComplete()
    {
        _running = true;
        float t = 0f;
        while (t < fillSeconds)
        {
            t += Time.deltaTime;
            _targetFill = Mathf.InverseLerp(0f, fillSeconds, t);
            if (fillImage)
            {
                _uiFill = Mathf.MoveTowards(_uiFill, _targetFill, Time.deltaTime * fillSmooth);
                fillImage.fillAmount = _uiFill;
            }
            yield return null;
        }
        if (fillImage) { _targetFill = 1f; fillImage.fillAmount = 1f; }
        if (autoCompleteAfterFill) yield return Co_Complete();
        _running = false;
    }

    IEnumerator Co_Complete()
    {
        foreach (var go in activateOnComplete)
            if (go) go.SetActive(true);

        if (focusCamera) yield return StartCoroutine(FocusCamera());

        ScenarioDirector.I?.MarkCompleted(this);
    }

    void StopGuidance()
    {
        if (_guidanceCo != null) StopCoroutine(_guidanceCo);
        _guidanceCo = null;
    }

    IEnumerator FocusCamera()
    {
        if (!Camera.main) yield break;

        var camComp = Camera.main;
        var cam = camComp.transform;

        Vector3 originalPos = cam.position;
        Quaternion originalRot = cam.rotation;

        Bounds b = focusBounds ? focusBounds.bounds : GetSelfBounds();
        Vector3 center = b.center;
        Vector3 ext = b.extents;

        Vector3 dirXZ = Vector3.ProjectOnPlane(cam.position - center, Vector3.up);
        if (dirXZ.sqrMagnitude < 0.0001f) dirXZ = Vector3.back;
        dirXZ.Normalize();

        Vector3 right = cam.right;
        Vector3 up = cam.up;
        float halfW = 0f, halfH = 0f;
        for (int sx = -1; sx <= 1; sx += 2)
        for (int sy = -1; sy <= 1; sy += 2)
        for (int sz = -1; sz <= 1; sz += 2)
        {
            Vector3 v = new Vector3(ext.x * sx, ext.y * sy, ext.z * sz);
            halfW = Mathf.Max(halfW, Mathf.Abs(Vector3.Dot(v, right)));
            halfH = Mathf.Max(halfH, Mathf.Abs(Vector3.Dot(v, up)));
        }

        float vFov = camComp.fieldOfView * Mathf.Deg2Rad;
        float hFov = 2f * Mathf.Atan(Mathf.Tan(vFov * 0.5f) * camComp.aspect);
        float needW = halfW / Mathf.Tan(hFov * 0.5f);
        float needH = halfH / Mathf.Tan(vFov * 0.5f);
        float fitDist = Mathf.Max(needW, needH);
        float dist = fitDist * Mathf.Max(0.5f, focusFraming);

        float safeY = center.y + ext.y + 0.5f;
        Vector3 targetPos = center + dirXZ * dist; targetPos.y = Mathf.Max(safeY, originalPos.y);
        Quaternion targetRot = Quaternion.LookRotation(center - targetPos, Vector3.up);

        FollowCamera.isPaused = true;
        PlayerController.isPaused = true;

        float t = 0f;
        while (t < 1f)
        {
            t += Time.deltaTime / Mathf.Max(0.0001f, focusTravelTime);
            float e = focusEase != null ? focusEase.Evaluate(Mathf.Clamp01(t)) : Mathf.Clamp01(t);
            cam.position = Vector3.Lerp(originalPos, targetPos, e);
            cam.rotation = Quaternion.Slerp(originalRot, targetRot, e);
            yield return null;
        }

        yield return new WaitForSeconds(focusHoldTime);

        t = 0f;
        while (t < 1f)
        {
            t += Time.deltaTime / Mathf.Max(0.0001f, focusTravelTime);
            float e = focusEase != null ? focusEase.Evaluate(Mathf.Clamp01(t)) : Mathf.Clamp01(t);
            cam.position = Vector3.Lerp(targetPos, originalPos, e);
            cam.rotation = Quaternion.Slerp(targetRot, originalRot, e);
            yield return null;
        }

        PlayerController.isPaused = false;
        FollowCamera.isPaused = false;
    }

    Bounds GetSelfBounds()
    {
        var rends = GetComponentsInChildren<Renderer>(true);
        if (rends.Length == 0) return new Bounds(transform.position, Vector3.one);
        Bounds b = new Bounds(rends[0].bounds.center, rends[0].bounds.size);
        for (int i = 1; i < rends.Length; i++) b.Encapsulate(rends[i].bounds);
        return b;
    }
}
