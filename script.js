// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Footer year
document.querySelector("#year").textContent = new Date().getFullYear();

// Hero animation
if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

  heroTimeline
    .fromTo(".hero-item",
      { y: 35, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.2 }
    )
    .fromTo(".hero-button",
      { y: 25, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.9 },
      "-=0.25"
    );

  // Reveal sections as they enter the viewport
  gsap.utils.toArray(".reveal").forEach((element) => {
    gsap.to(element, {
      y: 0,
      autoAlpha: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        once: true
      }
    });
  });
} else {
  document.querySelectorAll(".hero-item, .hero-button, .reveal").forEach((element) => {
    element.style.opacity = "1";
    element.style.visibility = "visible";
    element.style.transform = "none";
  });
}

//gallery lightbox

const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

galleryItems.forEach((image) => {
    image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightbox.classList.add("active");
    });
});

lightboxClose.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        lightbox.classList.remove("active");
    }
});

//booking section
const bookingForm = document.getElementById("bookingForm");
const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");
const bookingMessage = document.getElementById("bookingMessage");

//get todays date

function getTodayDate() {
    const today = new Date();

    return [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");
}

const todayString = getTodayDate();

//prevent selecting past dates
checkIn.min = todayString;
checkOut.min = todayString;

//update checkouts earliest date
checkIn.addEventListener("change", () => {
    checkOut.min = checkIn.value || todayString;

    if (checkOut.value && checkOut.value <= checkIn.value) {
        checkOut.value = "";
    }
});

//handle form submission
bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (checkOut.value <= checkIn.value) {
        bookingMessage.textContent = 
        "Please select a check-out date after your check-in date.";
        return;
    }

    const guestName = document.getElementById("guestName").value;

    bookingMessage.textContent = 
        `Thank you, ${guestName}! Your enquiry has been received.`;

    bookingMessage.style.display = "block";    
    
    bookingForm.reset();

    checkIn.min = todayString;
    checkOut.min = todayString;
});


/* NEWSLETTER FORM */

const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value;

    newsletterMessage.textContent =
        `Thank you! ${email} has been added to our newsletter.`;

    newsletterForm.reset();
});

