using UnityEngine;
using System.Collections;

[DisallowMultipleComponent]
public class TruckMover : MonoBehaviour
{
    [Header("Move")]
    public float moveTime = 1.2f;
    public AnimationCurve ease = AnimationCurve.EaseInOut(0,0,1,1);
    public bool matchRotation = false;

    public bool IsMoving { get; private set; }

    public IEnumerator MoveTo(Transform target)
    {
        if (!target || IsMoving) yield break;
        IsMoving = true;

        Vector3 aPos = transform.position;
        Quaternion aRot = transform.rotation;

        Vector3 bPos = target.position;
        Quaternion bRot = target.rotation;

        float t = 0f;
        while (t < 1f)
        {
            t += Time.deltaTime / Mathf.Max(0.01f, moveTime);
            float k = ease != null ? ease.Evaluate(Mathf.Clamp01(t)) : t;

            transform.position = Vector3.LerpUnclamped(aPos, bPos, k);
            if (matchRotation) transform.rotation = Quaternion.Slerp(aRot, bRot, k);

            yield return null;
        }

        transform.position = bPos;
        if (matchRotation) transform.rotation = bRot;

        IsMoving = false;
    }
}