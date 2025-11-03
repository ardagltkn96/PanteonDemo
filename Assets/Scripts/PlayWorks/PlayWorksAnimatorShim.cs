using UnityEngine;

public class PlayworksAnimatorShim : MonoBehaviour
{
    [Header("Assign Legacy clips (Debug->Legacy=true)")]
    public AnimationClip idle;
    public AnimationClip run;
    public AnimationClip hold;

    [Header("Auto-state detection")]
    [Tooltip("Rigidbody varsa hızdan, yoksa bu değerden karar verir")]
    public float speedThreshold = 0.2f;

    [Tooltip("Playworks'te otomatik devreye girsin (Editor/PC'de devre dışı)")]
    public bool enableInPlayworksOnly = true;

    Animation _anim;
    Animator _animator;
    Rigidbody _rb;

#if PLAYWORKS
    bool _forceEnable = true;
#else
    bool _forceEnable = false;
#endif

    void Awake()
    {
        if (!enableInPlayworksOnly && Application.isEditor)
            Debug.Log("Playworks Animator aktif (Editor test)");
        // Sadece Playworks'te çalıştır (ya da elle aç)
        bool shouldEnable = _forceEnable || !enableInPlayworksOnly;
        if (!shouldEnable) return;

        _animator = GetComponent<Animator>();
        if (_animator) _animator.enabled = false; // Mecanim'i kapat

        _anim = gameObject.GetComponent<Animation>();
        if (!_anim) _anim = gameObject.AddComponent<Animation>();
        _anim.playAutomatically = false;
        _anim.cullingType = AnimationCullingType.AlwaysAnimate;

        // Klipleri ekle (olanları)
        if (idle)   { if (!_anim.GetClip(idle.name))   _anim.AddClip(idle, idle.name); }
        if (run)    { if (!_anim.GetClip(run.name))    _anim.AddClip(run,  run.name);  }
        if (hold)   { if (!_anim.GetClip(hold.name))   _anim.AddClip(hold, hold.name); }

        // Varsayılan: Idle
        PlayOnce(idle);

        _rb = GetComponent<Rigidbody>();
        enabled = true; // Update çalışsın
    }

    void Update()
    {
        // Sadece aktifken mantık çalışsın
        if (_anim == null) return;

        float spd = 0f;
        if (_rb) spd = _rb.velocity.magnitude;

        // Basit durum makinesi: Hold > Run > Idle
        if (hold && _playing == hold.name) { /* dışarıdan StopHold çağrılana kadar kalsın */ }
        else if (run && spd > speedThreshold) PlayOnce(run);
        else PlayOnce(idle);
    }

    string _playing;

    public void PlayIdle() => PlayOnce(idle);
    public void PlayRun()  => PlayOnce(run);
    public void PlayHold() => PlayOnce(hold);
    public void StopHold() => PlayOnce(idle);

    void PlayOnce(AnimationClip clip)
    {
        if (!clip) return;
        if (_playing == clip.name) return;

        _anim.wrapMode = WrapMode.Loop;
        _anim.CrossFade(clip.name, 0.1f);
        _playing = clip.name;
    }
}
