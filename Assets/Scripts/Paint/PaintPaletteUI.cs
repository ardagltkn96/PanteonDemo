using UnityEngine;
using UnityEngine.UI;
using System.Collections;

[DisallowMultipleComponent]
public class PaintPaletteUI : MonoBehaviour
{
    [Header("Wire")]
    public BoardPainter painter;

    [Header("Buttons (Sarı, Kırmızı, Mavi sırayla)")]
    public Button[] colorButtons;
    public Color[] palette = {
        new Color(1f,0.92f,0.2f),   
        new Color(0.93f,0.2f,0.2f), 
        new Color(0.35f,0.60f,1f)   
    };

    [Header("Selected Scale")]
    public float selectedScale = 1.12f;
    public float idleScale = 1.0f;
    public float scaleLerp = 12f;

    [Header("Brush Size")]
    public Slider sizeSlider;

    int _active = -1;
    Coroutine _scaleCo;
    Transform[] _visuals;

    void Awake()
    {
        // I did this so the horizontal layout group doesnt break my buttons' positions
        _visuals = new Transform[colorButtons.Length];
        for (int i = 0; i < colorButtons.Length; i++)
        {
            var btn = colorButtons[i];
            var v = btn.transform.Find("Visual");
            _visuals[i] = v ? v : btn.transform;

            // I did this so the horizontal layout group doesnt break my buttons' positions
            var rt = btn.GetComponent<RectTransform>();
            var le = btn.GetComponent<LayoutElement>() ?? btn.gameObject.AddComponent<LayoutElement>();
            Vector2 size = rt.rect.size;
            le.minWidth = le.preferredWidth = size.x;
            le.minHeight = le.preferredHeight = size.y;
            le.flexibleWidth = le.flexibleHeight = 0;

            _visuals[i].localScale = Vector3.one * idleScale;

            int k = i;
            btn.onClick.AddListener(() => Select(k));
        }

        if (sizeSlider) sizeSlider.onValueChanged.AddListener(OnSizeSliderChanged);

        if (colorButtons.Length > 0) Select(0);
        if (painter) painter.EnablePainting(true);
    }

    public void Select(int i)
    {
        if (i < 0 || i >= colorButtons.Length) return;

        if (_scaleCo != null) StopCoroutine(_scaleCo);
        _scaleCo = StartCoroutine(ScaleRoutine(i));

        _active = i;
        if (painter && i < palette.Length) painter.SetBrushColor(palette[i]);
    }

    IEnumerator ScaleRoutine(int selected)
    {
        float[] targets = new float[_visuals.Length];
        for (int k = 0; k < _visuals.Length; k++)
            targets[k] = (k == selected) ? selectedScale : idleScale;

        float t = 0f;
        while (t < 1f)
        {
            t += Time.unscaledDeltaTime * scaleLerp;
            for (int k = 0; k < _visuals.Length; k++)
            {
                var tr = _visuals[k];
                float s = Mathf.Lerp(tr.localScale.x, targets[k], t);
                tr.localScale = new Vector3(s, s, 1f);
            }
            yield return null;
        }
        for (int k = 0; k < _visuals.Length; k++)
            _visuals[k].localScale = Vector3.one * targets[k];
    }

    void OnSizeSliderChanged(float raw)
    {
        if (!painter) return;
        // Slider min/max doesnt matter, normalize
        float t01 = Mathf.InverseLerp(sizeSlider.minValue, sizeSlider.maxValue, raw);
        painter.SetBrushSize01(t01);
    }
}
