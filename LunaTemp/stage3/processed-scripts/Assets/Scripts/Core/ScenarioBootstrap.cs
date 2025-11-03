using UnityEngine;
public class ScenarioBootstrap : MonoBehaviour
{
    void Start(){ ScenarioDirector.I?.BeginAt(0); }
}
