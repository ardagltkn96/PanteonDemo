using UnityEngine;

[RequireComponent(typeof(Rigidbody))]
public class PlayerController : MonoBehaviour
{
    [Header("Input")]
    public SimpleJoystick joystick;
    public bool useKeyboardFallback = true;

    [Header("Movement")]
    public float walkSpeed = 2f;
    public float runSpeed = 4f;
    public float turnSpeed = 10f;

    [Header("References")]
    public Transform cameraPivot;

    public static bool isPaused = false;
    
    bool _wasPaused;
    
    Rigidbody _rb;
    Vector3 _vel;

    void Awake()
    {
        _rb = GetComponent<Rigidbody>();
        _rb.constraints = RigidbodyConstraints.FreezeRotationX | RigidbodyConstraints.FreezeRotationZ | RigidbodyConstraints.FreezePositionY;
    }

    void FixedUpdate()
    {
        if (isPaused != _wasPaused)
        {
            if (isPaused) { _rb.velocity = Vector3.zero; }
            else { if (joystick) joystick.Clear(); }
            _wasPaused = isPaused;
        }

        Vector2 input = Vector2.zero;

        if (isPaused)
        {
            _rb.velocity = Vector3.zero;
            if (joystick) joystick.gameObject.SetActive(false);
            return;
        }

        if (joystick) joystick.gameObject.SetActive(true);

        // Only read when its being used
        if (joystick && joystick.IsPressed)
            input = joystick.Read();

        // I added a keyboard fallback for testing, not really usefull
        if (useKeyboardFallback && input.sqrMagnitude < 0.01f)
        {
            input.x = Input.GetAxisRaw("Horizontal");
            input.y = Input.GetAxisRaw("Vertical");
            input = Vector2.ClampMagnitude(input, 1f);
        }

        Vector3 wishDir = Vector3.zero;
        if (input.sqrMagnitude > 0.0001f)
        {
            Vector3 fwd = cameraPivot ? Vector3.ProjectOnPlane(cameraPivot.forward, Vector3.up).normalized : Vector3.forward;
            Vector3 right = cameraPivot ? Vector3.ProjectOnPlane(cameraPivot.right,   Vector3.up).normalized : Vector3.right;
            wishDir = (right * input.x + fwd * input.y).normalized;
        }

        float dynamicSpeed = (wishDir.sqrMagnitude > 0.0001f) ? runSpeed : 0f;
        
        Vector3 targetVel = wishDir * dynamicSpeed;
        Vector3 newPos = _rb.position + targetVel * Time.fixedDeltaTime;
        
        _rb.MovePosition(new Vector3(newPos.x, _rb.position.y, newPos.z));
        
        if (wishDir.sqrMagnitude > 0.0001f)
        {
            Quaternion look = Quaternion.LookRotation(wishDir, Vector3.up);
            transform.rotation = Quaternion.Slerp(transform.rotation, look, turnSpeed * Time.fixedDeltaTime);
        }

    }

}
