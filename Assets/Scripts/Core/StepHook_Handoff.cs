using UnityEngine;
using System.Collections;

[DisallowMultipleComponent]
public class StepHook_Handoff : MonoBehaviour
{
    [Header("Assign")]
    public ScenarioStepZone stepZone;
    public HandoffZone handoffZone;
    public PassengerManager passengerManager;

    bool _armed;

    void OnEnable()
    {
        if (handoffZone)
        {
            handoffZone.PlayerArrived += OnArrived;
            handoffZone.PlayerReleased += OnReleased;
        }
        StartCoroutine(Co_WaitAndHook());
    }

    IEnumerator Co_WaitAndHook()
    {
        while (ScenarioDirector.I == null) yield return null;
        ScenarioDirector.I.StepChanged += OnStepChanged;
        OnStepChanged(ScenarioDirector.I.CurrentIndex);
    }

    void OnDisable()
    {
        if (handoffZone)
        {
            handoffZone.PlayerArrived -= OnArrived;
            handoffZone.PlayerReleased -= OnReleased;
        }
        if (ScenarioDirector.I != null)
            ScenarioDirector.I.StepChanged -= OnStepChanged;
    }

    void OnStepChanged(int _)
    {
        _armed = (ScenarioDirector.I.Current == stepZone);
        GuardActive();
    }

    void GuardActive()
    {
        if (!handoffZone) return;
        var col = handoffZone.GetComponent<Collider>();
        if (col) col.enabled = _armed; // Only if this is the active scenario step
    }

    void OnArrived()
    {
        if (!_armed) return;
        if (passengerManager) passengerManager.OnPlayerArrived();
    }

    void OnReleased()
    {
        if (!_armed) return;

        // Reset fill
        if (stepZone && stepZone.fillImage)
            stepZone.fillImage.fillAmount = 0f;

        ScenarioDirector.I.MarkCompleted(stepZone);
    }
}