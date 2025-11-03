using UnityEngine;

[DisallowMultipleComponent]
public class CoinSlotRack : MonoBehaviour
{
    public Transform[] slots;    // 6 slots bcs 6 passengers
    bool[] _used;

    void Awake()
    {
        if (slots == null) slots = new Transform[0];
        _used = new bool[slots.Length];
    }

    public bool TryTakeFree(out int index, out Transform slot)
    {
        for (int i = 0; i < slots.Length; i++)
        {
            if (!_used[i] && slots[i])
            {
                _used[i] = true;
                index = i; slot = slots[i];
                return true;
            }
        }
        index = -1; slot = null; return false;
    }
}
