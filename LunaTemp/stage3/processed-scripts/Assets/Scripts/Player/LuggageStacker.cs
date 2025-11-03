using UnityEngine;

public class LuggageStacker : MonoBehaviour
{
    [Header("Stack")]
    public float itemHeight = 0.10f;
    public float gapY = 0.02f;
    public bool useRendererBounds = true;

    [Header("Axis/Rotation")]
    public Vector3 baseLocalOffset = Vector3.zero;
    public Vector3 stackedLocalEuler = new Vector3(0f, 90f, 90f); // <<< elde duruş açısı
    public int maxItems = 50;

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
        float stepY = GetStepY(sample);
        // DİKEY (WORLD UP) yığ: el nereye bakarsa baksın yukarı
        Vector3 worldBase = transform.TransformPoint(baseLocalOffset);
        return worldBase + Vector3.up * (stepY * _count);
    }

    public void AddAndParent(Transform luggage)
    {
        if (!luggage) return;

        float stepY = GetStepY(luggage);
        Vector3 worldPos = transform.TransformPoint(baseLocalOffset) + Vector3.up * (stepY * _count);

        luggage.SetParent(transform, true);
        luggage.position = worldPos;
        luggage.localRotation = Quaternion.Euler(stackedLocalEuler); // <<< Y=90, Z=90

        _count = Mathf.Min(_count + 1, maxItems);
    }
}


