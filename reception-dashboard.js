let tokenCounter = 1000;

const appointments = [
  { token: "TKN1001", name: "John Doe", doctor: "Dr. Smith", time: "10:00 AM" },
  { token: "TKN1002", name: "Jane Smith", doctor: "Dr. Meera", time: "10:30 AM" }
];

document.addEventListener("DOMContentLoaded", () => {
  // Load initial stats
  document.getElementById("patientsCount").textContent = appointments.length;
  document.getElementById("tokensCount").textContent = appointments.length;
  document.getElementById("appointmentsCount").textContent = appointments.length;

  // Load appointments
  const tableBody = document.getElementById("appointmentList");
  appointments.forEach(app => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${app.token}</td>
      <td>${app.name}</td>
      <td>${app.doctor}</td>
      <td>${app.time}</td>
    `;
    tableBody.appendChild(row);
  });
});

function generateToken() {
  tokenCounter++;
  const newToken = "TKN" + tokenCounter;
  alert("Generated Token: " + newToken);
}

function registerPatient() {
  alert("Redirecting to patient registration page...");
  // You can link to registration.html here
}
