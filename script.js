function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const error = document.getElementById("login-error");
    if (user === "admin" && pass === "1234") {
        document.getElementById("login-box").style.display = "none";
        document.getElementById("booking-box").style.display = "block";
    } else {
        error.textContent = "Invalid login details";
    }
}

function bookAppointment() {
    const name = document.getElementById("patient-name").value;
    const age = document.getElementById("patient-age").value;
    const doctor = document.getElementById("doctor").value;
    const date = document.getElementById("date").value;
    const msg = document.getElementById("booking-message");
    if (name && age && doctor !== "Select Doctor" && date) {
        msg.style.color = "green";
        msg.textContent = `Appointment booked for ${name} with ${doctor} on ${date}.`;
    } else {
        msg.style.color = "red";
        msg.textContent = "Please fill all fields.";
    }
}
