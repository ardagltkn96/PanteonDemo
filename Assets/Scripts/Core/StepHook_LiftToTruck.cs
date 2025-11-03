using UnityEngine;
using System.Collections;

[DisallowMultipleComponent]
[RequireComponent(typeof(Collider))]
public class StepHook_LiftToTruck : MonoBehaviour
{
    [Header("Assign")]
    public ScenarioStepZone stepZone;
    public LuggageLiftSequencer sequencer;

    [Header("Truck Exit")]
    public TruckMover truckMover;     
    public Transform truckTarget;    

    [Header("Control")]
    public bool pauseDuringStep = false;

    Collider _gate;
    bool _armed, _used;

    void Reset(){ _gate = GetComponent<Collider>(); if (_gate) _gate.isTrigger = true; }
    void Awake(){ if (!_gate) _gate = GetComponent<Collider>(); }

    void OnEnable(){ StartCoroutine(Co_Hook()); }
    IEnumerator Co_Hook()
    {
        while (ScenarioDirector.I == null) yield return null;
        ScenarioDirector.I.StepChanged += OnStepChanged;
        OnStepChanged(ScenarioDirector.I.CurrentIndex);
    }
    void OnDisable()
    {
        if (ScenarioDirector.I != null) ScenarioDirector.I.StepChanged -= OnStepChanged;
    }

    void OnStepChanged(int _)
    {
        _armed = (ScenarioDirector.I.Current == stepZone);
        if (_gate) _gate.enabled = _armed;
        if (!_armed) _used = false;
    }

    void OnTriggerEnter(Collider other)
    {
        if (!_armed || _used) return;
        if (!other.CompareTag("Player")) return;

        _used = true;
        if (pauseDuringStep) PlayerController.isPaused = true;

        if (sequencer) sequencer.Begin();
        StartCoroutine(Co_WaitAndComplete());
    }

    IEnumerator Co_WaitAndComplete()
    {
        // Carry all baggages to truck
        while (sequencer && sequencer.IsRunning) yield return null;

        // Truck goes to targetpos
        if (truckMover && truckTarget)
            yield return truckMover.MoveTo(truckTarget);

        if (ScenarioDirector.I) ScenarioDirector.I.MarkCompleted(stepZone);
        if (pauseDuringStep) PlayerController.isPaused = false;
    }
}
