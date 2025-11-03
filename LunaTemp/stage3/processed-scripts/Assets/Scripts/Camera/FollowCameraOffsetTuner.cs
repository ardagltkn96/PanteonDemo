using UnityEngine;

/// <summary>
/// FollowCamera'ya hiç dokunmadan, offset'i açı (pitch/yaw) ve mesafe ile
/// Inspector'dan ayarlamanı sağlar. Sadece FollowCamera.offset'i set eder.
/// </summary>
[ExecuteAlways]
public class FollowCameraOffsetTuner : MonoBehaviour
{
    [Header("Target FollowCamera")]
    public FollowCamera followCam;   // Main Camera üzerindeki mevcut FollowCamera

    [Header("Designer Controls")]
    [Min(0.1f)] public float distance = 14f;   // Hedeften uzaklık
    [Range(0f,80f)] public float pitch = 38f;  // Yukarıdan bakış (0=düz, 45=izometrik)
    [Range(-180f,180f)] public float yaw = 30f;// Yatay açı (sağ/sol çapraz)
    
    [Header("Fine Tuning (optional)")]
    public Vector3 extraOffset = Vector3.zero; // ufak düzeltmeler için (+y biraz yükseltir)
    public bool applyInPlayModeOnly = false;   // Sahnede gezerken de görmek istersen kapalı tut

    void Reset()
    {
        followCam = GetComponent<FollowCamera>();
    }

    void Update()
    {
        if (applyInPlayModeOnly && !Application.isPlaying) return;
        if (!followCam) return;

        // Spherical -> Cartesian (Y yukarı, -Z arkaya bakıyor)
        float pr = pitch * Mathf.Deg2Rad;
        float yr = yaw   * Mathf.Deg2Rad;

        float x = distance * Mathf.Cos(pr) * Mathf.Sin(yr);
        float z = -distance * Mathf.Cos(pr) * Mathf.Cos(yr);
        float y = distance * Mathf.Sin(pr);

        followCam.offset = new Vector3(x, y, z) + extraOffset;
    }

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