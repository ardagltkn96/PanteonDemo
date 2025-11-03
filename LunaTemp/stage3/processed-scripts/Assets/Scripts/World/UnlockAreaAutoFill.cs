using UnityEngine;
using UnityEngine.UI;
using TMPro;

[RequireComponent(typeof(Collider))]
public class UnlockAreaAutoFill : MonoBehaviour
{
    [Header("World UI (inside locked visual)")]
    public Image baseImage;           // optional white ring
    public Image fillImage;           // green ring (Filled/Radial360)
    public TMP_Text costText;         // “50” label

    [Header("Cost & Timing")]
    [Min(0)] public int totalCost = 50;         // required money
    [Min(0.1f)] public float finishingSeconds = 5f; // time to finish if funds are sufficient
    [Range(0f, 20f)] public float fillSmooth = 8f;  // UI smoothing speed

    [Header("Targets")]
    public GameObject lockedVisual;   // visible while locked
    public GameObject areaContent;    // enabled when unlocked
    
    [Header("Reveal Animation")]
    public bool animateReveal = true;
    [Min(0.05f)] public float revealDuration = 0.25f;
    public AnimationCurve revealCurve = AnimationCurve.EaseInOut(0, 0, 1, 1);
    
    [Header("Camera Focus")]
    public bool focusCameraOnUnlock = true;
    public Collider focusBounds;                    // the area to frame (trigger box)
    [Min(0.5f)] public float focusFraming = 1.10f;  // 1 = exact fit, >1 farther, <1 closer
    public float focusTravelTime = 1.4f;
    public float focusHoldTime   = 2.0f;
    public AnimationCurve focusEase = AnimationCurve.EaseInOut(0,0,1,1);
    
   
    [Header("Post Focus")]
    public GameObject stairsRoot;               
    public bool enableStairsAfterFocus = true; 
    
    public System.Action OnUnlocked;



    // runtime
    int _remaining;
    bool _playerInside, _unlocked;
    float _spendAcc;                  // accumulated fractional coins to spend
    float _coinRate;                  // coins per second (computed)

    void Reset()
    {
        var c = GetComponent<Collider>();
        c.isTrigger = true;
    }

    void Start()
    {
        _remaining = Mathf.Max(0, totalCost);
        _coinRate = (_remaining <= 0) ? 0f : (_remaining / Mathf.Max(0.1f, finishingSeconds));

        if (areaContent) areaContent.SetActive(false);
        if (lockedVisual) lockedVisual.SetActive(true);

        // UI setup
        if (fillImage)
        {
            fillImage.type = Image.Type.Filled;
            fillImage.fillMethod = Image.FillMethod.Radial360;
            fillImage.fillOrigin = (int)Image.Origin360.Top;
            fillImage.fillClockwise = true;
            fillImage.color = Color.green;
            fillImage.fillAmount = Progress01();
        }
        if (baseImage)
        {
            baseImage.type = Image.Type.Simple;
            baseImage.color = Color.white;
        }
        if (costText) costText.text = _remaining.ToString();

        // no cost -> unlock immediately
        if (_remaining == 0) UnlockNow();
    }

    void Update()
    {
        if (_unlocked || !_playerInside || _remaining <= 0) return;

        // accumulate coins to spend at the computed rate
        _spendAcc += _coinRate * Time.deltaTime;

        int want = Mathf.FloorToInt(_spendAcc);
        int spent = 0;

        for (int i = 0; i < want && _remaining > 0; i++)
        {
            if (GameManager.I && GameManager.I.TrySpend(1))
            {
                _remaining--;
                spent++;
            }
            else break; // out of funds -> pause
        }

        _spendAcc -= spent; // keep fractional remainder

        // update UI
        if (costText) costText.text = _remaining.ToString();

        float targetFill = Progress01(); // paid ratio
        if (fillImage)
            fillImage.fillAmount = Mathf.MoveTowards(fillImage.fillAmount, targetFill, Time.deltaTime * fillSmooth);

        if (_remaining <= 0) UnlockNow();
    }
    
    System.Collections.IEnumerator RevealArea()
    {
        if (!areaContent) yield break;
        
        Transform t = areaContent.transform;
        Vector3 finalScale = t.localScale;

        areaContent.SetActive(true);
        t.localScale = Vector3.zero;

        float tLerp = 0f;
        while (tLerp < revealDuration)
        {
            tLerp += Time.deltaTime;
            float k = Mathf.Clamp01(tLerp / revealDuration);
            float e = revealCurve != null ? revealCurve.Evaluate(k) : k;
            t.localScale = Vector3.LerpUnclamped(Vector3.zero, finalScale, e);
            yield return null;
        }
        t.localScale = finalScale;
    }
    
 System.Collections.IEnumerator FocusCamera()
 {
    if (!Camera.main || !areaContent) yield break;

    Camera camComp = Camera.main;
    Transform cam = camComp.transform;

    Vector3 originalPos = cam.position;
    Quaternion originalRot = cam.rotation;

    // Use user bounds if assigned, else fallback to renderers
    Bounds b = focusBounds ? focusBounds.bounds : GetContentBounds(areaContent);
    Vector3 center = b.center;
    Vector3 ext    = b.extents;

    // Current camera azimuth (horizontal only) so we never go under/over weirdly
    Vector3 dirXZ = Vector3.ProjectOnPlane(cam.position - center, Vector3.up);
    if (dirXZ.sqrMagnitude < 0.0001f) dirXZ = Vector3.back; // fallback
    dirXZ.Normalize();

    // --- compute distance to FIT bounds tightly in view ---
    // Project 8 corners on camera right/up to get the half-width/half-height in screen plane
    Vector3 right = cam.right;
    Vector3 up    = cam.up;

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

    // Single control: push/pull with focusFraming
    float dist = fitDist * Mathf.Max(0.5f, focusFraming);

    // Final target pos: horizontal orbit + safe height (center top + small margin)
    float safeY = center.y + ext.y + 0.5f; // constant margin; no inspector clutter
    Vector3 targetPos = center + dirXZ * dist;
    targetPos.y = Mathf.Max(safeY, originalPos.y); // don’t dip below your current eye-level

    Quaternion targetRot = Quaternion.LookRotation(center - targetPos, Vector3.up);

    // Pause systems while focusing
    FollowCamera.isPaused = true;
    PlayerController.isPaused = true;

    // Travel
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

    // Return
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


    static Bounds GetContentBounds(GameObject root)
    {
        var rends = root.GetComponentsInChildren<Renderer>(true);
        if (rends.Length == 0)
            return new Bounds(root.transform.position, Vector3.one);

        Bounds b = new Bounds(rends[0].bounds.center, rends[0].bounds.size);
        for (int i = 1; i < rends.Length; i++) b.Encapsulate(rends[i].bounds);
        return b;
    }
    

    float Progress01()
    {
        if (totalCost <= 0) return 1f;
        return 1f - (_remaining / (float)totalCost);
    }

    void UnlockNow()
    {
        _unlocked = true;

        if (lockedVisual) lockedVisual.SetActive(false);

        // hide UI group
        if (fillImage) fillImage.transform.parent.gameObject.SetActive(false);
        else if (baseImage) baseImage.transform.parent.gameObject.SetActive(false);

        // do reveal, then focus
        StartCoroutine(DoRevealAndFocus());

        enabled = false;
        
        OnUnlocked?.Invoke();

    }
    System.Collections.IEnumerator DoRevealAndFocus()
    {
        if (areaContent)
        {
            if (animateReveal) yield return StartCoroutine(RevealArea());
            else areaContent.SetActive(true);
        }

        if (focusCameraOnUnlock)
            yield return StartCoroutine(FocusCamera());
        
        if (enableStairsAfterFocus && stairsRoot)
        {
            stairsRoot.SetActive(true);
            var esc = stairsRoot.GetComponent<EscalatorController>();
            if (esc) esc.enabled = true;   
            yield return StartCoroutine(RevealTarget(stairsRoot, revealDuration, revealCurve));
        }

    }
    
    System.Collections.IEnumerator RevealTarget(GameObject go, float dur, AnimationCurve curve)
    {
        if (!go) yield break;
        go.SetActive(true);
        var t = go.transform;
        Vector3 final = t.localScale;
        t.localScale = Vector3.zero;

        float tt = 0f;
        while (tt < dur)
        {
            tt += Time.deltaTime;
            float k = Mathf.Clamp01(tt / Mathf.Max(0.01f, dur));
            float e = (curve != null ? curve.Evaluate(k) : k);
            t.localScale = Vector3.LerpUnclamped(Vector3.zero, final, e);
            yield return null;
        }
        t.localScale = final;
    }

    



    void OnTriggerEnter(Collider other) { if (other.CompareTag("Player")) _playerInside = true; }
    void OnTriggerExit(Collider other)  { if (other.CompareTag("Player")) _playerInside = false; }
}
