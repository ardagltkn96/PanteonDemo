using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;
public class SimpleJoystick : MonoBehaviour, IPointerDownHandler, IPointerUpHandler, IDragHandler
{
    [Header("References")]
    public RectTransform bg;
    public RectTransform handle;

    [Header("Settings")]
    [Tooltip("Handle maksimum sapma yarıçapı (px)")]
    public float maxRadius = 70f;
    public bool snapping = false;
    
    [Header("Filtering")]
    [Range(0f, 0.3f)] public float deadZone = 0.05f; 
    
    public bool IsPressed { get; private set; } 
    
    public Vector2 Read() => IsPressed ? _input : Vector2.zero;

    Vector2 _input;       
    Vector2 _center;

    

    void Awake()
    {
        if (!bg || !handle) Debug.LogError("SimpleJoystick: bg/handle assign et.");
        _center = bg.position;
        ResetHandle();
        IsPressed = false;
    }
    
    void OnDisable()
    {
        IsPressed = false;
        _input = Vector2.zero;
        ResetHandle();
    }

    public void Clear()
    {
        IsPressed = false;
        _input = Vector2.zero;
        ResetHandle();
    }

    public void OnPointerDown(PointerEventData e)
    {
        _center = bg.position;                       
        IsPressed = true;                               
        OnDrag(e);
    }

    public void OnDrag(PointerEventData e)
    {
        Vector2 pos = e.position;
        Vector2 delta = pos - _center;
        delta = Vector2.ClampMagnitude(delta, maxRadius);
        handle.position = _center + delta;

        Vector2 norm = delta / maxRadius;
        if (snapping)
        {
            Vector2 dir = norm.normalized;
            float angle = Mathf.Atan2(dir.y, dir.x) * Mathf.Rad2Deg;
            angle = Mathf.Round(angle / 45f) * 45f;
            dir = new Vector2(Mathf.Cos(angle * Mathf.Deg2Rad), Mathf.Sin(angle * Mathf.Deg2Rad));
            norm = dir * norm.magnitude;
        }
        _input = Vector2.ClampMagnitude(norm, 1f);
        if (_input.magnitude < deadZone) _input = Vector2.zero;  // deadzone

    }

    public void OnPointerUp(PointerEventData e)
    {
        IsPressed = false;                             
        _input = Vector2.zero;
        ResetHandle();
    }

    void ResetHandle()
    {
        if (handle) handle.position = _center;
    }
}
