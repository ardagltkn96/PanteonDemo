using UnityEngine;
using System.Collections;
using System.Collections.Generic;
using UnityEngine.AI;

public class PassengerManager : MonoBehaviour
{
    [Header("Spawn & Queue (Handoff)")]
    public GameObject passengerPrefab;
    [Min(1)] public int passengerCount = 6;
    public Transform spawnStart;
    public float queueSpacingMeters = 0.6f;
    public HandoffZone handoffZone;

    [Header("Flow")]
    public float nextHandoffDelay = 0.5f;

    [Header("Player Hand / Luggage")]
    public Transform playerHandAnchor;
    public float luggageFlyTime = 0.35f;
    public AnimationCurve luggageFlyCurve = AnimationCurve.EaseInOut(0,0,1,1);
    public float throwArcHeight = 0.35f;

    [Header("Escalator & Top Queue")]
    public EscalatorController escalator;
    public Transform escalatorBottomPoint;
    public Transform escalatorTopPoint;
    public Transform topQueueStart;

    [Header("Top Path (optional single-lane)")]
    public Transform[] topPathWaypoints;
    public float waypointTolerance = 0.2f;

    [Header("Lineup Safety")]
    public float edgePadding = 0.12f;
    public float projectMaxDist = 0.8f;
    public float finalSnapDistance = 0.35f;

    [Header("Handoff Approach (uses spawnStart)")]
    [Min(0.05f)] public float handoffArriveTolerance = 0.12f;
    [Min(1f)]    public float handoffFaceLerpSpeed = 12f;
    
    public readonly List<PassengerController> topLine = new List<PassengerController>();

    bool _handoffBusy;

    readonly Queue<PassengerController> _queue = new Queue<PassengerController>();
    readonly Queue<PassengerController> _topArrivals = new Queue<PassengerController>();
    Coroutine _topProcessorCo;
    int _placedCount = 0;
    bool _spawned, _startedFlow;

    void Start()
    {
        if (handoffZone)
        {
            handoffZone.PlayerArrived += OnPlayerArrived;
            handoffZone.PlayerReleased += OnPlayerReleased;
        }
    }
    void OnDestroy()
    {
        if (handoffZone)
        {
            handoffZone.PlayerArrived -= OnPlayerArrived;
            handoffZone.PlayerReleased -= OnPlayerReleased;
        }
    }

    public void OnPlayerArrived()
    {
        _topArrivals.Clear();
        _placedCount = 0;

        if (!_spawned) { SpawnLineAtStart(); _spawned = true; }
        if (!_startedFlow) { _startedFlow = true; StartCoroutine(Co_CollectAndDispatch()); }
    }
    void OnPlayerReleased() { }

    void SpawnLineAtStart()
    {
        if (!passengerPrefab || !spawnStart) return;

        Vector3 basePos = spawnStart.position;
        Vector3 forward = spawnStart.forward.normalized;
        Vector3 back = -forward;
        Quaternion face = Quaternion.LookRotation(forward, Vector3.up);

        const float navSnapMaxDist = 0.2f;

        for (int i = 0; i < passengerCount; i++)
        {
            Vector3 target = basePos + back * (queueSpacingMeters * i);
            if (NavMesh.SamplePosition(target, out var hit, navSnapMaxDist, NavMesh.AllAreas))
                target = hit.position;

            var go = Instantiate(passengerPrefab, target, face);
            var pc = go.GetComponent<PassengerController>() ?? go.AddComponent<PassengerController>();

            if (pc.agent)
            {
                pc.agent.enabled = true;
                pc.agent.Warp(target);
                pc.agent.updateRotation = true;
                pc.agent.stoppingDistance = 0.1f;
#if UNITY_2021_3_OR_NEWER
                pc.agent.obstacleAvoidanceType = ObstacleAvoidanceType.NoObstacleAvoidance;
#endif
            }

            pc.state = PassengerController.State.QueueAtHandoff;
            _queue.Enqueue(pc);
        }
    }

    IEnumerator Co_CollectAndDispatch()
    {
        if (!playerHandAnchor) yield break;
        var stacker = playerHandAnchor.GetComponent<LuggageStacker>();
        if (!stacker) stacker = playerHandAnchor.gameObject.AddComponent<LuggageStacker>();

        int running = 0;

        while (_queue.Count > 0)
        {
            var p = _queue.Dequeue();
            running++;
            StartCoroutine(Co_ProcessPassenger(p, stacker, () => running--));
            yield return new WaitForSeconds(Mathf.Max(0f, nextHandoffDelay));
        }

        while (running > 0) yield return null;
        if (handoffZone) handoffZone.ReleasePlayer();
    }

    IEnumerator Co_ProcessPassenger(PassengerController p, LuggageStacker stacker, System.Action done)
    {
        while (_handoffBusy) yield return null;
        _handoffBusy = true;

        yield return StartCoroutine(Co_ApproachHandoffStand(p));
        yield return StartCoroutine(Co_FlyLuggageToPlayer(p, stacker));

        _handoffBusy = false;

        if (escalatorBottomPoint)
        {
            p.BeginWalking();
            p.GoTo(escalatorBottomPoint.position);
            while (!p.Reached(escalatorBottomPoint.position)) yield return null;
        }

        if (escalatorTopPoint)
            yield return StartCoroutine(p.RideEscalator(escalatorBottomPoint, escalatorTopPoint));

        if (escalatorTopPoint && p.agent)
        {
            Vector3 top = escalatorTopPoint.position;
            if (!NavMeshSafe.ProjectInside(top, p.agent, edgePadding: 0.12f, out var safeTop))
                safeTop = top;

            p.agent.enabled = true;
            p.agent.Warp(safeTop);
        }

        if (topPathWaypoints != null && topPathWaypoints.Length > 0)
        {
            p.BeginWalking();
            for (int w = 0; w < topPathWaypoints.Length; w++)
            {
                var wp = topPathWaypoints[w]; if (!wp) continue;
                Vector3 tgt = wp.position;
                if (NavMesh.SamplePosition(tgt, out var hitWp, 0.8f, NavMesh.AllAreas))
                    tgt = hitWp.position;

                NavMeshSafe.ProjectInside(tgt, p.agent, edgePadding: 0.12f, out tgt);

                p.GoTo(tgt);
                while (!p.Reached(tgt, waypointTolerance)) yield return null;
            }
        }

        _topArrivals.Enqueue(p);
        if (_topProcessorCo == null) _topProcessorCo = StartCoroutine(Co_TopLineupProcessor());

        done?.Invoke();
    }

    IEnumerator Co_TopLineupProcessor()
    {
        Vector3 origin = topQueueStart.position;
        Vector3 lineDir = -topQueueStart.forward.normalized;
        Vector3 faceDir = topQueueStart.forward.normalized;

        while (_topArrivals.Count > 0)
        {
            var p = _topArrivals.Dequeue();

            int mySlot = _placedCount++;
            Vector3 exactPos = origin + lineDir * (queueSpacingMeters * mySlot);

            yield return MoveAgentThenSnap(p, exactPos, faceDir);
            yield return null;
        }
        _topProcessorCo = null;
    }

    IEnumerator MoveAgentThenSnap(PassengerController p, Vector3 exactPos, Vector3 faceDir)
    {
        if (p.agent)
        {
            p.agent.stoppingDistance = Mathf.Max(p.agent.stoppingDistance, finalSnapDistance);
#if UNITY_2021_3_OR_NEWER
            p.agent.obstacleAvoidanceType = ObstacleAvoidanceType.NoObstacleAvoidance;
#endif
            p.BeginWalking();
            p.GoTo(exactPos);
            while (!p.Reached(exactPos, finalSnapDistance))
                yield return null;

            p.agent.Warp(exactPos);
            p.agent.enabled = false;
            p.SetMove(0f);
        }
        else
        {
            p.transform.position = exactPos;
        }

        if (faceDir.sqrMagnitude > 0.0001f)
            p.transform.rotation = Quaternion.LookRotation(faceDir, Vector3.up);

        p.FreezeIdle();
        
        topLine.Add(p);

    }

    IEnumerator Co_ApproachHandoffStand(PassengerController p)
    {
        if (!spawnStart) yield break;

        Vector3 target = spawnStart.position;
        if (!NavMeshSafe.ProjectInside(target, p.agent, edgePadding: 0.10f, out var safe))
            safe = target;

        p.BeginWalking();
        p.GoTo(safe);
        while (!p.Reached(safe, handoffArriveTolerance))
            yield return null;

        Vector3 faceDir = spawnStart.forward;
        if (faceDir.sqrMagnitude > 0.0001f)
            p.transform.rotation = Quaternion.LookRotation(faceDir, Vector3.up);

        p.SetMove(0f);
    }

    IEnumerator Co_FlyLuggageToPlayer(PassengerController passenger, LuggageStacker stacker)
    {
        var lug = passenger.handLuggage;
        if (!lug) { passenger.MarkHandedOff(); yield break; }

        passenger.DetachLuggage();

        Vector3 startPos = lug.position;
        Quaternion startRot = lug.rotation;

        Vector3 targetWorldPos = stacker.GetNextWorldPos(lug);
        Quaternion targetWorldRot = Quaternion.identity;

        float t = 0f;
        while (t < 1f)
        {
            t += Time.deltaTime / Mathf.Max(0.01f, luggageFlyTime);
            float e = luggageFlyCurve != null ? luggageFlyCurve.Evaluate(Mathf.Clamp01(t)) : t;

            Vector3 flat = Vector3.Lerp(startPos, targetWorldPos, e);
            flat.y += 4f * Mathf.Max(0.01f, throwArcHeight) * e * (1f - e);
            lug.position = flat;

            lug.rotation = Quaternion.Slerp(startRot, targetWorldRot, e);
            yield return null;
        }

        stacker.AddAndParent(lug);
        passenger.MarkHandedOff();
    }
    
    public PassengerController DequeueTop()
    {
        if (topLine.Count == 0) return null;
        var p = topLine[0];
        topLine.RemoveAt(0);
        return p;
    }
}
