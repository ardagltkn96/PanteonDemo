using UnityEngine;

/// <summary>
/// Koşarken/yürürken ayakların arkasından toz çıkarır.
/// - ParticleSystem Emission 0 olsa bile ps.Emit(...) ile görünür.
/// - Hız eşiği üstünde belirli aralıklarla burst atar.
/// - Zemine raycast ile yapıştırır, oyuncunun yönüne göre offset (local/world) verebilir.
/// </summary>
[DisallowMultipleComponent]
public class DustTrailFX : MonoBehaviour
{
    [Header("Assign (optional)")]
    [Tooltip("Toz için ParticleSystem. Boşsa child'larda aranır.")]
    public ParticleSystem ps;
    [Tooltip("Takip edilecek karakter. Boşsa this.transform.")]
    public Transform follow;

    [Header("Emit Logic")]
    [Tooltip("Bu hızın (m/sn) üzerinde toz çıkar.")]
    public float minSpeed = 0.6f;
    [Tooltip("Burst aralığı (sn).")]
    public float emitInterval = 0.12f;
    [Tooltip("Her burst kaç partikül atsın.")]
    public int burstCount = 6;

    [Header("Placement")]
    [Tooltip("Takip noktasına göre offset değeri.")]
    public Vector3 worldOffset = new Vector3(0f, 0.05f, -0.25f);
    [Tooltip("Offset'i local uzayda uygula (oyuncunun yönüne göre).")]
    public bool offsetInLocalSpace = true;
    [Tooltip("Ray başlangıç yüksekliği.")]
    public float raycastStartHeight = 1.5f;
    [Tooltip("Zeminin üstünde tutulacak yükseklik.")]
    public float stickHeight = 0.02f;
    [Tooltip("Zemin layer mask.")]
    public LayerMask groundMask = ~0;

    [Header("Extras")]
    [Tooltip("Hareket yönüne göre tozu biraz daha arkaya iter.")]
    public bool pushBackWithVelocity = true;
    [Tooltip("Arkaya itme miktarı (m).")]
    public float backPush = 0.15f;
    [Tooltip("Emit aralığına jitter (±%). 0=kapalı, 0.2=±%20.")]
    [Range(0f, 0.5f)] public float intervalJitter = 0.15f;

    Rigidbody _rb;
    Vector3 _prevPos;
    float _timer;
    float _curInterval;

    void Awake()
    {
        if (!follow) follow = transform;
        _rb = GetComponent<Rigidbody>();

        if (!ps)
        {
            ps = GetComponentInChildren<ParticleSystem>(true);
            if (!ps) Debug.LogError($"{name}: DustTrailFX için sahnede bir ParticleSystem child gerekiyor.");
        }
    }

    void OnValidate()
    {
        // Simülasyon uzayı: Dünya (Emit/taşıma için daha problemsiz)
        if (ps)
        {
            var main = ps.main;
            main.simulationSpace = ParticleSystemSimulationSpace.World;
            main.loop = false;
            main.playOnAwake = true;
        }
    }

    void Start()
    {
        if (ps) ps.Play(true); // Emission 0 olsa bile Emit görünür
        _prevPos = follow.position;
        _curInterval = ApplyJitter(emitInterval, intervalJitter);
    }

    void OnDisable()
    {
        if (ps) ps.Stop(true, ParticleSystemStopBehavior.StopEmittingAndClear);
    }

    void Update()
    {
        if (!ps || PlayerController.isPaused) return;

        // --- 1) hız ---
        float speed = 0f;
        if (_rb)
        {
            Vector3 v = _rb.velocity; v.y = 0f;
            speed = v.magnitude;
        }
        else
        {
            Vector3 delta = follow.position - _prevPos; delta.y = 0f;
            speed = delta.magnitude / Mathf.Max(Time.deltaTime, 0.0001f);
        }

        // --- 2) pozisyon (local/world offset + isteğe bağlı back push + raycast) ---
        Vector3 offs = worldOffset;
        if (offsetInLocalSpace && follow)
            offs = follow.TransformVector(worldOffset); // oyuncunun yönüne göre

        Vector3 basePos = follow.position + offs;

        if (pushBackWithVelocity)
        {
            Vector3 moveDir = GetHorizontalVelocityDir();
            if (moveDir.sqrMagnitude > 0.0001f)
                basePos -= moveDir * Mathf.Max(0f, backPush);
        }

        // raycast ile zemine yapıştır
        Vector3 rayStart = basePos + Vector3.up * raycastStartHeight;
        if (Physics.Raycast(rayStart, Vector3.down, out var hit, raycastStartHeight + 2f, groundMask, QueryTriggerInteraction.Ignore))
            basePos = hit.point + Vector3.up * stickHeight;

        ps.transform.position = basePos;

        // --- 3) burst ---
        _timer += Time.deltaTime;
        if (speed > minSpeed && _timer >= _curInterval)
        {
            ps.Emit(Mathf.Max(1, burstCount));
            _timer = 0f;
            _curInterval = ApplyJitter(emitInterval, intervalJitter);
        }

        _prevPos = follow.position;
    }

    Vector3 GetHorizontalVelocityDir()
    {
        if (_rb)
        {
            Vector3 v = _rb.velocity; v.y = 0f;
            return v.sqrMagnitude > 0.0001f ? v.normalized : Vector3.zero;
        }
        else
        {
            Vector3 d = follow.position - _prevPos; d.y = 0f;
            return d.sqrMagnitude > 1e-8f ? d.normalized : Vector3.zero;
        }
    }

    float ApplyJitter(float val, float jitter01)
    {
        if (jitter01 <= 0f) return val;
        float r = Random.Range(-jitter01, jitter01);
        return Mathf.Max(0.01f, val * (1f + r));
    }

#if UNITY_EDITOR
    void OnDrawGizmosSelected()
    {
        if (!follow) follow = transform;
        Vector3 offs = worldOffset;
        if (offsetInLocalSpace && follow)
            offs = follow.TransformVector(worldOffset);
        Vector3 p = (follow ? follow.position : transform.position) + offs;
        Gizmos.color = Color.yellow;
        Gizmos.DrawWireSphere(p, 0.06f);
    }
#endif
}
