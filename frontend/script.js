const API_URL = "http://localhost:5000/";
let monitoringInterval = null;

function addLog(message) {
    const logPanel = document.getElementById("log-panel");
    const timestamp = new Date().toLocaleTimeString();
    const entry = document.createElement("p");
    entry.className = "log-entry";
    entry.textContent = "[" + timestamp + "] " + message;
    const muted = logPanel.querySelector(".log-entry-muted");
    if (muted) {
        logPanel.innerHTML = "";
    }
    logPanel.appendChild(entry);
    logPanel.scrollTop = logPanel.scrollHeight;
}

async function checkApiStatus() {
    const indicator = document.getElementById("status-indicator");
    const message = document.getElementById("status-message");
    const lastChecked = document.getElementById("last-checked");
    const now = new Date().toLocaleTimeString();

    try {
        const response = await fetch(API_URL);
        if (response.ok) {
            const data = await response.json();
            indicator.className = "status-indicator status-online";
            indicator.innerHTML = '<span class="status-dot"></span> Онлайн';
            message.textContent = "Сервер работает. Ответ: " + JSON.stringify(data);
            lastChecked.textContent = "Последняя проверка: " + now;
            addLog("API доступен — соединение установлено");
        } else {
            indicator.className = "status-indicator status-offline";
            indicator.innerHTML = '<span class="status-dot"></span> Оффлайн';
            message.textContent = "Сервер вернул ошибку: " + response.status;
            lastChecked.textContent = "Последняя проверка: " + now;
            addLog("API вернул статус " + response.status);
        }
    } catch (error) {
        indicator.className = "status-indicator status-offline";
        indicator.innerHTML = '<span class="status-dot"></span> Оффлайн';
        message.textContent = "Не удалось подключиться к серверу (localhost:5000)";
        lastChecked.textContent = "Последняя проверка: " + now;
        addLog("API недоступен — ошибка соединения");
    }
}

function startApiMonitoring() {
    if (monitoringInterval) return;
    checkApiStatus();
    monitoringInterval = setInterval(checkApiStatus, 5000);
    document.getElementById("btn-start").disabled = true;
    document.getElementById("btn-stop").disabled = false;
    document.getElementById("monitoring-status").textContent = "Статус: 🟢 Мониторинг активен (каждые 5 сек)";
    addLog("Мониторинг запущен (интервал: 5 сек)");
}

function stopApiMonitoring() {
    if (monitoringInterval) {
        clearInterval(monitoringInterval);
        monitoringInterval = null;
    }
    document.getElementById("btn-start").disabled = false;
    document.getElementById("btn-stop").disabled = true;
    document.getElementById("monitoring-status").textContent = "Статус: 🔴 Мониторинг остановлен";
    addLog("Мониторинг остановлен");
}

async function sendDebugRequest() {
    const endpoint = document.getElementById("debug-endpoint").value;
    const responseEl = document.getElementById("debug-response");
    try {
        const response = await fetch("http://localhost:5000" + endpoint);
        const data = await response.json();
        responseEl.textContent = JSON.stringify(data, null, 2);
        responseEl.style.display = "block";
    } catch (error) {
        responseEl.textContent = "Ошибка: API недоступен";
        responseEl.style.display = "block";
    }
}

function clearDebugResponse() {
    const responseEl = document.getElementById("debug-response");
    responseEl.textContent = "";
    responseEl.style.display = "none";
}

window.addEventListener("beforeunload", function () {
    stopApiMonitoring();
});

window.appDebug = {
    checkApiStatus: checkApiStatus,
    startApiMonitoring: startApiMonitoring,
    stopApiMonitoring: stopApiMonitoring
};