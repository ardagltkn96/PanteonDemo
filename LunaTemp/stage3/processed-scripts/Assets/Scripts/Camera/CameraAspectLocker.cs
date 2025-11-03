using UnityEngine;

[RequireComponent(typeof(Camera))]
public class CameraAspectLocker : MonoBehaviour
{
    [Tooltip("Target content aspect (9:16 for portrait)")]
    public Vector2 targetAspect = new Vector2(9, 16);

    Camera cam;

    void Awake() { cam = GetComponent<Camera>(); Apply(); }
    void OnPreCull() { Apply(); }     // keep correct on resize
#if UNITY_EDITOR
    void Update() { Apply(); }        // hot reload in Game view
#endif

    void Apply()
    {
        float target = targetAspect.x / targetAspect.y;       // 0.5625
        float window = (float)Screen.width / Screen.height;

        if (window > target)
        {
            // window is wider -> pillarbox
            float scaleW = target / window;
            float x = (1f - scaleW) * 0.5f;
            cam.rect = new Rect(x, 0f, scaleW, 1f);
        }
        else
        {
            // window is taller/narrower -> letterbox
            float scaleH = window / target;
            float y = (1f - scaleH) * 0.5f;
            cam.rect = new Rect(0f, y, 1f, scaleH);
        }
    }
}
