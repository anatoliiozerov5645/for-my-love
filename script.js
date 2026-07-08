const hearts = document.querySelector(".hearts");


function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration = Math.random() * 3 + 3 + "s";

    heart.style.fontSize = Math.random() * 20 + 20 + "px";


    hearts.appendChild(heart);


    setTimeout(() => {
        heart.remove();
    }, 5000);
}


setInterval(createHeart, 300);
const memories = document.querySelectorAll(".memory");

function showMemories() {

    memories.forEach(memory => {

        const top = memory.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            memory.classList.add("show");

        }

    });

}

window.addEventListener("scroll", showMemories);

showMemories();
const showFormBtn = document.getElementById("showFormBtn");
const achievementForm = document.getElementById("achievementForm");
showFormBtn.addEventListener("click", function () {

    achievementForm.classList.remove("hidden");

});
showFormBtn.addEventListener("click", function () {

    achievementForm.classList.remove("hidden");

    showFormBtn.classList.add("hidden");

});
const saveAchievementBtn = document.getElementById("saveAchievementBtn");
const achievementInput = document.getElementById("achievementInput");
const cardsContainer = document.querySelector(".cards");
let achievements = JSON.parse(localStorage.getItem("achievements")) || [];
function loadAchievements() {

    achievements.forEach(function(achievement) {

        const newCard = document.createElement("div");

        newCard.classList.add("card");

        newCard.innerHTML = `
            <h3>Новое достижение</h3>
            <p>${achievement}</p>
        `;

        cardsContainer.appendChild(newCard);

    });

}
saveAchievementBtn.addEventListener("click", function () {
    const newAchievement = achievementInput.value;

    if (newAchievement === "") {
        return;
    }
    achievements.push(newAchievement);
    localStorage.setItem("achievements", JSON.stringify(achievements));
    console.log(achievements);
    const newCard = document.createElement("div");

    newCard.classList.add("card");

    newCard.innerHTML = `
        <h3>Новое достижение</h3>
        <p>${newAchievement}</p>
    `;

    cardsContainer.appendChild(newCard);
    achievementInput.value = "";
    achievementForm.classList.add("hidden");
    showFormBtn.classList.remove("hidden");

});
loadAchievements();
const envelope = document.getElementById("envelope");

envelope.addEventListener("click", function(){

    envelope.classList.toggle("open");

});
const startButton = document.querySelector('a[href="#smart"]');
const smartSection = document.getElementById("smart");

startButton.addEventListener("click", function () {

    smartSection.classList.remove("book-page");

    setTimeout(() => {

        smartSection.classList.add("book-page");

    }, 50);

});