// Load existing appointments
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

// Display appointments when page loads
window.onload = function () {
    displayAppointments();
};

// Add Appointment
function addAppointment(event) {
    event.preventDefault();

    const appointment = {
        id: Date.now(),
        patientName: document.getElementById("patientName").value,
        doctorName: document.getElementById("doctorName").value,
        appointmentDate: document.getElementById("appointmentDate").value,
        appointmentTime: document.getElementById("appointmentTime").value,
        reason: document.getElementById("reason").value
    };

    appointments.push(appointment);

    localStorage.setItem("appointments", JSON.stringify(appointments));

    alert("Appointment Booked Successfully!");

    document.getElementById("appointmentForm").reset();

    displayAppointments();
}

// Display All Appointments
function displayAppointments() {

    const table = document.getElementById("appointmentTable");

    table.innerHTML = "";

    appointments.forEach((appointment, index) => {

        table.innerHTML += `
            <tr>
                <td>${appointment.id}</td>
                <td>${appointment.patientName}</td>
                <td>${appointment.doctorName}</td>
                <td>${appointment.appointmentDate}</td>
                <td>${appointment.appointmentTime}</td>
                <td>${appointment.reason}</td>
                <td>
                    <button onclick="deleteAppointment(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

// Delete Appointment
function deleteAppointment(index) {

    if (confirm("Delete this appointment?")) {

        appointments.splice(index, 1);

        localStorage.setItem("appointments", JSON.stringify(appointments));

        displayAppointments();
    }
}

// Search Appointment
function searchAppointment() {

    const keyword = document
        .getElementById("searchAppointment")
        .value
        .toLowerCase();

    const filtered = appointments.filter(appointment =>
        appointment.patientName.toLowerCase().includes(keyword) ||
        appointment.doctorName.toLowerCase().includes(keyword)
    );

    const table = document.getElementById("appointmentTable");

    table.innerHTML = "";

    filtered.forEach((appointment, index) => {

        table.innerHTML += `
            <tr>
                <td>${appointment.id}</td>
                <td>${appointment.patientName}</td>
                <td>${appointment.doctorName}</td>
                <td>${appointment.appointmentDate}</td>
                <td>${appointment.appointmentTime}</td>
                <td>${appointment.reason}</td>
                <td>
                    <button onclick="deleteAppointment(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}