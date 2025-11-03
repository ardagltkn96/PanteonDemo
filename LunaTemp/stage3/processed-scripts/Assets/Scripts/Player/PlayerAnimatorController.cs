using UnityEngine;

public class PlayerAnimatorController : MonoBehaviour
{
    [Header("References")]
    public PlayerController player;
    public Animator animator;

    [Header("Blend & Thresholds")]
    [Range(0f, 0.3f)] public float moveDeadzone = 0.05f; // same as joystick’s dead zone

    [Header("Animation Speed")]
    public float baseAnimSpeed = 1.0f;    // lowest speed (any movement)
    
    float _blend; // 0 (idle) / 1 (run) with light smoothing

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

        // Sadece "hareket var mı?" (joystick veya klavye)
        bool hasInput = false;

        if (player.joystick && player.joystick.IsPressed)
        {
            // dead zone üstünde mi?
            var v = player.joystick.Read();
            hasInput = (v.sqrMagnitude > (moveDeadzone * moveDeadzone));
        }
        else if (player.useKeyboardFallback)
        {
            float hx = Input.GetAxisRaw("Horizontal");
            float vz = Input.GetAxisRaw("Vertical");
            hasInput = (hx != 0f || vz != 0f);
        }

        // Anında set: hareket varsa 1 (run), yoksa 0 (idle)
        animator.SetFloat("MoveSpeed", hasInput ? 1f : 0f);

        // Oynatma hızı sabit kalsın
        animator.speed = baseAnimSpeed;
    }


}