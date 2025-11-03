using UnityEngine;

[DisallowMultipleComponent]
public class LuggageTruckTarget : MonoBehaviour
{
    [Header("Anchor")]
    private Transform zoneAnchor;                 // boşsa: this

    [Header("Stack")]
    public Vector3 baseLocalOffset = Vector3.zero;
    public Vector3 stackedLocalEuler = Vector3.zero;
    public bool useRendererBounds = true;
    public float itemHeight = 0.10f;
    public float gapY = 0.02f;
    public int maxItems = 200;

    int _count;

    float GetStepY(Transform sample)
    {
        if (!useRendererBounds || !sample) return itemHeight + gapY;
        var rends = sample.GetComponentsInChildren<Renderer>(true);
        if (rends.Length == 0) return itemHeight + gapY;
        Bounds b = rends[0].bounds; for (int i = 1; i < rends.Length; i++) b.Encapsulate(rends[i].bounds);
        return b.size.y + gapY;
    }

    public Vector3 GetNextWorldPos(Transform sample)
    {
        var anchor = zoneAnchor ? zoneAnchor : transform;
        float stepY = GetStepY(sample);
        Vector3 worldBase = anchor.TransformPoint(baseLocalOffset);
        return worldBase + Vector3.up * (stepY * _count);
    }

    public void Accept(Transform luggage)
    {
        if (!luggage) return;
        var anchor = zoneAnchor ? zoneAnchor : transform;

        float stepY = GetStepY(luggage);
        Vector3 worldPos = anchor.TransformPoint(baseLocalOffset) + Vector3.up * (stepY * _count);

        luggage.SetParent(anchor, true);
        luggage.position = worldPos;
        luggage.localRotation = Quaternion.Euler(stackedLocalEuler);

        _count = Mathf.Min(_count + 1, maxItems);
    }

    public void ResetStack() { _count = 0; }
}