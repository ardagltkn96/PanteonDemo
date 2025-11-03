using UnityEngine;
using System.Collections;

public static class LuggageJump
{
    public static IEnumerator Fly(Transform t, Vector3 dst, float time, float arc, AnimationCurve curve, Quaternion? targetRot = null)
    {
        if (!t) yield break;

        Vector3 a = t.position;
        Quaternion r0 = t.rotation;
        Quaternion r1 = targetRot ?? t.rotation; // varsayılan: mevcut rotasyonu koru

        float u = 0f;
        while (u < 1f)
        {
            u += Time.deltaTime / Mathf.Max(0.01f, time);
            float k = curve != null ? curve.Evaluate(Mathf.Clamp01(u)) : u;

            Vector3 p = Vector3.Lerp(a, dst, k);
            p.y += 4f * Mathf.Max(0.01f, arc) * k * (1f - k);
            t.position = p;
            t.rotation = Quaternion.Slerp(r0, r1, k);

            yield return null;
        }
    }
}
