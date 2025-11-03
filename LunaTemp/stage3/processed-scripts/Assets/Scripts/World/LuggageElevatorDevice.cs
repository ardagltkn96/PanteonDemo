// LuggageElevatorDevice.cs
using UnityEngine;
using System.Collections;

[DisallowMultipleComponent]
public class LuggageElevatorDevice : MonoBehaviour
{
    [Header("Poses (world Y)")]
    public float bottomY = 1.24f;
    public float topY    = 6.29f;

    [Header("Timing")]
    public float upTime   = 0.8f;
    public float downTime = 0.6f;
    public AnimationCurve ease = AnimationCurve.EaseInOut(0,0,1,1);

    [Header("Pickup")]
    public Transform pickupAnchor;    // bavulun cihaz üstünde bekleyeceği nokta

    public IEnumerator MoveUp()
    {
        Vector3 a = transform.position;
        a.y = bottomY;
        Vector3 b = a; b.y = topY;

        float t = 0f;
        while (t < 1f)
        {
            t += Time.deltaTime / Mathf.Max(0.01f, upTime);
            float k = ease != null ? ease.Evaluate(Mathf.Clamp01(t)) : t;
            transform.position = Vector3.LerpUnclamped(a, b, k);
            yield return null;
        }
        var p = transform.position; p.y = topY; transform.position = p;
    }

    public IEnumerator MoveDown()
    {
        Vector3 a = transform.position; a.y = topY;
        Vector3 b = a; b.y = bottomY;

        float t = 0f;
        while (t < 1f)
        {
            t += Time.deltaTime / Mathf.Max(0.01f, downTime);
            float k = ease != null ? ease.Evaluate(Mathf.Clamp01(t)) : t;
            transform.position = Vector3.LerpUnclamped(a, b, k);
            yield return null;
        }
        var p = transform.position; p.y = bottomY; transform.position = p;
    }
}