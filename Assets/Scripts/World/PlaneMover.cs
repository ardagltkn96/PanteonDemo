using UnityEngine;
using System.Collections;

[DisallowMultipleComponent]
public class PlaneMover : MonoBehaviour
{
    public float backDistance = 6f;
    public float backTime = 2f;
    public AnimationCurve ease = AnimationCurve.EaseInOut(0,0,1,1);

    public IEnumerator MoveBackAndDie()
    {
        Vector3 a = transform.position;
        Vector3 b = a - transform.forward * backDistance;

        float t = 0f;
        while (t < 1f)
        {
            t += Time.deltaTime / Mathf.Max(0.01f, backTime);
            float k = ease != null ? ease.Evaluate(Mathf.Clamp01(t)) : t;
            transform.position = Vector3.LerpUnclamped(a, b, k);
            yield return null;
        }
        Object.Destroy(gameObject);
    }
}