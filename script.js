// script.js

// Visit Now Button
const visitBtn = document.querySelector(".nav-btn");

visitBtn.addEventListener("click", () => {
  alert("Welcome to Urban Plaza Mall! We are open from 10 AM to 11 PM.");
});

// Grab Offer Button
const offerBtn = document.querySelector(".offer-btn");

offerBtn.addEventListener("click", () => {
  alert("Congratulations! You got up to 60% OFF on Weekend Mega Sale.");
});

// Get Directions Button
const directionBtn = document.querySelector(".contact button");

directionBtn.addEventListener("click", () => {
  alert("Urban Plaza Mall, MG Road, Jaipur, Rajasthan");
});

// Dark / Light Mode Button
const themeBtn = document.createElement("button");
themeBtn.innerText = "🌙 Dark Mode";
themeBtn.className = "theme-btn";
document.querySelector(".navbar").appendChild(themeBtn);

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeBtn.innerText = " Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.innerText = " Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

// Save theme using Local Storage
window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.innerText = " Light Mode";
  }
});

// Image Slider
const mallImages = [
  "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1580793241553-e9f1cce181af?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=900&q=80"
];

let imageIndex = 0;
const heroImg = document.querySelector(".hero-image img");

setInterval(() => {
  imageIndex++;

  if (imageIndex >= mallImages.length) {
    imageIndex = 0;
  }

  heroImg.src = mallImages[imageIndex];
}, 3000);

// FAQ Accordion using JavaScript
const faqSection = document.createElement("section");
faqSection.className = "faq";
faqSection.innerHTML = `
  <div class="section-title">
    <h2>Frequently Asked Questions</h2>
    <p>Find quick answers about Urban Plaza Mall.</p>
  </div>

  <div class="faq-box">
    <div class="faq-item">
      <button class="faq-question">What are the mall timings?</button>
      <p class="faq-answer">The mall is open daily from 10:00 AM to 11:00 PM.</p>
    </div>

    <div class="faq-item">
      <button class="faq-question">Is parking available?</button>
      <p class="faq-answer">Yes, we provide 24/7 secure parking support.</p>
    </div>

    <div class="faq-item">
      <button class="faq-question">Are food courts available?</button>
      <p class="faq-answer">Yes, we have more than 50 food brands in our food court.</p>
    </div>
  </div>
`;

document.querySelector(".food").after(faqSection);

const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
  question.addEventListener("click", () => {
    question.classList.toggle("active");

    const answer = question.nextElementSibling;

    if (answer.style.display === "block") {
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }
  });
});

// Fetch API from local JSON file
fetch("stores.json")
  .then(response => response.json())
  .then(data => {

    const container = document.querySelector(".store-container");
    container.innerHTML = "";

    data.forEach(store => {

      container.innerHTML += `
        <div class="store-card">
            <h3>${store.name}</h3>
            <p>Category: ${store.category}</p>
            <p>${store.floor}</p>
        </div>
      `;

    });

  })
  .catch(error => {
    console.log(error);
  });