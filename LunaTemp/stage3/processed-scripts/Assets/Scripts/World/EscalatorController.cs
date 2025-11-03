using System.Collections.Generic;
using UnityEngine;

[DisallowMultipleComponent]
public class EscalatorController : MonoBehaviour
{
    [Header("Path")]
    public Transform bottomPoint;
    public Transform topPoint;

    [Header("Steps")]
    public Transform stepsParent;
    public float speed = 0.6f;                 // m/sn
    public bool isGoingUp = true;              // true=yukarı, false=aşağı
    [Min(0f)] public float stepGapMeters = 0.02f; // Sadece son->ilk arasında ekstra boşluk (m)

    [Header("Usage Gate")]
    public bool allowUse = false;
    public UnityEngine.AI.OffMeshLink upLink;
    public UnityEngine.AI.OffMeshLink downLink;

    [Header("Alignment")]
    public bool keepStepsLevel = true;
    public Vector3 rotationOffsetEuler;
    public float lateralOffset = 0f;
    public float heightOffset = 0f;
    public float rollDegrees = 0f;

    [Header("Scale")]
    public bool overrideStepScale = false;
    public Vector3 stepScale = Vector3.one;

    readonly List<Transform> _steps = new List<Transform>();
    readonly List<float> _t = new List<float>();           // 0..1 param (her step’in yolu üzerindeki konumu)
    float _length;
    float _tStep;                               // komşu stepler arası eşit t farkı (wrap hariç)

    void OnEnable()
    {
        ApplyUsageGate();
        Rebuild();
    }

    void Update()
    {
        if (_steps.Count == 0 || _length < 0.01f) return;

        // yön
        float dirSign = isGoingUp ? 1f : -1f;
        float deltaT = (dirSign * speed * Time.deltaTime) / _length;

        Vector3 a = bottomPoint.position, b = topPoint.position;

        for (int i = 0; i < _steps.Count; i++)
        {
            float ti = _t[i] + deltaT;
            if (ti > 1f) ti -= 1f;
            else if (ti < 0f) ti += 1f;
            _t[i] = ti;

            PlaceStep(_steps[i], ti, a, b);
        }
    }

    [ContextMenu("Rebuild Escalator")]
    public void Rebuild()
    {
        _steps.Clear();
        _t.Clear();

        if (!bottomPoint || !topPoint || !stepsParent)
        {
            Debug.LogWarning($"{name}: Escalator setup eksik.");
            return;
        }

        _length = Vector3.Distance(bottomPoint.position, topPoint.position);
        if (_length < 0.01f) _length = 0.01f;

        // stepleri topla
        for (int i = 0; i < stepsParent.childCount; i++)
            _steps.Add(stepsParent.GetChild(i));
        if (_steps.Count == 0) return;

        // Dikişte fazladan boşluk (son->ilk). Diğer tüm komşular arası eşit t farkı.
        float wrapGapT = Mathf.Max(0f, stepGapMeters) / _length; // 0..1
        wrapGapT = Mathf.Min(wrapGapT, 0.95f);                   // aşırı büyükse güvenlik
        _tStep = (1f - wrapGapT) / _steps.Count;

        Vector3 a = bottomPoint.position, b = topPoint.position;
        for (int i = 0; i < _steps.Count; i++)
        {
            float ti = (i * _tStep) % 1f; // son->ilk arası fark: _tStep + wrapGapT
            _t.Add(ti);
            PlaceStep(_steps[i], ti, a, b);
        }

        ApplyUsageGate();
    }

    public void SetAllowUse(bool value)
    {
        allowUse = value;
        ApplyUsageGate();
    }

    // Tek noktadan pozisyon/rotasyon/ölçek
    void PlaceStep(Transform step, float t01, Vector3 a, Vector3 b)
    {
        Vector3 dir = (b - a).normalized;

        Quaternion baseRot = keepStepsLevel
            ? Quaternion.LookRotation(dir, Vector3.up)
            : Quaternion.LookRotation(dir, Vector3.Cross(Vector3.Cross(Vector3.up, dir), dir).normalized);

        Vector3 right = baseRot * Vector3.right;

        Vector3 basePos = Vector3.Lerp(a, b, t01);
        Vector3 pos = basePos + right * lateralOffset + Vector3.up * heightOffset;

        Quaternion rot =
            baseRot *
            Quaternion.AngleAxis(rollDegrees, Vector3.forward) *
            Quaternion.Euler(rotationOffsetEuler);

        step.position = pos;
        step.rotation = rot;

        if (overrideStepScale) step.localScale = stepScale;
    }

    void ApplyUsageGate()
    {
        if (upLink)   upLink.enabled   = allowUse && isGoingUp;
        if (downLink) downLink.enabled = allowUse && !isGoingUp;
    }
}
