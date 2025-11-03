using UnityEngine;
using UnityEngine.UI;
using System.Collections;

[DisallowMultipleComponent]
public class StepVisual_FillOnActive : MonoBehaviour
{
    public ScenarioStepZone stepZone;
    public Image fillImage;
    public bool resetOnInactive = true;

    void OnEnable()
    {
        StartCoroutine(Co_WaitAndHook());
    }

    IEnumerator Co_WaitAndHook()
    {
        // Director hazır olana kadar bekle
        while (ScenarioDirector.I == null) yield return null;

        // ekstra güvenlik: referanslar atanmış mı
        if (!stepZone || !fillImage) yield break;

        ScenarioDirector.I.StepChanged += OnStepChanged;
        OnStepChanged(ScenarioDirector.I.CurrentIndex);
    }

    void OnDisable()
    {
        if (ScenarioDirector.I != null)
            ScenarioDirector.I.StepChanged -= OnStepChanged;
    }

    void OnStepChanged(int _)
    {
        if (!fillImage || !stepZone || ScenarioDirector.I == null) return;

        bool isActive = (ScenarioDirector.I.Current == stepZone);
        fillImage.type = Image.Type.Filled;
        fillImage.fillMethod = Image.FillMethod.Radial360;
        fillImage.fillOrigin = (int)Image.Origin360.Top;
        fillImage.fillClockwise = true;

        if (isActive) fillImage.fillAmount = 1f;
        else if (resetOnInactive) fillImage.fillAmount = 0f;
    }
}