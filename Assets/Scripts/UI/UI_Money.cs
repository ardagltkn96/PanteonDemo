using TMPro;
using UnityEngine;

public class UI_Money : MonoBehaviour
{
    public static UI_Money inst;

    [Header("Refs")]
    [SerializeField] TMP_Text moneyText;

    [Header("FX (optional)")]
    public bool pulseOnChange = true;
    public float pulseScale = 1.15f;
    public float pulseTime = 0.12f;

    void Awake()
    {
        inst = this;
        Refresh(GameManager.I ? GameManager.I.money : 0);
    }
    
    public static void Refresh(int value)
    {
        if (!inst || !inst.moneyText) return;
        inst.moneyText.text = $"$ {value:N0}";
        if (inst.pulseOnChange) inst.StopAllCoroutines();
        if (inst.pulseOnChange) inst.StartCoroutine(inst.Pulse());
    }

    System.Collections.IEnumerator Pulse()
    {
        var t = 0f;
        var rt = (RectTransform)transform;
        var start = Vector3.one;
        var end = Vector3.one * pulseScale;
        while (t < pulseTime)
        {
            t += Time.unscaledDeltaTime;
            float k = t / pulseTime;
            rt.localScale = Vector3.Lerp(start, end, k);
            yield return null;
        }
        t = 0f;
        while (t < pulseTime)
        {
            t += Time.unscaledDeltaTime;
            float k = t / pulseTime;
            rt.localScale = Vector3.Lerp(end, start, k);
            yield return null;
        }
        rt.localScale = Vector3.one;
    }
}