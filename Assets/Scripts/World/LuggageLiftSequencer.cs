using UnityEngine;
using System.Collections;
using System.Collections.Generic;
using System.Linq;

[DisallowMultipleComponent]
public class LuggageLiftSequencer : MonoBehaviour
{
    [Header("Refs")]
    public LuggageDropZone sourceZone;          
    public Transform stageAnchor;               
    public LuggageElevatorDevice device;        
    public LuggageTruckTarget truck;           

    [Header("Timings")]
    public float hop1Time = 0.28f;              
    public float hop2Time = 0.28f;              
    public float hop3Time = 0.35f;              
    public float arc1 = 0.20f, arc2 = 0.18f, arc3 = 0.25f;
    public AnimationCurve ease = AnimationCurve.EaseInOut(0,0,1,1);
    public float betweenItemsDelay = 0.10f;
    
    public bool IsRunning => _running;


    bool _running;
    
    public void Begin() { if (!_running) StartCoroutine(Run()); }
    
    List<Transform> CollectBottomUp()
    {
        var anchor = sourceZone && sourceZone.zoneAnchor ? sourceZone.zoneAnchor : (sourceZone ? sourceZone.transform : null);
        if (!anchor) return new List<Transform>();
        var list = new List<Transform>();
        for (int i = 0; i < anchor.childCount; i++) list.Add(anchor.GetChild(i));
        return list.OrderBy(t => t.position.y).ToList();
    }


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
                    lug.SetParent(null, true);   
                    sourceZone.Reflow();         
                }
            }
            
            // Fly to anchor
            if (stageAnchor)
                yield return LuggageJump.Fly(lug, stageAnchor.position, hop1Time, arc1, ease);

            // Fly to device
            if (device && device.pickupAnchor)
            {
                var targetPos = device.pickupAnchor.position;
                var targetRot = device.pickupAnchor.rotation; 

                yield return LuggageJump.Fly(lug, targetPos, hop2Time, arc2, ease, targetRot);

                lug.SetParent(device.pickupAnchor, true);

            }

            // Move device up
            if (device) yield return device.MoveUp();

            // Fly to turck
            if (truck)
            {
                // separate child from parent
                lug.SetParent(null, true);

                Vector3 finalPos = truck.GetNextWorldPos(lug);
                yield return LuggageJump.Fly(lug, finalPos, hop3Time, arc3, ease);

                truck.Accept(lug); // set truck as parent
            }

            // device go down
            if (device) yield return device.MoveDown();

            yield return new WaitForSeconds(betweenItemsDelay);
        }

        _running = false;
    }

}
