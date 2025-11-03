using UnityEngine;

[ExecuteAlways]
public class FollowCameraOffsetTuner : MonoBehaviour
{
    [Header("Target FollowCamera")]
    public FollowCamera followCam;   

    [Header("Designer Controls")]
    [Min(0.1f)] public float distance = 14f;   
    [Range(0f,80f)] public float pitch = 38f;  
    [Range(-180f,180f)] public float yaw = 30f;
    
    [Header("Fine Tuning (optional)")]
    public Vector3 extraOffset = Vector3.zero; 
    public bool applyInPlayModeOnly = false;   

    void Reset()
    {
        followCam = GetComponent<FollowCamera>();
    }

    void Update()
    {
        if (applyInPlayModeOnly && !Application.isPlaying) return;
        if (!followCam) return;

        // Spherical -> Cartesian
        float pr = pitch * Mathf.Deg2Rad;
        float yr = yaw   * Mathf.Deg2Rad;

        float x = distance * Mathf.Cos(pr) * Mathf.Sin(yr);
        float z = -distance * Mathf.Cos(pr) * Mathf.Cos(yr);
        float y = distance * Mathf.Sin(pr);

        followCam.offset = new Vector3(x, y, z) + extraOffset;
    }
//For debugging in editor
#if UNITY_EDITOR
    void OnDrawGizmosSelected()
    {
        if (!followCam || !followCam.target) return;
        Gizmos.color = Color.cyan;
        Vector3 camPos = followCam.target.position + followCam.offset;
        Gizmos.DrawLine(followCam.target.position, camPos);
        Gizmos.DrawSphere(camPos, 0.15f);
    }
#endif
}