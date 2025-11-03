using UnityEngine;
using System.Collections;
using System.Collections.Generic;
using System.Linq;

[DisallowMultipleComponent]
public class LuggageLiftSequencer : MonoBehaviour
{
    [Header("Refs")]
    public LuggageDropZone sourceZone;          // bavullar burada parent
    public Transform stageAnchor;               // yerden ilk zıplama hedefi
    public LuggageElevatorDevice device;        // animatörlü kol
    public LuggageTruckTarget truck;            // son hedef(ler)

    [Header("Timings")]
    public float hop1Time = 0.28f;              // zeminden stage'e
    public float hop2Time = 0.28f;              // stage'den cihaz üstüne
    public float hop3Time = 0.35f;              // cihazdan kamyona
    public float arc1 = 0.20f, arc2 = 0.18f, arc3 = 0.25f;
    public AnimationCurve ease = AnimationCurve.EaseInOut(0,0,1,1);
    public float betweenItemsDelay = 0.10f;
    
    public bool IsRunning => _running;


    bool _running;

    // Dışarıdan başlat
    public void Begin() { if (!_running) StartCoroutine(Run()); }

    // Source altındaki bavulları al (en alttan başlayarak)
    List<Transform> CollectBottomUp()
    {
        var anchor = sourceZone && sourceZone.zoneAnchor ? sourceZone.zoneAnchor : (sourceZone ? sourceZone.transform : null);
        if (!anchor) return new List<Transform>();
        var list = new List<Transform>();
        for (int i = 0; i < anchor.childCount; i++) list.Add(anchor.GetChild(i));
        // y'ye göre küçükten büyüğe = en alttan yukarı
        return list.OrderBy(t => t.position.y).ToList();
    }

    // LuggageLiftSequencer.cs  (önceden yolladığım dosya)
// ... üst kısım aynı ...

    IEnumerator Run()
    {
        _running = true;

        var items = CollectBottomUp();
        if (items.Count == 0) { _running = false; yield break; }

        foreach (var lug in items)
        {
            if (sourceZone)
            {
                var anchor = sourceZone.zoneAnchor ? sourceZone.zoneAnchor : sourceZone.transform;
                if (lug.parent == anchor)
                {
                    lug.SetParent(null, true);   // artık kuleye ait değil
                    sourceZone.Reflow();         // kule bir kat aşağı insin
                }
            }
            
            // 1) zeminden stage'e
            if (stageAnchor)
                yield return LuggageJump.Fly(lug, stageAnchor.position, hop1Time, arc1, ease);

            // 2) stage'den cihaz üstüne
            if (device && device.pickupAnchor)
            {
                var targetPos = device.pickupAnchor.position;
                var targetRot = device.pickupAnchor.rotation; // cihaz üstünde nasıl duracağını bu belirler

                yield return LuggageJump.Fly(lug, targetPos, hop2Time, arc2, ease, targetRot);

                lug.SetParent(device.pickupAnchor, true);

                // opsiyonel ince ayar:
                // lug.rotation *= Quaternion.Euler(0f, offsetY, 0f);
            }



            // 3) cihaz yukarı
            if (device) yield return device.MoveUp();

            // 4) kamyona uçur
            if (truck)
            {
                // cihaz parent'ından ayır
                lug.SetParent(null, true);

                Vector3 finalPos = truck.GetNextWorldPos(lug);
                yield return LuggageJump.Fly(lug, finalPos, hop3Time, arc3, ease);

                truck.Accept(lug); // kamyona child yap + yığına oturt
            }

            
            // 5) cihaz geri insin
            if (device) yield return device.MoveDown();

            yield return new WaitForSeconds(betweenItemsDelay);
        }

        _running = false;
    }
// ... alt kısım aynı ...

}
