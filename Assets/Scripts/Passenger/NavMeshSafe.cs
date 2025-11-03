using UnityEngine;
using UnityEngine.AI;

public static class NavMeshSafe
{
    // Keep passender within nav mesh
    public static bool ProjectInside(Vector3 pos, NavMeshAgent ag, float edgePadding, out Vector3 safe)
    {
        safe = pos;

        // Closest point
        if (!NavMesh.SamplePosition(pos, out var hit, 1.0f, ag ? ag.areaMask : NavMesh.AllAreas))
            return false;

        safe = hit.position;

        // Closest edge normal
        if (NavMesh.FindClosestEdge(safe, out var edge, ag ? ag.areaMask : NavMesh.AllAreas))
        {
            float pad = (ag ? ag.radius : 0.25f) + Mathf.Max(0f, edgePadding);
            safe = safe - edge.normal * pad;

            // To be safe ??
            if (NavMesh.SamplePosition(safe, out var hit2, pad + 0.5f, ag ? ag.areaMask : NavMesh.AllAreas))
                safe = hit2.position;
        }

        return true;
    }

    //Fix jittering, this is probably uses. I fixed it from editor.
    public static void StopClean(NavMeshAgent ag, Vector3 final, float snapDist = 0.3f)
    {
        if (!ag) return;
        ag.isStopped = true;
        ag.ResetPath();
        ag.velocity = Vector3.zero;
        ag.Warp(final); 
    }
}