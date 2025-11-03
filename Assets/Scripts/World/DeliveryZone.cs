using UnityEngine;

[RequireComponent(typeof(Collider))]
public class DeliveryZone : MonoBehaviour
{
    public LuggageDropZone dropZone;
    public bool oneShot = false;

    bool _used;

    void Reset()
    {
        var c = GetComponent<Collider>();
        c.isTrigger = true;
    }

    void OnTriggerEnter(Collider other)
    {
        if (_used && oneShot) return;
        if (!other.CompareTag("Player")) return;

        var ldc = other.GetComponent<LuggageDeliveryController>();
        if (!ldc) ldc = other.GetComponentInChildren<LuggageDeliveryController>();

        if (ldc && dropZone)
        {
            ldc.DeliverTo(dropZone);
            if (oneShot) _used = true;
        }
    }
}