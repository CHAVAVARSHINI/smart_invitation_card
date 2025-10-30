// Generate QR code for invitation link
const qrCanvas = document.getElementById("qrcode");
const inviteURL = "http://localhost:5500/frontend/index.html"; // change when deployed
QRCode.toCanvas(qrCanvas, inviteURL, { width: 150 });

// RSVP form submission
document.getElementById("rsvpForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    attending: document.getElementById("attending").value,
    guests: document.getElementById("guests").value,
  };

  const res = await fetch("http://localhost:5000/api/rsvp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  document.getElementById("responseMsg").innerText = result.message;
  document.getElementById("rsvpForm").reset();
});
