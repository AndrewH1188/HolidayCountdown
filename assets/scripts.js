// 1. Grab the parts of the page that we need
const placeInput = document.getElementById("place");
const dateInput = document.getElementById("date");
const button = document.getElementById("go");
const days = document.getElementById("days");
const message = document.getElementById("message");

// 2. Work out the number of days and show it
function showCountdown() {
    if (dateInput.value === "") {
        days.textContent = "?";
        message.textContent = "Choose your leaving date first";
        return; // stop here
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0); //midnight this morning
    const holiday = new Date(dateInput.value + "T00:00:00"); // midnight on the day

    // Dates subtract in millisiconds, so divide the milliseconds in one day
    const daysLeft = Math.round((holiday - today) / 86400000);

    const place = placeInput.value || "your holiday"; // fallback if left blank

    if (daysLeft > 0 ) {
        days.textContent = daysLeft;
        message.textContent = (daysLeft === 1 ? "day" : "days") + " until " + place;
    }
    else if (daysLeft === 0 ) {
        days.textContent= "🧳";
        message.textContent = "Today's the day! Enjoy " + place;
    }
    else {
        days.textContent = "?";
        message.textContent = "That date has passed. Please pick a future one";
    }

    // 3. Restart the bounce animation
    days.classList.remove("pop");
    void days.offsetWidth; // makes the browser notice the class was removed
    days.classList.add("pop")
}

// 4. Run the function when the button is clicked
button.addEventListener("click", showCountdown);