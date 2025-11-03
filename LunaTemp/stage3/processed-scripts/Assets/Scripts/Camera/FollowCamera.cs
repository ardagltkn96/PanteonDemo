using UnityEngine;

/// <summary>
/// Basit izometrik takip kamera.
/// Portre modda farklı en-boy oranlarına esnek offset verir.
/// </summary>
public class FollowCamera : MonoBehaviour
{
    [Header("Target")]
    public Transform target;

    [Header("Framing")]
    public Vector3 offset = new Vector3(0f, 10f, -10f);
    [Range(0f, 1f)] public float smooth = 0.12f;
    public bool lookAtTarget = true;

    public static bool isPaused;

    Vector3 _vel;
    bool _snapNext = true;   // <<< ilk frame tam snap

    void OnEnable()
    {
        // Sahne reload sonrası garantili reset
        isPaused = false;    // <<< statik flag sıfır
        _vel = Vector3.zero;
        _snapNext = true;
    }

    void LateUpdate()
    {
        if (isPaused) return;
        if (!target) return;

        float aspect = (float)Screen.width / Mathf.Max(1, Screen.height);
        Vector3 dynOffset = offset;
        if (aspect < 0.6f)      dynOffset *= 1.1f;
        else if (aspect > 0.7f) dynOffset *= 0.95f;

        Vector3 desired = target.position + dynOffset;

        if (_snapNext)
        {
            transform.position = desired;  // <<< ilk kare doğrudan koy
            _snapNext = false;
        }
        else
        {
            transform.position = Vector3.SmoothDamp(transform.position, desired, ref _vel, smooth);
        }

        if (lookAtTarget)
            transform.rotation = Quaternion.LookRotation(target.position - transform.position, Vector3.up);
    }
}