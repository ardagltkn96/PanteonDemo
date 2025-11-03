using UnityEngine;
using System.Collections;

[DisallowMultipleComponent]
public class StepHook_UnlockAutoFill : MonoBehaviour
{
    public ScenarioStepZone stepZone;
    public UnlockAreaAutoFill unlockArea;

    bool _armed;

    void OnEnable()
    {
        if (unlockArea) unlockArea.OnUnlocked += HandleUnlocked;
        StartCoroutine(Co_WaitAndHook());
    }

    IEnumerator Co_WaitAndHook()
    {
        while (ScenarioDirector.I == null) yield return null;
        ScenarioDirector.I.StepChanged += OnStepChanged;
        OnStepChanged(ScenarioDirector.I.CurrentIndex);
        GuardActive();
    }

    void OnDisable()
    {
        if (unlockArea) unlockArea.OnUnlocked -= HandleUnlocked;
        if (ScenarioDirector.I != null)
            ScenarioDirector.I.StepChanged -= OnStepChanged;
    }

    void OnStepChanged(int _) { _armed = (ScenarioDirector.I.Current == stepZone); GuardActive(); }

    void GuardActive()
    {
        if (!unlockArea) return;
        var col = unlockArea.GetComponent<Collider>();
        if (col) col.enabled = _armed;   // yanlış adımda devre dışı
        // fillImage’ı da istersen pasifle
        if (!_armed && unlockArea.fillImage) unlockArea.fillImage.fillAmount = 0f;
    }

    void HandleUnlocked()
    {
        if (!_armed) return;
        ScenarioDirector.I.MarkCompleted(stepZone);
    }
}