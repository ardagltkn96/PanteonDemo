using System.Collections.Generic;
using UnityEngine;

[DisallowMultipleComponent]
public class LuggageDropZone : MonoBehaviour
{
    [Header("Anchor")]
    public Transform zoneAnchor;

    [Header("Stack")]
    public Vector3 baseLocalOffset = Vector3.zero;
    public Vector3 stackedLocalEuler = new Vector3(0f, 0f, 0f);
    public bool useRendererBounds = true;
    public float itemHeight = 0.1f;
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
        var anchor = zoneAnchor ? zoneAnchor : transform;
        float stepY = GetStepY(luggage);
        Vector3 worldPos = anchor.TransformPoint(baseLocalOffset) + Vector3.up * (stepY * _count);

        luggage.SetParent(anchor, true);
        luggage.position = worldPos;
        luggage.localRotation = Quaternion.Euler(stackedLocalEuler);

        _count = Mathf.Min(_count + 1, maxItems);
    }
    
    // LuggageDropZone.cs içine
    public void Reflow()
    {
        var anchor = zoneAnchor ? zoneAnchor : transform;
        // çocukları al ve alttan üste sırala
        var list = new List<Transform>();
        for (int i = 0; i < anchor.childCount; i++) list.Add(anchor.GetChild(i));
        list.Sort((a,b) => a.position.y.CompareTo(b.position.y));

        Vector3 worldBase = anchor.TransformPoint(baseLocalOffset);
        float yAcc = 0f;

        for (int i = 0; i < list.Count; i++)
        {
            var t = list[i];
            float stepY = GetStepY(t);                    
            t.position = worldBase + Vector3.up * yAcc;    // yeni kat
            t.localRotation = Quaternion.Euler(stackedLocalEuler);
            yAcc += stepY;
        }
        
    }

}
