using UnityEngine;
using System.Collections;

[DisallowMultipleComponent]
public class StepHook_PaintUnlock : MonoBehaviour
{
    public ScenarioStepZone stepZone;
    public PaintUnlockArea paintUnlock;   

    bool _armed;

    void OnEnable()
    {
        if (paintUnlock) paintUnlock.OnUnlocked += HandleUnlocked;
        StartCoroutine(Co_Hook());
    }

    IEnumerator Co_Hook()
    {
        while (ScenarioDirector.I == null) yield return null;
        ScenarioDirector.I.StepChanged += OnStepChanged;
        OnStepChanged(ScenarioDirector.I.CurrentIndex);
        GuardActive();
    }

    void OnDisable()
    {
        if (paintUnlock) paintUnlock.OnUnlocked -= HandleUnlocked;
        if (ScenarioDirector.I != null) ScenarioDirector.I.StepChanged -= OnStepChanged;
    }

    void OnStepChanged(int _) { _armed = (ScenarioDirector.I.Current == stepZone); GuardActive(); }

    void GuardActive()
    {
        if (!paintUnlock) return;

        var col = paintUnlock.GetComponent<Collider>();
        if (col) col.enabled = _armed;

        paintUnlock.SetStepArmed(_armed);     // If not current scenario step, dim and hide arrow
        paintUnlock.totalCost = 60;           // requires 60 coins
        if (!_armed && paintUnlock.fillImage) paintUnlock.fillImage.fillAmount = 0f;
    }

    void HandleUnlocked()
    {
        if (!_armed) return;
        ScenarioDirector.I.MarkCompleted(stepZone);
    }
}