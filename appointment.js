let bookings = JSON.parse(localStorage.getItem("bookings")) || {};

let datePicker = document.getElementById("date-picker");
let timeSlotsContainer = document.getElementById("time-slots");
let selectedTime = null;

let availableSlots = ["10:00", "11:00", "12:00", "01:00", "02:00", "03:00"];

datePicker.addEventListener("change", () => {
  selectedTime = null; 
  renderSlots(datePicker.value);
});

function renderSlots(date) {
  timeSlotsContainer.innerHTML = "";
  
  availableSlots.forEach(time => {
    let slot = document.createElement("div");
    slot.classList.add("slot");
    slot.textContent = time;

    if (bookings[date] && bookings[date].includes(time)) {
      slot.classList.add("booked");
    }

    slot.addEventListener("click", () => {
      selectedTime = time;
      document.querySelectorAll(".slot").forEach(s => s.classList.remove("selected"));
      slot.classList.add("selected");
      slot.style.background = "#007bff";
      slot.style.color = "white";
    });

    timeSlotsContainer.appendChild(slot);
  });
}

document.getElementById("book-btn").addEventListener("click", () => {
  let date = datePicker.value;
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let msg = document.getElementById("msg");

  if (!date || !selectedTime || !name || !phone) {
    msg.textContent = "Please fill all fields.";
    msg.style.color = "red";
    return;
  }

  if (!bookings[date]) bookings[date] = [];
  bookings[date].push(selectedTime);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  msg.textContent = "Appointment Booked Successfully ✅";
  msg.style.color = "green";

  renderSlots(date);
});
