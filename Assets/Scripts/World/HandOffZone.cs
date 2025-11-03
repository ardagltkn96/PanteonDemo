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

        // Lock
        PlayerController.isPaused = true;
        _active = true;
        _t = 0f;
        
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
    }

    public void ReleasePlayer()
    {
        _active = false;

        // Dont insta leave hold pose anim
        isHoldingPose = true;

        PlayerController.isPaused = false;
        PlayerReleased?.Invoke();
    }

}
