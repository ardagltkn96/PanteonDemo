using UnityEngine;

[RequireComponent(typeof(ParticleSystemRenderer))]
public class AutoParticleMaterial : MonoBehaviour
{
    void Awake()
    {
        var r = GetComponent<ParticleSystemRenderer>();
        if (!r.sharedMaterial)
        {
            // Unity’nin dahili partikül shader’ını kullan
            Shader shader = Shader.Find("Particles/Standard Unlit");
            if (shader)
            {
                Material mat = new Material(shader);
                mat.SetColor("_Color", new Color(0.85f, 0.75f, 0.65f, 0.5f)); // açık toz rengi
                mat.SetFloat("_Mode", 2); // Transparent
                mat.renderQueue = 3000;
                r.sharedMaterial = mat;
            }
            else
            {
                Debug.LogWarning("Particles/Standard Unlit shader bulunamadı, fallback boş render olabilir.");
            }
        }
    }
}