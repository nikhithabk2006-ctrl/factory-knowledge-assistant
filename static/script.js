function fillAlarm(alarm) {
  document.getElementById("alarmInput").value = alarm;
  searchAlarm();
}

document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("alarmInput");

  if (input) {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        searchAlarm();
      }
    });
  }
});
let searchHistory = [];
function getGenericAdvice(alarm) {
  let cause = "Possible operational or maintenance issue";
  let severity = "Medium";
  let steps = [
    "Stop the machine safely if the alarm affects operation.",
    "Check the machine display/logs for exact fault details.",
    "Inspect electrical connections, loose parts, and visible damage.",
    "Verify lubrication, temperature, pressure, and sensor readings.",
    "Restart the machine after corrective checks and monitor performance."
  ];
  let ai = `The alarm "${alarm}" is not available in the current SOP database. Based on factory troubleshooting logic, the issue may be related to sensor malfunction, overload, improper maintenance, electrical fault, or wear in moving parts. Recommended action is to inspect the affected subsystem, review machine logs, and escalate to maintenance if the alarm repeats.`;

  if (alarm.includes("sensor")) {
    cause = "Sensor misalignment / faulty sensor / wiring issue";
    severity = "Medium";
    steps = [
      "Check whether the sensor is physically aligned correctly.",
      "Inspect sensor wiring and connector condition.",
      "Clean dust/oil around the sensor surface.",
      "Test sensor signal from control panel or PLC input.",
      "Replace sensor if no signal or unstable reading is found."
    ];
    ai = "This alarm appears related to sensor failure or wrong sensor readings. Common reasons include dust buildup, loose wiring, damaged sensor head, or misalignment. Preventive maintenance should include regular cleaning, connector inspection, and periodic sensor calibration.";
  }

  else if (alarm.includes("temperature") || alarm.includes("heat") || alarm.includes("overheat")) {
    cause = "Overheating due to overload / cooling failure / friction";
    severity = "High";
    steps = [
      "Stop the machine and allow it to cool.",
      "Check cooling fan, vents, and airflow blockage.",
      "Inspect lubrication levels and moving parts friction.",
      "Check if machine load exceeded operating limit.",
      "Restart only after temperature returns to normal."
    ];
    ai = "The alarm indicates abnormal temperature rise. This is commonly caused by overload, blocked cooling airflow, insufficient lubrication, or prolonged operation. Recommended preventive action is thermal inspection, fan cleaning, and load balancing.";
  }

  else if (alarm.includes("pressure") || alarm.includes("hydraulic") || alarm.includes("pneumatic")) {
    cause = "Pressure drop / leakage / weak pump or valve issue";
    severity = "Medium";
    steps = [
      "Inspect pressure lines and joints for leakage.",
      "Check pump operation and fluid/air level.",
      "Verify valve positions and regulator settings.",
      "Tighten loose fittings and replace damaged hose/seals.",
      "Run machine again and confirm stable pressure."
    ];
    ai = "This alarm is likely linked to unstable hydraulic or pneumatic pressure. Possible causes include leakage, low oil/air level, weak pump output, or faulty valve control. Preventive maintenance should focus on leak inspection, pressure testing, and seal replacement.";
  }

  else if (alarm.includes("vibration") || alarm.includes("noise") || alarm.includes("bearing")) {
    cause = "Bearing wear / imbalance / misalignment / friction";
    severity = "High";
    steps = [
      "Stop the machine and inspect vibration/noise source.",
      "Check bearing condition and lubrication.",
      "Inspect shaft alignment and coupling tightness.",
      "Look for loosened mounts or rotating imbalance.",
      "Replace damaged bearing/components before restart."
    ];
    ai = "This issue resembles a mechanical vibration or bearing-related fault. The most likely causes are poor lubrication, misalignment, worn bearings, or imbalance in rotating components. Condition monitoring and vibration analysis can reduce repeat failures.";
  }

  else if (alarm.includes("belt") || alarm.includes("slip") || alarm.includes("pulley")) {
    cause = "Loose belt / pulley misalignment / worn belt";
    severity = "Low";
    steps = [
      "Inspect belt tension and alignment.",
      "Check pulley wear and belt surface condition.",
      "Adjust belt tension to recommended level.",
      "Replace cracked or worn belt if needed.",
      "Run machine and verify smooth motion."
    ];
    ai = "This alarm suggests belt transmission inefficiency. It may occur because of low belt tension, pulley wear, or misalignment. Preventive action includes periodic belt inspection, pulley cleaning, and scheduled replacement of worn belts.";
  }

  else if (alarm.includes("motor") || alarm.includes("drive")) {
    cause = "Motor overload / fan failure / electrical issue";
    severity = "High";
    steps = [
      "Stop the motor immediately.",
      "Inspect motor cooling fan and airflow.",
      "Check motor current, load, and lubrication.",
      "Inspect terminals and electrical supply stability.",
      "Restart and monitor temperature/current."
    ];
    ai = "This looks like a motor or drive-related issue. Common causes include overload, cooling failure, unstable supply, or internal winding stress. Recommended action is motor inspection, load verification, and preventive maintenance scheduling.";
  }

  else if (alarm.includes("plc") || alarm.includes("communication") || alarm.includes("network")) {
    cause = "PLC communication loss / cable fault / module issue";
    severity = "Medium";
    steps = [
      "Check PLC power and communication status LEDs.",
      "Inspect Ethernet/serial communication cables.",
      "Verify module connection and network settings.",
      "Restart HMI/PLC communication interface if required.",
      "Check alarm logs for timeout or address mismatch."
    ];
    ai = "This appears to be a PLC or communication-related issue. Likely causes include disconnected cables, IP/address mismatch, module fault, or controller timeout. Preventive checks should include cable inspection, backup communication settings, and PLC diagnostics.";
  }

  return { cause, severity, steps, ai };
}

function getSpareParts(alarm) {
  alarm = alarm.toLowerCase();

  if (alarm.includes("motor")) {
    return [
      "Cooling fan",
      "Motor lubricant / grease",
      "Motor bearing set",
      "Vent cleaning kit"
    ];
  }

  else if (alarm.includes("hydraulic") || alarm.includes("pressure")) {
    return [
      "Hydraulic oil",
      "Seal kit / O-rings",
      "Hydraulic hose",
      "Pressure valve / pump repair kit"
    ];
  }

  else if (alarm.includes("bearing")) {
    return [
      "Replacement bearing",
      "Lubrication grease",
      "Shaft alignment tools",
      "Bearing puller kit"
    ];
  }

  else if (alarm.includes("belt") || alarm.includes("pulley")) {
    return [
      "Drive belt",
      "Pulley set",
      "Belt tensioner",
      "Alignment tool"
    ];
  }

  else if (alarm.includes("sensor")) {
    return [
      "Replacement sensor",
      "Sensor cable / connector",
      "Mounting bracket",
      "Cleaning spray / calibration tools"
    ];
  }

  else if (alarm.includes("plc") || alarm.includes("communication")) {
    return [
      "Communication cable",
      "PLC I/O module",
      "Network connector",
      "Power supply module"
    ];
  }

  else {
    return [
      "Inspection toolkit",
      "Lubricant / cleaning materials",
      "Electrical connector set",
      "General maintenance spare kit"
    ];
  }
}

function searchAlarm() {
  const alarm = document.getElementById("alarmInput").value.toLowerCase().trim();
  const result = document.getElementById("result");

  if (!alarm) {
    result.innerHTML = `
      <div class="result-section">
        <h3>Please enter an alarm</h3>
        <p>Try alarms like <b>motor overheating</b>, <b>hydraulic pressure low</b>, <b>bearing failure</b>, <b>sensor fault</b>, <b>PLC communication error</b>, <b>machine vibration</b>.</p>
      </div>
    `;
  // Update Search History
if (!searchHistory.includes(alarm)) {
    searchHistory.unshift(alarm);

    if (searchHistory.length > 5) {
        searchHistory.pop();
    }
}
  }

const history = document.getElementById("historyList");

if (history) {
    history.innerHTML = "";

    searchHistory.forEach(item => {
        history.innerHTML += `<li>${item}</li>`;
    });
}

  // auto-fill note alarm field
  const noteAlarmInput = document.getElementById("noteAlarm");
  if (noteAlarmInput) {
    noteAlarmInput.value = alarm;
  }

  let html = "";

  if (alarm.includes("motor overheating")) {
    html = `
      <div class="result-section">
        <h3>🚨 Alarm Details</h3>
        <p><b>Alarm:</b> Motor Overheating</p>
        <p><b>Cause:</b> Cooling fan failure / poor lubrication / overload</p>
        <p><b>Severity:</b> <span class="high">High</span></p>
      </div>

      <div class="result-section">
        <h3>🛠 SOP / Troubleshooting Steps</h3>
        <ol>
          <li>Stop the machine immediately.</li>
          <li>Check cooling fan operation and airflow blockage.</li>
          <li>Inspect lubrication levels and motor load.</li>
          <li>Allow motor to cool down for 10–15 minutes.</li>
          <li>Restart and monitor temperature.</li>
        </ol>
      </div>

      <div class="result-section">
        <h3>📄 Previous Similar Incidents</h3>
        <p>7 similar incidents found in maintenance history.</p>
      </div>

      <div class="result-section ai-box">
        <h3>🤖 AI Recommendation</h3>
        <p>
          Based on historical maintenance patterns, this alarm is likely caused by overheating due to insufficient cooling or continuous overload.
          Recommended preventive action is to schedule motor inspection, clean vents, verify lubrication schedule, and check load balancing on the machine.
        </p>
      </div>
    `;
  }

  else if (alarm.includes("hydraulic pressure low")) {
    html = `
      <div class="result-section">
        <h3>🚨 Alarm Details</h3>
        <p><b>Alarm:</b> Hydraulic Pressure Low</p>
        <p><b>Cause:</b> Hydraulic leakage / low oil level / weak pump</p>
        <p><b>Severity:</b> <span class="medium">Medium</span></p>
      </div>

      <div class="result-section">
        <h3>🛠 SOP / Troubleshooting Steps</h3>
        <ol>
          <li>Inspect hydraulic lines for visible leaks.</li>
          <li>Check oil level and refill if necessary.</li>
          <li>Inspect pump pressure and valve connections.</li>
          <li>Tighten loose joints and replace damaged hoses.</li>#
          <li>Run machine and verify stable pressure.</li>
        </ol>
      </div>

      <div class="result-section">
        <h3>📄 Previous Similar Incidents</h3>
        <p>4 similar incidents found in maintenance history.</p>
      </div>

      <div class="result-section ai-box">
        <h3>🤖 AI Recommendation</h3>
        <p>
          This alarm usually indicates pressure drop due to oil leakage or pump inefficiency.
          Preventive maintenance should include periodic hydraulic line inspection, seal replacement, and oil-level monitoring.
        </p>
      </div>
    `;
  }

  else if (alarm.includes("bearing failure")) {
    html = `
      <div class="result-section">
        <h3>🚨 Alarm Details</h3>
        <p><b>Alarm:</b> Bearing Failure</p>
        <p><b>Cause:</b> Excess friction / poor lubrication / worn bearing</p>
        <p><b>Severity:</b> <span class="high">High</span></p>
      </div>

      <div class="result-section">
        <h3>🛠 SOP / Troubleshooting Steps</h3>
        <ol>
          <li>Stop machine operation immediately.</li>
          <li>Inspect bearing temperature, noise, and vibration.</li>
          <li>Remove damaged bearing.</li>
          <li>Install new bearing and apply proper lubrication.</li>
          <li>Test machine and monitor vibration levels.</li>
        </ol>
      </div>

      <div class="result-section">
        <h3>📄 Previous Similar Incidents</h3>
        <p>5 similar incidents found in maintenance history.</p>
      </div>

      <div class="result-section ai-box">
        <h3>🤖 AI Recommendation</h3>
        <p>
          Bearing failures are often linked to lubrication issues, misalignment, or long runtime stress.
          Suggested action is to add vibration monitoring, improve lubrication intervals, and inspect shaft alignment.
        </p>
      </div>
    `;
  }

  else if (alarm.includes("belt slippage")) {
    html = `
      <div class="result-section">
        <h3>🚨 Alarm Details</h3>
        <p><b>Alarm:</b> Belt Slippage</p>
        <p><b>Cause:</b> Loose belt / pulley misalignment / worn belt surface</p>
        <p><b>Severity:</b> <span class="low">Low</span></p>
      </div>

      <div class="result-section">
        <h3>🛠 SOP / Troubleshooting Steps</h3>
        <ol>
          <li>Inspect belt tension and adjust if loose.</li>
          <li>Check pulley alignment.</li>
          <li>Replace worn-out belt if necessary.</li>
          <li>Run machine and observe movement.</li>
        </ol>
      </div>

      <div class="result-section">
        <h3>📄 Previous Similar Incidents</h3>
        <p>3 similar incidents found in maintenance history.</p>
      </div>

      <div class="result-section ai-box">
        <h3>🤖 AI Recommendation</h3>
        <p>
          Belt slippage generally occurs due to tension loss or pulley wear.
          Preventive checks should include weekly belt tension verification, pulley cleaning, and belt replacement if worn.
        </p>
      </div>
    `;
  }

  else {
    const data = getGenericAdvice(alarm);

    const severityClass =
      data.severity.toLowerCase() === "high"
        ? "high"
        : data.severity.toLowerCase() === "medium"
        ? "medium"
        : "low";

    html = `
      <div class="result-section">
        <h3>🚨 Alarm Details</h3>
        <p><b>Alarm:</b> ${alarm}</p>
        <p><b>Possible Cause:</b> ${data.cause}</p>
        <p><b>Severity:</b> <span class="${severityClass}">${data.severity}</span></p>
      </div>

      <div class="result-section">
        <h3>🛠 Suggested Troubleshooting Steps</h3>
        <ol>
          ${data.steps.map(step => `<li>${step}</li>`).join("")}
        </ol>
      </div>

      <div class="result-section">
        <h3>📄 Incident Retrieval</h3>
        <p>No exact historical match found in local SOP database.</p>
        <p>Showing AI-assisted troubleshooting guidance for this alarm.</p>
      </div>

      <div class="result-section ai-box">
        <h3>🤖 AI Recommendation</h3>
        <p>${data.ai}</p>
      </div>
    `;
  }

  // Spare parts section add chestunnam
  const spareParts = getSpareParts(alarm);

  html += `
    <div class="result-section parts-box">
      <h3>🧰 Recommended Spare Parts / Maintenance Items</h3>
      <ul>
        ${spareParts.map(part => `<li>${part}</li>`).join("")}
      </ul>
    </div>
  `;

  html += `<button class="download-btn" onclick="downloadReport()">⬇ Download Report</button>`;
  result.innerHTML = html;
}

function saveNote() {
  const noteAlarm = document.getElementById("noteAlarm");
  const operatorNote = document.getElementById("operatorNote");
  const noteStatus = document.getElementById("noteStatus");
  const notesList = document.getElementById("notesList");

  if (!noteAlarm || !operatorNote || !noteStatus || !notesList) {
    alert("Notes section elements not found.");
    return;
  }

  const alarm = noteAlarm.value.trim();
  const note = operatorNote.value.trim();
  const status = noteStatus.value;

  if (alarm === "" || note === "") {
    alert("Please enter both alarm name and operator note.");
    return;
  }

  const noteItem = document.createElement("div");
  noteItem.className = "note-item";
  noteItem.innerHTML = `
    <b>Alarm:</b> ${alarm} |
    <b>Status:</b> ${status}<br>
    <span>${note}</span>
  `;

  notesList.insertBefore(noteItem, notesList.firstChild);

  operatorNote.value = "";
  noteStatus.value = "Open";

  alert("Note saved successfully!");
}

function downloadReport() {
  const resultText = document.getElementById("result").innerText;
  const blob = new Blob([resultText], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "factory_alarm_report.txt";
  link.click();
}
function toggleTheme(){

document.body.classList.toggle("dark");

}
async function uploadImage() {

    const file = document.getElementById("imageInput").files[0];

    if (!file) {
        alert("Please select an image.");
        return;
    }

    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch("/analyze-image", {
        method: "POST",
        body: formData
    });

    const data = await response.json();

    document.getElementById("result").innerHTML = `

        <div class="result-section">

        <h2>🤖 AI Image Analysis</h2>

        <pre style="white-space:pre-wrap;font-size:16px;line-height:1.7">

${data.result}

        </pre>

        </div>

    `;
}