using UnityEngine;
using UnityEngine.UI;
using TMPro;
using System.Collections;

[RequireComponent(typeof(Collider))]
public class PaintUnlockArea : MonoBehaviour
{
    [Header("UI Ring")]
    public Image baseImage;
    public Image fillImage;
    public TMP_Text costText;

    [Header("Cost & Timing")]
    [Min(0)] public int totalCost = 50;
    [Min(0.1f)] public float finishingSeconds = 5f;
    [Range(0f, 20f)] public float fillSmooth = 8f;

    [Header("Targets")]
    public GameObject lockedVisual;
    public GameObject areaContent;

    [Header("Reveal")]
    public bool animateReveal = true;
    public float revealDuration = 0.25f;
    public AnimationCurve revealCurve = AnimationCurve.EaseInOut(0,0,1,1);

    [Header("Focus (simple)")]
    public bool focusCameraOnUnlock = true;
    public Transform focusCameraPose;       // <-- BoardCamPos (pos+rot)
    public float focusTravelTime = 0.6f;
    public AnimationCurve focusEase = AnimationCurve.EaseInOut(0,0,1,1);
    public bool overrideFov = true;         // false yaparsan mevcut FOV korunur
    public float focusFov = 38f;
    public bool holdUntilRelease = true;    // boyama bitene kadar kilitle

    [Header("Step Visuals")]
    public GameObject stepArrow;
    public CanvasGroup[] dimCanvas;
    [Range(0f,1f)] public float dimAlpha = 0.45f;

    [Header("Timing Gate")]
    public bool requireMinFillTime = true;  // finishingSeconds kadar minimum bekle

    [Header("UI Switch (on focus)")]
    public GameObject[] uiEnableOnFocus;    // açılacaklar
    public GameObject[] uiDisableOnFocus;   // kapanacaklar
    public bool revertUIOnRelease = true;

    public System.Action OnUnlocked;

    // runtime
    int _remaining;
    bool _playerInside, _unlocked;
    float _elapsed, _spendAcc, _coinRate;

    // cam state
    Vector3 _camPos0; Quaternion _camRot0; float _camFov0;
    bool _isHolding;

    void Reset(){ var c = GetComponent<Collider>(); c.isTrigger = true; }

    void Start()
    {
        _remaining = Mathf.Max(0, totalCost);
        _coinRate  = (_remaining <= 0) ? 0f : (_remaining / Mathf.Max(0.1f, finishingSeconds));

        if (areaContent) areaContent.SetActive(false);
        if (lockedVisual) lockedVisual.SetActive(true);

        if (fillImage)
        {
            fillImage.type = Image.Type.Filled;
            fillImage.fillMethod = Image.FillMethod.Radial360;
            fillImage.fillOrigin = (int)Image.Origin360.Top;
            fillImage.fillClockwise = true;
            fillImage.fillAmount = Progress01();
        }
        if (baseImage) baseImage.type = Image.Type.Simple;
        if (costText)  costText.text  = _remaining.ToString();

        ApplyCanvasDim(true);
        if (stepArrow) stepArrow.SetActive(false);

        if (_remaining == 0) UnlockNow();
        _elapsed = 0f;
    }

    void Update()
    {
        if (_unlocked || !_playerInside) return;

        _elapsed += Time.deltaTime;

        if (_remaining > 0)
        {
            _spendAcc += _coinRate * Time.deltaTime;
            int want = Mathf.FloorToInt(_spendAcc);
            int spent = 0;
            for (int i = 0; i < want && _remaining > 0; i++)
            {
                if (GameManager.I && GameManager.I.TrySpend(1)) { _remaining--; spent++; }
                else break;
            }
            _spendAcc -= spent;
            if (costText) costText.text = _remaining.ToString();
        }

        float paid = Progress01();
        float time = (finishingSeconds > 0f) ? Mathf.Clamp01(_elapsed / finishingSeconds) : 1f;
        float targetFill = requireMinFillTime ? Mathf.Min(paid, time) : paid;
        if (fillImage) fillImage.fillAmount = Mathf.MoveTowards(fillImage.fillAmount, targetFill, Time.deltaTime * fillSmooth);

        if (_remaining <= 0 && (!requireMinFillTime || _elapsed >= finishingSeconds))
            UnlockNow();
    }

    public void SetStepArmed(bool armed)
    {
        ApplyCanvasDim(!armed);
        if (stepArrow) stepArrow.SetActive(armed && !_unlocked);
    }

    void ApplyCanvasDim(bool dim)
    {
        if (dimCanvas == null) return;
        float a = dim ? dimAlpha : 1f;
        for (int i = 0; i < dimCanvas.Length; i++)
        {
            var cg = dimCanvas[i]; if (!cg) continue;
            cg.alpha = a; cg.interactable = !dim; cg.blocksRaycasts = !dim;
        }
    }

    float Progress01() => (totalCost <= 0) ? 1f : 1f - (_remaining / (float)totalCost);

    void UnlockNow()
    {
        _unlocked = true;

        if (lockedVisual) lockedVisual.SetActive(false);
        if (fillImage) fillImage.transform.parent.gameObject.SetActive(false);
        else if (baseImage) baseImage.transform.parent.gameObject.SetActive(false);

        ApplyCanvasDim(false);
        if (stepArrow) stepArrow.SetActive(false);

        StartCoroutine(DoRevealAndFocus());
        enabled = false;

        OnUnlocked?.Invoke();
    }

    IEnumerator DoRevealAndFocus()
    {
        if (areaContent)
        {
            if (animateReveal) yield return RevealArea(areaContent, revealDuration, revealCurve);
            else areaContent.SetActive(true);
        }

        if (focusCameraOnUnlock) yield return FocusCinematic();
    }

    IEnumerator RevealArea(GameObject go, float dur, AnimationCurve curve)
    {
        if (!go) yield break;
        var t = go.transform;
        Vector3 final = t.localScale;
        go.SetActive(true);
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

    IEnumerator FocusCinematic()
    {
        var cam = Camera.main; if (!cam) yield break;

        _camPos0 = cam.transform.position;
        _camRot0 = cam.transform.rotation;
        _camFov0 = cam.fieldOfView;

        Vector3 p1 = focusCameraPose ? focusCameraPose.position : cam.transform.position;
        Quaternion r1 = focusCameraPose ? focusCameraPose.rotation : cam.transform.rotation;

        FollowCamera.isPaused = true;
        PlayerController.isPaused = true;

        float t = 0f;
        while (t < 1f)
        {
            t += Time.deltaTime / Mathf.Max(0.0001f, focusTravelTime);
            float e = focusEase != null ? focusEase.Evaluate(Mathf.Clamp01(t)) : Mathf.Clamp01(t);
            cam.transform.position = Vector3.Lerp(_camPos0, p1, e);
            cam.transform.rotation = Quaternion.Slerp(_camRot0, r1, e);
            if (overrideFov) cam.fieldOfView = Mathf.Lerp(_camFov0, focusFov, e);
            yield return null;
        }

        ApplyUISwitch(true);
        _isHolding = true;

        if (!holdUntilRelease)
        {
            yield return new WaitForSeconds(0.5f);
            ReleaseFocus();
        }
    }

    public void ReleaseFocus()
    {
        if (!_isHolding) return;
        _isHolding = false;
        StartCoroutine(Co_ReleaseFocus());
    }

    IEnumerator Co_ReleaseFocus()
    {
        var cam = Camera.main; if (!cam) yield break;

        ApplyUISwitch(false);

        float t = 0f;
        while (t < 1f)
        {
            t += Time.deltaTime / Mathf.Max(0.0001f, focusTravelTime);
            float e = focusEase != null ? focusEase.Evaluate(Mathf.Clamp01(t)) : Mathf.Clamp01(t);
            cam.transform.position = Vector3.Lerp(cam.transform.position, _camPos0, e);
            cam.transform.rotation = Quaternion.Slerp(cam.transform.rotation, _camRot0, e);
            cam.fieldOfView = Mathf.Lerp(cam.fieldOfView, _camFov0, e);
            yield return null;
        }

        PlayerController.isPaused = false;
        FollowCamera.isPaused = false;
    }

    void ApplyUISwitch(bool focused)
    {
        if (focused)
        {
            SetGroupActive(uiDisableOnFocus, false);
            SetGroupActive(uiEnableOnFocus,  true);
        }
        else if (revertUIOnRelease)
        {
            SetGroupActive(uiEnableOnFocus,  false);
            SetGroupActive(uiDisableOnFocus, true);
        }
    }

    static void SetGroupActive(GameObject[] arr, bool v)
    {
        if (arr == null) return;
        for (int i = 0; i < arr.Length; i++) if (arr[i]) arr[i].SetActive(v);
    }

    void OnTriggerEnter(Collider other){ if (other.CompareTag("Player")) _playerInside = true; }
    void OnTriggerExit (Collider other){ if (other.CompareTag("Player")) _playerInside = false; }
}
