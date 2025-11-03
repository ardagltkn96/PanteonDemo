using UnityEngine;
using System.Collections;

[DisallowMultipleComponent]
public class StepHook_Delivery : MonoBehaviour
{
    [Header("Assign")]
    public ScenarioStepZone stepZone;
    public DeliveryZone deliveryZone;
    public LuggageDeliveryController playerDelivery; 

    bool _armed;

    void OnEnable()
    {
        if (playerDelivery != null)
            playerDelivery.OnAllDelivered += HandleAllDelivered;

        StartCoroutine(Co_WaitAndHook());
    }

    IEnumerator Co_WaitAndHook()
    {
        while (ScenarioDirector.I == null) yield return null;
        ScenarioDirector.I.StepChanged += OnStepChanged;
        OnStepChanged(ScenarioDirector.I.CurrentIndex);
    }

    void OnDisable()
    {
        if (playerDelivery != null)
            playerDelivery.OnAllDelivered -= HandleAllDelivered;

        if (ScenarioDirector.I != null)
            ScenarioDirector.I.StepChanged -= OnStepChanged;
    }

    void OnStepChanged(int _)
    {
        _armed = (ScenarioDirector.I.Current == stepZone);
        GuardActive();
    }

    void GuardActive()
    {
        if (!deliveryZone) return;
        var col = deliveryZone.GetComponent<Collider>();
        if (col) col.enabled = _armed; //Works only for currently active scenario step
    }

    void HandleAllDelivered()
    {
        if (!_armed) return; // If triggered on a different scenario step, ignore it

        // Reset fill
        if (stepZone && stepZone.fillImage)
            stepZone.fillImage.fillAmount = 0f;
        
        ScenarioDirector.I.MarkCompleted(stepZone);
    }
}