using UnityEngine;

public class PlayerAnimatorController : MonoBehaviour
{
    [Header("References")]
    public PlayerController player;
    public Animator animator;

    [Header("Blend & Thresholds")]
    [Range(0f, 0.3f)] public float moveDeadzone = 0.05f; 

    [Header("Animation Speed")]
    public float baseAnimSpeed = 1.0f;   
    
    float _blend; 

    void Reset()
    {
        animator = GetComponent<Animator>();
        player = GetComponent<PlayerController>();
    }

    void Update()
    {
        if (!animator || !player) return;

        if (PlayerController.isPaused)
        {
            animator.SetFloat("MoveSpeed", 0f);
            animator.speed = 1f;
            return;
        }

        // Check for input
        bool hasInput = false;

        if (player.joystick && player.joystick.IsPressed)
        {
            // Check for if handle is above the deadzone
            var v = player.joystick.Read();
            hasInput = (v.sqrMagnitude > (moveDeadzone * moveDeadzone));
        }
        else if (player.useKeyboardFallback)
        {
            float hx = Input.GetAxisRaw("Horizontal");
            float vz = Input.GetAxisRaw("Vertical");
            hasInput = (hx != 0f || vz != 0f);
        }

        // Set instantly
        animator.SetFloat("MoveSpeed", hasInput ? 1f : 0f);

        // Always static speed
        animator.speed = baseAnimSpeed;
    }


}