/* ==================== 
  toggle icon navbar 
====================== */
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

/* =========================== 
    Scroll Section Active Link 
============================= */
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document
          .querySelector("header nav a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });

  /* ========================
      Sticky Navbar 
=========================== */
  let header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 100);

  /* ===================== 
    Menu Icon Navbar 
====================== */
  menuIcon.classList.remove("bx-x");
  navbar.classList.remove("active");
};

/* ===================== 
    Scroll Reveal 
====================== */
ScrollReveal({
  reset: true,
  distance: "80px",
  duration: 2000,
  delay: 200,
});

ScrollReveal().reveal(".home-content, .heading", { origin: "top" });
ScrollReveal().reveal(
  ".home-img, .services-container, .portfolio-box, .contact form",
  { origin: "bottom" }
);
ScrollReveal().reveal(".home-content h1, .about-img", { origin: "left" });
ScrollReveal().reveal(".home-content p, .about-content", { origin: "right" });

/* ===================== 
    Typed Js 
====================== */
const typed = new Typed(".multiple-text", {
  strings: ["Guru", "Hafidz", "Kepala Sekolah"],
  typeSpeed: 80,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});

/* =====================
    Contact Form Handling
====================== */
const contactForm = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const loadingSpinner = document.getElementById("loading-spinner");
const formStatus = document.getElementById("form-status");

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (Indonesian format)
const phoneRegex = /^(\+62|62|0)[8-9][0-9]{7,11}$/;

function showFormStatus(message, type = "success") {
  formStatus.textContent = message;
  formStatus.className = `form-status ${type}`;
  formStatus.style.display = "block";

  // Hide status after 5 seconds
  setTimeout(() => {
    formStatus.style.display = "none";
  }, 5000);
}

function setLoadingState(isLoading) {
  if (isLoading) {
    submitBtn.style.display = "none";
    loadingSpinner.style.display = "block";
    // Disable all form inputs
    const inputs = contactForm.querySelectorAll("input, textarea");
    inputs.forEach((input) => (input.disabled = true));
  } else {
    submitBtn.style.display = "block";
    loadingSpinner.style.display = "none";
    // Enable all form inputs
    const inputs = contactForm.querySelectorAll("input, textarea");
    inputs.forEach((input) => (input.disabled = false));
  }
}

function validateForm() {
  const fullName = contactForm.from_name.value.trim();
  const email = contactForm.from_email.value.trim();
  const phone = contactForm.phone.value.trim();
  const subject = contactForm.subject.value.trim();
  const message = contactForm.message.value.trim();

  // Name validation
  if (fullName.length < 2) {
    showFormStatus("Nama harus diisi minimal 2 karakter.", "error");
    return false;
  }

  // Email validation
  if (!emailRegex.test(email)) {
    showFormStatus("Format email tidak valid.", "error");
    return false;
  }

  // Phone validation
  if (!phoneRegex.test(phone)) {
    showFormStatus(
      "Format nomor telepon tidak valid (gunakan format Indonesia).",
      "error"
    );
    return false;
  }

  // Subject validation
  if (subject.length < 5) {
    showFormStatus("Subjek harus diisi minimal 5 karakter.", "error");
    return false;
  }

  // Message validation
  if (message.length < 10) {
    showFormStatus("Pesan harus diisi minimal 10 karakter.", "error");
    return false;
  }

  return true;
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Validate form
  if (!validateForm()) {
    return;
  }

  // Set loading state
  setLoadingState(true);

  // Prepare template parameters
  const templateParams = {
    from_name: contactForm.from_name.value.trim(),
    from_email: contactForm.from_email.value.trim(),
    phone: contactForm.phone.value.trim(),
    subject: contactForm.subject.value.trim(),
    message: contactForm.message.value.trim(),
    to_email: "doni@example.com", // Ganti dengan email Anda
  };

  // Kirim email via EmailJS
  emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", templateParams).then(
    (response) => {
      console.log("Email sent successfully:", response);
      showFormStatus(
        "Pesan berhasil dikirim! Terima kasih sudah menghubungi saya.",
        "success"
      );
      contactForm.reset();
      setLoadingState(false);
    },
    (error) => {
      console.error("EmailJS error:", error);
      showFormStatus(
        "Gagal mengirim pesan. Silakan coba lagi nanti atau hubungi langsung.",
        "error"
      );
      setLoadingState(false);
    }
  );
});

/* ===================== 
    Blog Read More Modal
====================== */
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const modalClose = document.getElementById("modal-close");

const readMoreButtons = document.querySelectorAll(".read-more-btn");

readMoreButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const post = btn.closest(".blog-post");
    const title = post.querySelector("h3").textContent;
    const fullText = post.getAttribute("data-fulltext");

    modalTitle.textContent = title;
    modalText.textContent = fullText;
    modal.style.display = "block";
  });
});

modalClose.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
