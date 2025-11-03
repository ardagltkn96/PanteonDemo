using UnityEngine;
using UnityEngine.AI;
using TMPro;
using System.Collections;

[DisallowMultipleComponent]
[RequireComponent(typeof(Collider))]
public class StepHook_PassengersToPlane : MonoBehaviour
{
    [Header("Step")]
    public ScenarioStepZone stepZone;

    [Header("Refs")]
    public PassengerManager passengerManager;
    public Transform throwStandPoint;          // önce buraya
    public Transform planeEntryPoint;          // sonra uçağa
    public PlaneMover plane;
    public CoinSlotRack coinRack;
    public GameObject coinPrefab;
    public TMP_Text counterText;               // "0/6"
    public int targetCount = 6;

    [Header("Control")]
    public bool pauseDuringStep = true;
    public float arriveTol = 0.2f;
    public float throwArriveTol = 0.15f;

    [Header("Tuning")]
    public float approachSpeed = 5f;           // throw noktasına yürüyüş hızı min
    public float planeWalkSpeed = 5f;          // uçağa yürüyüş hızı min
    public float coinFlyTime = 0.30f;          // coin uçuş süresi
    public float gapBetweenPassengers = 0.00f; // yolcular arası bekleme

    Collider _gate;
    bool _armed, _used;
    int _count;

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
        if (!_armed) { _used = false; _count = 0; UpdateCounter(); }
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

        _count = 0; UpdateCounter();

        for (int i = 0; i < targetCount; i++)
        {
            var p = passengerManager ? passengerManager.DequeueTop() : null;
            if (!p) break;

            // 0) önce belirlenen noktaya gelsin
            if (throwStandPoint)
            {
                if (p.agent) p.agent.enabled = true;

                float prevSpeed = p.agent.speed;
                float prevAcc   = p.agent.acceleration;
                float prevAng   = p.agent.angularSpeed;

                p.agent.speed        = Mathf.Max(prevSpeed, approachSpeed);
                p.agent.acceleration = Mathf.Max(prevAcc,  approachSpeed * 3f);
                p.agent.angularSpeed = Mathf.Max(prevAng,  540f);

                p.BeginWalking();
                p.GoTo(throwStandPoint.position);
                while (!p.Reached(throwStandPoint.position, throwArriveTol))
                    yield return null;

                p.agent.speed        = prevSpeed;
                p.agent.acceleration = prevAcc;
                p.agent.angularSpeed = prevAng;
                p.SetMove(0f);
            }

            // 1) coin → boş slota düşsün
            if (coinPrefab && coinRack && coinRack.TryTakeFree(out var _, out var slot))
                yield return StartCoroutine(Co_DropCoin(p.transform.position + Vector3.up * 1f, slot));

            // 2) uçağa yürüsün ve sil
            if (planeEntryPoint)
            {
                p.agent.enabled = true;

                float prevSpeed = p.agent.speed;
                float prevAcc   = p.agent.acceleration;
                float prevAng   = p.agent.angularSpeed;

                p.agent.speed        = Mathf.Max(prevSpeed, planeWalkSpeed);
                p.agent.acceleration = Mathf.Max(prevAcc,  planeWalkSpeed * 3f);
                p.agent.angularSpeed = Mathf.Max(prevAng,  540f);

                p.BeginWalking();
                p.GoTo(planeEntryPoint.position);
                while (!p.Reached(planeEntryPoint.position, arriveTol))
                    yield return null;

                p.agent.speed        = prevSpeed;
                p.agent.acceleration = prevAcc;
                p.agent.angularSpeed = prevAng;
            }

            Object.Destroy(p.gameObject);
            _count++; UpdateCounter();

            if (gapBetweenPassengers > 0f)
                yield return new WaitForSeconds(gapBetweenPassengers);
        }

        if (plane)
            yield return plane.MoveBackAndDie();

        if (ScenarioDirector.I) ScenarioDirector.I.MarkCompleted(stepZone);
        if (pauseDuringStep) PlayerController.isPaused = false;
    }

    IEnumerator Co_DropCoin(Vector3 from, Transform slot)
    {
        if (!slot) yield break;

        Vector3 a = from;
        Vector3 b = slot.position;
        float time = Mathf.Max(0.05f, coinFlyTime);
        float arc  = 0.6f;

        float t = 0f;
        var coin = Object.Instantiate(coinPrefab, a, Quaternion.identity);
        while (t < 1f)
        {
            t += Time.deltaTime / time;
            float k = Mathf.Clamp01(t);
            Vector3 p = Vector3.Lerp(a, b, k);
            p.y += 4f * arc * k * (1f - k);
            coin.transform.position = p;
            yield return null;
        }
        coin.transform.SetParent(slot, true);
        coin.transform.position = slot.position;
    }

    void UpdateCounter()
    {
        if (counterText) counterText.text = $"{_count}/{targetCount}";
    }
}
