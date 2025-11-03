using UnityEngine;
using UnityEngine.SceneManagement;
using TMPro;

public class GameManager : MonoBehaviour
{
    public static GameManager I { get; private set; }

    [Header("Economy")]
    public int money = 0;

    [Header("End UI")]
    public GameObject endGamePanel;       // Başta kapalı
    public TMP_Text completionText;       // "Completion Time: Xm Ys"
    public GameObject[] extraUIToDisable; // Bitince kapanacak UI’lar

    float _runStartTime;
    bool _finished;

    void Awake()
    {
        if (I != null && I != this) { Destroy(gameObject); return; }
        I = this;         // DDOL YOK — sahne reload olunca yeni I atanır
    }

    void Start()
    {
        _finished = false;
        _runStartTime = Time.time;
        if (endGamePanel) endGamePanel.SetActive(false);

        // Güvenlik
        Time.timeScale = 1f;
        FollowCamera.isPaused = false;
        FollowCamera.isPaused = false;
        UI_Money.Refresh(money);
    }

    // ==== Economy ====
    public bool TrySpend(int amount)
    {
        if (amount <= 0 || money < amount) return false;
        money -= amount;
        UI_Money.Refresh(money);
        return true;
    }

    public void AddMoney(int amount)
    {
        if (amount <= 0) return;
        money += amount;
        UI_Money.Refresh(money);
    }

    // ==== Flow ====
    public void CompleteLevel()
    {
        if (_finished) return;
        _finished = true;

        float t = Time.time - _runStartTime;
        int m = Mathf.FloorToInt(t / 60f);
        int s = Mathf.FloorToInt(t % 60f);

        if (completionText) completionText.text = $"Completion Time: {m}m {s}s";
        if (endGamePanel) endGamePanel.SetActive(true);

        if (extraUIToDisable != null)
            foreach (var go in extraUIToDisable) if (go) go.SetActive(false);
    }

    // Restart butonuna bağla
    public void RestartLevel()
    {
        SceneManager.LoadScene(SceneManager.GetActiveScene().name);
    }
}