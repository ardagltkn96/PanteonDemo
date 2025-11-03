using System;
using System.Collections.Generic;
using UnityEngine;

[DisallowMultipleComponent]
public class ScenarioDirector : MonoBehaviour
{
    public static ScenarioDirector I { get; private set; }

    [Header("Steps (auto-register)")]
    public List<ScenarioStepZone> steps = new List<ScenarioStepZone>();

    public int CurrentIndex { get; private set; } = -1;
    public ScenarioStepZone Current => (CurrentIndex >= 0 && CurrentIndex < steps.Count) ? steps[CurrentIndex] : null;

    public event Action<int> StepChanged;
    public event Action<int> StepCompleted;

    void Awake()
    {
        if (I && I != this) { Destroy(gameObject); return; }
        I = this;
    }

    public void Register(ScenarioStepZone zone)
    {
        if (!steps.Contains(zone)) steps.Add(zone);
    }

    public void BeginAt(int index = 0)
    {
        SetActiveStep(index);
    }

    public void Next()
    {
        SetActiveStep(CurrentIndex + 1);
    }

    public void SetActiveStep(int index)
    {
        for (int i = 0; i < steps.Count; i++)
            steps[i].SetStepActive(i == index);

        CurrentIndex = Mathf.Clamp(index, 0, steps.Count - 1);
        StepChanged?.Invoke(CurrentIndex);
    }

    public void MarkCompleted(ScenarioStepZone zone)
    {
        int idx = steps.IndexOf(zone);
        if (idx < 0) return;
        StepCompleted?.Invoke(idx);
        Next();
    }
}