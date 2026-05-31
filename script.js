const noBtn = document.getElementById("noBtn");
const yesBtn = document.querySelector(".yes-btn");

let scale = 1;

noBtn.addEventListener("click", () => {

    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    scale += 0.2; // increase size each click
    yesBtn.style.transform = `scale(${scale})`;

});

function yesClicked() {

    document.body.innerHTML = `
        <div class="success-page">
            <div class="party">🎉</div>

            <h1>NICE ONE!! 🥳</h1>

            <p>wala sana pipigil 🥺</p>

            <button id="nextBtn" class="next-btn" onclick="showDateForm()">
    okay okay! →
</button>

        </div>
    `;

    const nextBtn = document.getElementById("nextBtn");

    nextBtn.style.display = "none";

    setTimeout(() => {
        nextBtn.style.display = "inline-block";
    }, 3000);
}

function showDateForm() {
    document.body.innerHTML = `
        <div class="date-container">

            <div class="progress">
                💖 ─ 💖 ─ 🤍 ─ 🤍
            </div>

            <div class="card">

                <div class="icon">📅 🐾</div>

                <h1>So... when are you free?</h1>

                <label>Pick a Day ✨</label>
                <input type="date" id="date">

                <label>What Time? 🥺</label>
                <select id="time">
                    <option value="">Select a time...</option>
                    <option>9:00 AM - tulog pako 😴</option>
                    <option>12:00 PM - bag o bugtaw🫩</option>
                    <option>1:00 PM - pwede na 😊</option>
                                   </select>

                <p class="time-info" id="timeInfo"></p>

                <button onclick="saveDate()">
    okay next →
</button>
            </div>
        </div>
    `;

    const timeSelect = document.getElementById("time");
    const timeInfo = document.getElementById("timeInfo");

    timeSelect.addEventListener("change", () => {

        const messages = {
            "9:00 AM - tulog pako 😴":
                "Sorry.",
            "12:00 PM - bag o bugtaw🫩":
                "sorry ulit :3",
            "1:00 PM - pwede na 😊":
                "ikaw libre 😛"
            };

        timeInfo.textContent = messages[timeSelect.value] || "";
    });
}

function saveDate() {
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if (!date || !time) {
        alert("Please select a date and time first!");
        return;
    }

    localStorage.setItem("date", date);
    localStorage.setItem("time", time);

    showFoodPage();
}

function showFoodPage() {
    document.body.innerHTML = `
        <div class="food-page">

            <div class="progress">
                💖 ─ 💖 ─ 💖 ─ 🤍
            </div>

            <h1>Ano gusto mo libre ko sayo?🍽️✨</h1>
            <p>(you can pick more than one btw)</p>

            <div class="food-grid">

                <div class="food-card" onclick="toggleFood(this)">
                    <img src="Matcha.jpg" alt="Matcha">
                    <span>Matcha</span>
                </div>

                <div class="food-card" onclick="toggleFood(this)">
                    <img src="Potato.jpg" alt="Potato">
                    <span>Potato</span>
                </div>

                <div class="food-card" onclick="toggleFood(this)">
                    <img src="Ramen.jpg" alt="Ramen">
                    <span>Ramen</span>
                </div>

                <div class="food-card" onclick="toggleFood(this)">
                    <img src="Siomai.jpg" alt="Siomai">
                    <span>Siomai</span>
                </div>

                <div class="food-card" onclick="toggleFood(this)">
                    <img src="Takoyaki.jpg" alt="Takoyaki">
                    <span>Takoyaki</span>
                </div>

                <div class="food-card" onclick="toggleFood(this)">
                    <img src="Fried.jpg" alt="Fried">
                    <span>Fried Chicken</span>
                </div>

            </div>

            <button class="next-btn" onclick="showResult()">
    this one! →
</button>
        </div>
    `;
}

function toggleFood(card){
    card.classList.toggle("selected");
}

function showResult() {

    const selectedFood = document.querySelector(".food-card.selected");

    if (!selectedFood) {
        alert("Please select a food first!");
        return;
    }

    localStorage.setItem(
        "food",
        selectedFood.querySelector("span").textContent
    );

    showFinalPage();
}

function showFinalPage() {

    const date = localStorage.getItem("date");
    const time = localStorage.getItem("time");
    const food = localStorage.getItem("food");

    document.body.innerHTML = `
        <div class="result-page">

            <div class="result-card">

                <h1>Lets gaw lagaw 🥳</h1>

                <p class="subtitle">
                    Can't wait to see you! 😎
                </p>

                <hr>

                <div class="info">
                    <h3>📅 WHEN</h3>
                    <p>${date}</p>
                    <p>${time}</p>
                </div>

                <div class="info">
                    <h3>🤤 FOOD</h3>
                    <p>${food}</p>
                </div>

                <button onclick="copyPlan()">
                    📋 Copy plan & text me
                </button>

            </div>

        </div>
    `;
}
function copyPlan() {

    const date = localStorage.getItem("date");
    const time = localStorage.getItem("time");
    const food = localStorage.getItem("food");

    const text =
`Lets gaw lagaw 🥳

Date: ${date}
Time: ${time}
Food: ${food}`;

    navigator.clipboard.writeText(text);

    alert("Copied!");
}