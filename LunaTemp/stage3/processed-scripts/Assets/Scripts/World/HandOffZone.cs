using UnityEngine;

[DisallowMultipleComponent]
public class HandoffZone : MonoBehaviour
{
    [Header("Assign")]
    public Transform standPoint;
    public Animator playerAnimator;
    public string holdParam = "HoldPose";
    public GameObject player;            

    [Header("Snap")]
    public float snapTime = 0.25f;       
    public float faceTurnSpeed = 12f;
    
    public System.Action PlayerArrived;  
    public System.Action PlayerReleased;

    public static bool isHoldingPose;

    bool _active;
    float _t;

    void OnTriggerEnter(Collider other)
    {
        if (_active) return;
        if (!other.CompareTag("Player")) return;
        if (!player || other.gameObject != player) return;

        // kontrol kilitle
        PlayerController.isPaused = true;
        _active = true;
        _t = 0f;

        // hold pozu aç
        if (playerAnimator && !string.IsNullOrEmpty(holdParam))
            playerAnimator.SetBool(holdParam, true);
        
        PlayerArrived?.Invoke();
    }

    void Update()
    {
        if (!_active || !player || !standPoint) return;
        
        _t += Time.deltaTime / Mathf.Max(0.01f, snapTime);
        _t = Mathf.Clamp01(_t);

        var p = player.transform.position;
        var targetPos = new Vector3(standPoint.position.x, p.y, standPoint.position.z);
        player.transform.position = Vector3.Lerp(p, targetPos, _t);
        //
        // Vector3 lookPos = faceTarget ? faceTarget.position : standPoint.position + standPoint.forward * 2f;
        // Vector3 dir = (lookPos - player.transform.position);
        // dir.y = 0f;
        // if (dir.sqrMagnitude > 0.0001f)
        // {
        //     Quaternion want = Quaternion.LookRotation(dir.normalized, Vector3.up);
        //     player.transform.rotation = Quaternion.Slerp(player.transform.rotation, want, Time.deltaTime * faceTurnSpeed);
        // }
    }

    public void ReleasePlayer()
    {
        _active = false;

        // HoldPose'u hemen kapatma — sadece flag'i bırak.
        isHoldingPose = true;

        PlayerController.isPaused = false;
        PlayerReleased?.Invoke();
    }

}
