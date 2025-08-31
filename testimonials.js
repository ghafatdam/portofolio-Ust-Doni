// Testimonial Data
const testimonials = [
  {
    name: "Umar Abdillah",
    role: "Murid Tahfidz",
    image: "assets/image/img2.png", // Using existing image as placeholder
    text: "Ust. Doni sangat sabar dalam mengajar. Metode menghafalnya mudah dipahami dan menyenangkan. Alhamdulillah hafalan saya semakin lancar!",
    rating: 5,
  },
  {
    name: "Nawira Ulfah",
    role: "Ibu Rumah Tangga",
    image: "assets/image/img3.png", // Using existing image as placeholder
    text: "Sebagai ibu rumah tangga, waktu belajar terbatas. Ust. Doni sangat fleksibel dan pengajarannya sangat membangun. Recommended banget!",
    rating: 5,
  },
  {
    name: "Uwais Al Qarni",
    role: "Murid Tahfidz",
    image: "assets/image/img4.png", // Using existing image as placeholder
    text: "Walau sibuk kerja, Ust. Doni bisa menyesuaikan jadwal. Pembelajaran tajwidnya detail dan mudah dimengerti untuk pemula.",
    rating: 4,
  },
  {
    name: "Fayyaz Shaleh",
    role: "Mahasiswa",
    image: "assets/image/img5.png", // Using existing image as placeholder
    text: "Sebagai mahasiswa yang ingin memperbaiki bacaan Quran, Ust. Doni sangat membantu. Cara mengajarnya sistematis dan menyenangkan!",
    rating: 5,
  },
];

// Testimonial Carousel Functionality
let currentTestimonial = 0;

function showTestimonial(index) {
  const testimonial = testimonials[index];
  const testimonialHTML = `
        <div class="testimonial-box">
            <div class="testimonial-content">
                <div class="testimonial-image">
                    <img src="${testimonial.image}" alt="${
    testimonial.name
  }" onerror="this.src='assets/image/img6.png'">
                </div>
                <div class="testimonial-text">
                    <p>"${testimonial.text}"</p>
                </div>
                <div class="testimonial-author">
                    <div class="author-info">
                        <h4>${testimonial.name}</h4>
                        <span>${testimonial.role}</span>
                    </div>
                    <div class="testimonial-rating">
                        ${"★".repeat(testimonial.rating)}${"☆".repeat(
    5 - testimonial.rating
  )}
                    </div>
                </div>
            </div>
        </div>
    `;

  document.getElementById("testimonial-content").innerHTML = testimonialHTML;

  // Update indicators
  updateIndicators(index);
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}

function prevTestimonial() {
  currentTestimonial =
    (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  showTestimonial(currentTestimonial);
}

// Auto-rotate testimonials
let testimonialInterval;

function startTestimonialRotation() {
  testimonialInterval = setInterval(nextTestimonial, 5000);
}

function stopTestimonialRotation() {
  clearInterval(testimonialInterval);
}

function updateIndicators(currentIndex) {
  const indicators = document.querySelectorAll(".testimonial-indicator");
  indicators.forEach((indicator, index) => {
    if (index === currentIndex) {
      indicator.classList.add("active");
    } else {
      indicator.classList.remove("active");
    }
  });
}

function goToTestimonial(index) {
  currentTestimonial = index;
  showTestimonial(currentTestimonial);
}

// Create testimonial indicators
function createIndicators() {
  const indicatorsContainer = document.querySelector(".testimonial-indicators");
  if (indicatorsContainer) {
    indicatorsContainer.innerHTML = "";
    testimonials.forEach((_, index) => {
      const indicator = document.createElement("div");
      indicator.className = "testimonial-indicator";
      indicator.addEventListener("click", () => goToTestimonial(index));
      indicatorsContainer.appendChild(indicator);
    });
  }
}

// Initialize testimonials
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("testimonial-content")) {
    createIndicators();
    showTestimonial(0);
    startTestimonialRotation();

    // Pause rotation when user interacts
    const testimonialSection = document.querySelector(".testimonials");
    if (testimonialSection) {
      testimonialSection.addEventListener(
        "mouseenter",
        stopTestimonialRotation
      );
      testimonialSection.addEventListener(
        "mouseleave",
        startTestimonialRotation
      );
    }
  }
});

// Navigation controls
window.nextTestimonial = nextTestimonial;
window.prevTestimonial = prevTestimonial;
window.goToTestimonial = goToTestimonial;
