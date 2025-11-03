using UnityEngine;
using UnityEngine.AI;
using System.Collections;

public class PassengerController : MonoBehaviour
{
    public enum State { QueueAtHandoff, HandedOff, WalkingToEscalator, OnEscalator, TopQueue }

    [Header("Refs")]
    public NavMeshAgent agent;
    public Animator animator;
    public Transform handLuggage;

    [Header("Anim Params")]
    public string moveParam = "MoveSpeed";
    public string holdParam = "HoldPose";

    [Header("Speeds")]
    public float walkSpeed = 1.8f;
    public float animMaxMoveSpeed = 2.2f;
    public float escalatorRideSpeed = 1.2f;
    
    [Header("Stability")]
    public float earlyStopDistance = 0.28f;  // son metrede titremeyi kes
    public float edgePadding = 0.12f;        // kenardan içeri itme miktarı


    [HideInInspector] public int assignedTopIndex = -1;
    public State state;

    void Reset() { agent = GetComponent<NavMeshAgent>(); animator = GetComponent<Animator>(); }

    void Awake()
    {
        if (!agent) agent = GetComponent<NavMeshAgent>();
        if (agent)
        {
            agent.speed = walkSpeed;
            agent.angularSpeed = 720f;
            agent.acceleration = 16f;
            agent.stoppingDistance = 0.1f;
            agent.autoBraking = true;
        }
        SetHold(true);
        SetMove(0f);
    }

    void Update()
    {
        if (!agent || !animator) return;
        if (agent.enabled && state != State.OnEscalator)
        {
            float v = agent.velocity.magnitude;
            float k = Mathf.Clamp01(v / Mathf.Max(0.01f, animMaxMoveSpeed));
            SetMove(k);
        }
        // Titreme kalkanı: hedefe çok yaklaştıysa temizce durdur
        if (agent.enabled && agent.hasPath && agent.remainingDistance > 0f && agent.remainingDistance <= earlyStopDistance)
        {
            Vector3 final = agent.destination;
            // Son pozisyonu da güvenli içeri çek
            if (NavMeshSafe.ProjectInside(final, agent, edgePadding, out var safeFinal))
            {
                NavMeshSafe.StopClean(agent, safeFinal, earlyStopDistance);
                SetMove(0f);
                state = State.TopQueue; // veya o anki uygun state
            }
        }

    }

    public void BeginWalking()
    {
        state = State.WalkingToEscalator;
        if (agent)
        {
            if (!agent.enabled) agent.enabled = true;
            agent.isStopped = false;
        }
        SetHold(false);
    }

    public void GoTo(Vector3 worldPos)
    {
        if (!agent) return;
        if (!agent.enabled) agent.enabled = true;
        agent.isStopped = false;

        // Hedefi güvenli içeri al
        Vector3 safe = worldPos;
        NavMeshSafe.ProjectInside(worldPos, agent, edgePadding: 0.12f, out safe);

        agent.SetDestination(safe);
    }


    public bool Reached(Vector3 worldPos, float tol = 0.2f)
    {
        if (!agent) return true;
        return !agent.pathPending && agent.remainingDistance <= tol;
    }

    public void DetachLuggage()
    {
        if (!handLuggage) return;
        handLuggage.SetParent(null, true);
    }

    public void MarkHandedOff()
    {
        state = State.HandedOff;
        SetHold(false);
    }

    public IEnumerator RideEscalator(Transform bottom, Transform top)
    {
        state = State.OnEscalator;
        if (agent) agent.enabled = false;

        SetHold(false);
        SetMove(0f);

        Vector3 a = bottom.position;
        Vector3 b = top.position;
        float len = Mathf.Max(0.01f, Vector3.Distance(a, b));
        float t = 0f;

        while (t < 1f)
        {
            t += (escalatorRideSpeed / len) * Time.deltaTime;
            transform.position = Vector3.Lerp(a, b, t);
            Vector3 dir = (b - a).normalized;
            if (dir.sqrMagnitude > 0.0001f)
                transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(dir, Vector3.up), 10f * Time.deltaTime);
            yield return null;
        }

        if (agent) agent.enabled = true;
    }
    
    public void FreezeIdle()
    {
        state = State.TopQueue;

        // Ajan açık ise tamamen durdur; kapalı ise kapalı kalsın (jitter önlenir)
        if (agent && agent.enabled)
        {
            agent.isStopped = true;
            agent.ResetPath();
            agent.velocity = Vector3.zero;
            agent.enabled = false;   // <<< kapat
        }

        if (animator) animator.SetFloat(moveParam, 0f);
    }

    void SetHold(bool v) { if (animator && !string.IsNullOrEmpty(holdParam)) animator.SetBool(holdParam, v); }
    public void SetMove(float v01) { if (animator && !string.IsNullOrEmpty(moveParam)) animator.SetFloat(moveParam, v01); }
}
