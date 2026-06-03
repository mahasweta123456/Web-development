// -----------------------------
// VARIABLES
// -----------------------------

let selectedMovie = "";
let selectedScreen = "";
let selectedTime = "";
let selectedSeats = [];

const ticketPrice = 250;

// -----------------------------
// SEARCH MOVIES
// -----------------------------

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        let cards = document.querySelectorAll(".movie-card");

        cards.forEach(card => {

            let text = card.innerText.toLowerCase();

            if (text.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}

// -----------------------------
// MOVIE SELECTION
// -----------------------------

function selectMovie(movie) {

    selectedMovie = movie;

    document.getElementById("moviesPage").classList.add("hidden");
    document.getElementById("showsPage").classList.remove("hidden");

    document.getElementById("movieName").innerText = selectedMovie;
}

// -----------------------------
// SHOW SELECTION
// -----------------------------

function selectShow(screen, time) {

    selectedScreen = screen;
    selectedTime = time;

    document.getElementById("showsPage").classList.add("hidden");
    document.getElementById("seatPage").classList.remove("hidden");

    createSeats();
}

// -----------------------------
// CREATE SEATS
// -----------------------------

function createSeats() {

    const seatContainer = document.getElementById("seatContainer");

    seatContainer.innerHTML = "";

    selectedSeats = [];

    updateSeatSummary();

    for (let i = 1; i <= 48; i++) {

        const seat = document.createElement("div");

        seat.classList.add("seat");

        let storageKey =
            selectedMovie + "_" +
            selectedScreen + "_" +
            selectedTime + "_" +
            i;

        if (localStorage.getItem(storageKey)) {
            seat.classList.add("booked");
        }

        seat.addEventListener("click", function () {

            if (this.classList.contains("booked")) {
                return;
            }

            this.classList.toggle("selected");

            if (this.classList.contains("selected")) {
                selectedSeats.push(i);
            } else {
                selectedSeats =
                    selectedSeats.filter(
                        seatNo => seatNo !== i
                    );
            }

            updateSeatSummary();

        });

        seatContainer.appendChild(seat);
    }
}

// -----------------------------
// UPDATE TOTAL
// -----------------------------

function updateSeatSummary() {

    document.getElementById("seatCount").innerText =
        selectedSeats.length;

    document.getElementById("totalPrice").innerText =
        selectedSeats.length * ticketPrice;
}

// -----------------------------
// BILL PAGE
// -----------------------------

function showBill() {

    if (selectedSeats.length === 0) {

        alert("Please select at least one seat.");
        return;
    }

    document.getElementById("seatPage").classList.add("hidden");
    document.getElementById("billPage").classList.remove("hidden");

    let subtotal = selectedSeats.length * ticketPrice;

    let convenienceFee = 30;

    let gst = Math.round(subtotal * 0.05);

    let grandTotal =
        subtotal +
        convenienceFee +
        gst;

    document.getElementById("billMovie").innerText =
        "Movie : " + selectedMovie;

    document.getElementById("billScreen").innerText =
        "Screen : " + selectedScreen;

    document.getElementById("billTime").innerText =
        "Show Time : " + selectedTime;

    document.getElementById("billSeats").innerText =
        "Seats : " + selectedSeats.join(", ");

    document.getElementById("billAmount").innerText =
        "Grand Total : ₹" + grandTotal;
}

// -----------------------------
// CONFIRM BOOKING
// -----------------------------

function confirmBooking() {

    selectedSeats.forEach(seatNo => {

        let storageKey =
            selectedMovie + "_" +
            selectedScreen + "_" +
            selectedTime + "_" +
            seatNo;

        localStorage.setItem(storageKey, "booked");

    });

    document.getElementById("billPage")
        .classList.add("hidden");

    document.getElementById("ticketPage")
        .classList.remove("hidden");

    let bookingId =
        "BMS" +
        Math.floor(
            100000 +
            Math.random() * 900000
        );

    document.getElementById("ticketDetails").innerHTML =

        `
        <strong>Movie:</strong> ${selectedMovie}<br><br>

        <strong>Screen:</strong> ${selectedScreen}<br><br>

        <strong>Show Time:</strong> ${selectedTime}<br><br>

        <strong>Seats:</strong> ${selectedSeats.join(", ")}<br><br>

        <strong>Booking ID:</strong> ${bookingId}<br><br>

        <strong>Status:</strong> CONFIRMED ✅
        `;
}

// -----------------------------
// GO HOME
// -----------------------------

function goHome() {

    location.reload();

}