using System.Collections;
using System.Collections.Generic;
using UnityEngine;

[DisallowMultipleComponent]
public class LuggageDeliveryController : MonoBehaviour
{
    [Header("Refs")]
    public Transform playerHandAnchor;

    [Header("Fly")]
    public float flyTime = 0.35f;
    public AnimationCurve flyCurve = AnimationCurve.EaseInOut(0,0,1,1);
    public float arcHeight = 0.35f;
    public bool pauseDuringDrop = true;
    
    public System.Action OnAllDelivered;

    bool _busy;

    public void DeliverTo(LuggageDropZone zone)
    {
        if (!zone || _busy || !playerHandAnchor) return;
        StartCoroutine(Co_Deliver(zone));
    }

    IEnumerator Co_Deliver(LuggageDropZone zone)
    {
        _busy = true;
        bool prevPaused = PlayerController.isPaused;
        if (pauseDuringDrop) PlayerController.isPaused = true;

        var list = new List<Transform>();
        for (int i = 0; i < playerHandAnchor.childCount; i++)
            list.Add(playerHandAnchor.GetChild(i));
        // Start from top baggage
        list.Reverse();

        foreach (var lug in list)
        {
            yield return StartCoroutine(Co_Fly(lug, zone));
            zone.Accept(lug);
            yield return null;
        }

        if (pauseDuringDrop) PlayerController.isPaused = prevPaused;
        if (HandoffZone.isHoldingPose)
        {
            var anim = GetComponentInChildren<Animator>();
            if (anim) anim.SetBool("HoldPose", false);
            HandoffZone.isHoldingPose = false;
        }

        _busy = false;

        OnAllDelivered?.Invoke();
    }

    IEnumerator Co_Fly(Transform lug, LuggageDropZone zone)
    {
        if (!lug) yield break;
        Vector3 startPos = lug.position;
        Quaternion startRot = lug.rotation;

        Vector3 targetPos = zone.GetNextWorldPos(lug);
        Quaternion targetRot = Quaternion.identity;

        float t = 0f;
        while (t < 1f)
        {
            t += Time.deltaTime / Mathf.Max(0.01f, flyTime);
            float e = flyCurve != null ? flyCurve.Evaluate(Mathf.Clamp01(t)) : t;

            Vector3 flat = Vector3.Lerp(startPos, targetPos, e);
            flat.y += 4f * Mathf.Max(0.01f, arcHeight) * e * (1f - e);
            lug.position = flat;

            lug.rotation = Quaternion.Slerp(startRot, targetRot, e);
            yield return null;
        }
    }
}
