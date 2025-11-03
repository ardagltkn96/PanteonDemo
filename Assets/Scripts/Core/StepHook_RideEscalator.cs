using UnityEngine;
using System.Collections;

[DisallowMultipleComponent]
[RequireComponent(typeof(Collider))]
public class StepHook_RideEscalator : MonoBehaviour
{
    [Header("Step")]
    public ScenarioStepZone stepZone;

    [Header("Player")]
    public Transform player;                 
    public float rideSpeed = 1.2f;           

    [Header("Escalator")]
    public EscalatorController escalator;    

    [Header("Truck reset")]
    public TruckCargoBin truckCargo;         
    public TruckMover truckMover;            
    public Transform truckHome;              

    [Header("Control")]
    public bool pauseDuringStep = true;

    Collider _gate;
    bool _armed, _used;

    void Reset() { _gate = GetComponent<Collider>(); if (_gate) _gate.isTrigger = true; }
    void Awake() { if (!_gate) _gate = GetComponent<Collider>(); }

    void OnEnable() { StartCoroutine(Co_Hook()); }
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
        StartCoroutine(Co_Run());
    }

    IEnumerator Co_Run()
    {
        if (pauseDuringStep) PlayerController.isPaused = true;

        // Player goes up on escalator
        if (player && escalator && escalator.bottomPoint && escalator.topPoint)
        {
            Vector3 a = escalator.bottomPoint.position;
            Vector3 b = escalator.topPoint.position;

            float len = Mathf.Max(0.01f, Vector3.Distance(a, b));
            float t = 0f;

            //Turn to start pos
            Vector3 dir = (b - a).normalized;
            if (dir.sqrMagnitude > 0.0001f)
                player.rotation = Quaternion.LookRotation(dir, Vector3.up);

            while (t < 1f)
            {
                t += (rideSpeed / len) * Time.deltaTime;
                player.position = Vector3.Lerp(a, b, t);
                
                yield return null;
            }
        }

        // Clear truck
        if (truckCargo) truckCargo.ClearAll();

        // Get turck back to its starting pos
        if (truckMover && truckHome)
            yield return truckMover.MoveTo(truckHome);
        
        if (ScenarioDirector.I) ScenarioDirector.I.MarkCompleted(stepZone);

        if (pauseDuringStep) PlayerController.isPaused = false;
    }
}
