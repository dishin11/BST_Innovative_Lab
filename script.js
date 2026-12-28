// ============================================================
// BST INNOVATION LAB - SCRIPT
// This file handles 4 things:
//   1. Mobile hamburger menu
//   2. Closing the mobile menu after clicking a link
//   3. FAQ accordion
//   4. Statistics count-up animation
// ============================================================


// ---------- 1. HAMBURGER MENU ----------
// Clicking the hamburger adds or removes the "open" class
// on the navigation bar. CSS uses that class to show the menu.
const hamburger = document.getElementById("hamburger");
const navBar = document.getElementById("nav-bar");

hamburger.addEventListener("click", function () {
  navBar.classList.toggle("open");
});


// ---------- 2. CLOSE MENU AFTER CLICKING A LINK ----------
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navBar.classList.remove("open");
  });
});


// ---------- 3. FAQ ACCORDION ----------
// Only one answer is open at a time. When a question is clicked,
// we close every other item first, then open the clicked one.
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {
  const question = item.querySelector(".faq-question");
  const icon = item.querySelector(".faq-icon");

  question.addEventListener("click", function () {
    const isOpen = item.classList.contains("open");

    // Close all items and reset their icons to +
    faqItems.forEach(function (other) {
      other.classList.remove("open");
      other.querySelector(".faq-icon").textContent = "+";
    });

    // If this item was closed, open it and change + to -
    if (!isOpen) {
      item.classList.add("open");
      icon.textContent = "−";
    }
  });
});


// ---------- 4. STATISTICS COUNT-UP ----------
// Numbers start at 0 and count up to their target when the
// statistics section scrolls into view.
const statNumbers = document.querySelectorAll(".stat-number");
const statsSection = document.querySelector(".stats-wrapper");
let statsAlreadyCounted = false;

function countUp(element) {
  const target = Number(element.dataset.target);
  let current = 0;
  const stepTime = 300; // milliseconds between each step

  const timer = setInterval(function () {
    current = current + 1;
    element.textContent = current;

    if (current >= target) {
      clearInterval(timer);
    }
  }, stepTime);
}

// IntersectionObserver is a built-in browser tool that tells us
// when an element becomes visible on the screen.
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting && !statsAlreadyCounted) {
      statNumbers.forEach(countUp);
      statsAlreadyCounted = true;
    }
  });
}, { threshold: 0.4 });

observer.observe(statsSection);
