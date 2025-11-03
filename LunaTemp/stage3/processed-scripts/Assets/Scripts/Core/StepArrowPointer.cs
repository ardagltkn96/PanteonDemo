using UnityEngine;
using System.Collections;

[DisallowMultipleComponent]
public class StepArrowPointer : MonoBehaviour
{
    [Header("Assign")]
    public Transform followTarget;          // player
    public Transform arrowTransform;        // okun döneceği/konumlanacağı transform (genelde bu objenin kendisi)
    public GameObject arrowVisual;          // mesh/ikon; sadece bunu aç/kapat
    public int startAfterIndex = 1;         // ilk step bittikten sonra görün (0=hemen)

    [Header("Follow")]
    public float followRadius = 0.8f;
    public float moveSmooth = 12f;

    [Header("Ground")]
    public bool stickToGround = true;
    public LayerMask groundMask = ~0;
    public float arrowHeight = 0.05f;

    [Header("Look")]
    public float rotateSpeed = 14f;
    public float hideDistance = 0.25f;

    ScenarioStepZone _cur;

    void Awake()
    {
        if (!arrowTransform) arrowTransform = transform;
        if (arrowVisual) arrowVisual.SetActive(false);   // başlangıçta gizli
    }

    void OnEnable()
    {
        StartCoroutine(Co_Hook());
    }

    IEnumerator Co_Hook()
    {
        while (ScenarioDirector.I == null) yield return null;
        ScenarioDirector.I.StepChanged += OnStepChanged;
        OnStepChanged(ScenarioDirector.I.CurrentIndex);
    }

    void OnDisable()
    {
        if (ScenarioDirector.I != null)
            ScenarioDirector.I.StepChanged -= OnStepChanged;
    }

    void OnStepChanged(int index)
    {
        _cur = ScenarioDirector.I.Current;

        bool allowByStep = (index >= startAfterIndex);
        if (arrowVisual) arrowVisual.SetActive(allowByStep);
    }

    void LateUpdate()
    {
        if (!followTarget || _cur == null || arrowTransform == null || arrowVisual == null) return;
        if (!arrowVisual.activeSelf) return;

        Vector3 basePos = followTarget.position;
        Vector3 guidePos = _cur.GetGuidePoint();
        Vector3 to = guidePos - basePos; to.y = 0f;

        // hedefe çok yakınsa sadece görseli gizle/göster
        bool show = to.magnitude > hideDistance;
        if (arrowVisual.activeSelf != show) arrowVisual.SetActive(show);
        if (!show) return;

        Vector3 pos = basePos + to.normalized * followRadius;

        if (stickToGround &&
            Physics.Raycast(pos + Vector3.up * 2f, Vector3.down, out var hit, 4f, groundMask, QueryTriggerInteraction.Ignore))
            pos = hit.point + Vector3.up * arrowHeight;
        else
            pos.y = basePos.y + arrowHeight;

        arrowTransform.position = Vector3.Lerp(arrowTransform.position, pos, Time.deltaTime * moveSmooth);

        if (to.sqrMagnitude > 0.0001f)
        {
            Quaternion want = Quaternion.LookRotation(to.normalized, Vector3.up);
            arrowTransform.rotation = Quaternion.Slerp(arrowTransform.rotation, want, Time.deltaTime * rotateSpeed);
        }
    }
}
