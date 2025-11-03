using UnityEngine;

[DisallowMultipleComponent]
public class TruckCargoBin : MonoBehaviour
{
    [Header("Cargo Root (bavullar bunun altında)")]
    public Transform cargoRoot;

    public void ClearAll()
    {
        if (!cargoRoot) return;
        for (int i = cargoRoot.childCount - 1; i >= 0; i--)
        {
            var c = cargoRoot.GetChild(i).gameObject;
            Object.Destroy(c);
        }
    }
}
