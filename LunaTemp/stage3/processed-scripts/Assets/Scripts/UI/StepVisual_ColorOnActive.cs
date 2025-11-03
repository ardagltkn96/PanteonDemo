using UnityEngine;
using UnityEngine.UI;
using System.Collections;

[DisallowMultipleComponent]
public class StepVisual_ColorOnActive : MonoBehaviour
{
    [Header("Link")]
    public ScenarioStepZone stepZone;
    public Image targetImage;

    [Header("Colors")]
    public Color activeColor = new Color(0f, 1f, 0f, 1f);     // yeşil
    public Color inactiveColor = new Color(1f, 1f, 1f, 1f);   // beyaz
    public float fadeSpeed = 5f;

    Color _current;
    bool _isActive;

    void OnEnable() { StartCoroutine(Co_Hook()); }

    IEnumerator Co_Hook()
    {
        while (ScenarioDirector.I == null) yield return null;
        ScenarioDirector.I.StepChanged += OnStepChanged;
        OnStepChanged(ScenarioDirector.I.CurrentIndex);
    }

    void OnDisable()
    {
        if (ScenarioDirector.I != null)
            ScenarioDirector.I.StepChanged -= OnStepChanged;
    }

    void OnStepChanged(int _)
    {
        _isActive = (ScenarioDirector.I.Current == stepZone);
    }

    void Update()
    {
        if (!targetImage) return;
        Color target = _isActive ? activeColor : inactiveColor;
        _current = Color.Lerp(_current, target, Time.deltaTime * fadeSpeed);
        targetImage.color = _current;
    }
}
