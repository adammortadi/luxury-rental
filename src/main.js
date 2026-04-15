import "@google/model-viewer";
import "./styles.css";
import heroVideo from "../hero-video.mp4";
import successVideoFile from "../heartvideo.mp4";

const fleet = [
  {
    name: "Porsche 911",
    price: 350,
    tagline: "Track-bred drama with an everyday badge.",
    cardImage: "/cars/porshe911/Porsche 911 GT3 RS for sale _ JamesEdition.jpg",
    photos: [
      "/cars/porshe911/Porsche 911 GT3 RS for sale _ JamesEdition.jpg",
      "/cars/porshe911/download.jpg",
      "/cars/porshe911/download (1).jpg",
    ],
    model: "/cars/porshe911/2023_porsche_911_gt3_rs_2.7_carrera_tribute_992.glb",
  },
  {
    name: "Audi RS7",
    price: 280,
    tagline: "Stealth luxury with a twin-turbo edge.",
    cardImage: "/cars/rs7/audi-rs7-main.jpg",
    photos: [
      "/cars/rs7/audi-rs7-main.jpg",
      "/cars/rs7/download (2).jpg",
      "/cars/rs7/download (3).jpg",
    ],
    model: "/cars/rs7/2020_audi_rs7_sportback.glb",
  },
  {
    name: "Mercedes G-Class",
    price: 450,
    tagline: "Boxy icon, blacked-out presence, full VIP feel.",
    cardImage: "/cars/gclass/Mercedes G63 G-Wagon.jpg",
    photos: [
      "/cars/gclass/Mercedes G63 G-Wagon.jpg",
      "/cars/gclass/Mercedes-Benz G-Class.jpg",
      "/cars/gclass/Car Rear Roof Top Lip Tail Wing Refits Spilers For Mercedes Benz G Class W464 G350 G500 G550 G53 G63.jpg",
    ],
    model: "/cars/gclass/2020_mercedes-benz_g-class_amg_g63.glb",
  },
];

const fleetGrid = document.getElementById("fleetGrid");
const modal = document.getElementById("vehicleModal");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const heroVideoElement = document.getElementById("heroVideo");
const modalImage = document.getElementById("modalImage");
const modelViewer = document.getElementById("modelViewer");
const modelLoading = document.getElementById("modelLoading");
const modelProgress = document.getElementById("modelProgress");
const mediaToggle = document.getElementById("mediaToggle");
const viewerStage = document.querySelector(".viewer-stage");
const slideDots = document.getElementById("slideDots");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");
const closeModal = document.getElementById("closeModal");
const navLinks = document.querySelectorAll(".site-nav a");

const bookNowBtn = document.getElementById("bookNowBtn");
const bookingModal = document.getElementById("bookingModal");
const closeBooking = document.getElementById("closeBooking");
const bookingCarName = document.getElementById("bookingCarName");
const bookingForm = document.getElementById("bookingForm");
const generalInquiryForm = document.getElementById("generalInquiryForm");

const successOverlay = document.getElementById("successOverlay");
const successVideo = document.getElementById("successVideo");
const closeSuccessBtn = document.getElementById("closeSuccessBtn");

successVideo.src = successVideoFile;

heroVideoElement.src = heroVideo;
heroVideoElement.play().catch(() => {});

const state = {
  activeVehicle: null,
  activeSlide: 0,
  activeMode: "photos",
};

function renderFleet() {
  fleetGrid.innerHTML = fleet
    .map(
      (vehicle, index) => `
        <article class="car-card">
          <div class="card-media">
            <img src="${vehicle.cardImage}" alt="${vehicle.name}" />
            <div class="card-actions">
              <button class="chip" type="button" data-index="${index}" data-mode="photos">Photos</button>
              <button class="chip" type="button" data-index="${index}" data-mode="model">3D Model</button>
            </div>
          </div>
          <div class="card-copy">
            <h2>${vehicle.name}</h2>
            <p>${vehicle.tagline}</p>
            <div class="card-bottom-row">
              <div class="price-row">
                <span class="price">$${vehicle.price}</span>
                <span class="per-day">/ day</span>
              </div>
              <button class="card-book-btn" type="button" data-book-index="${index}">Book Now</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function openModal(index, mode = "photos") {
  state.activeVehicle = fleet[index];
  state.activeSlide = 0;
  state.activeMode = mode;

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  initializeModalDialog();
  updateModalView();
}

function closeViewer() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  closeBookingModal();
}

function openBookingModal(index) {
  if (index !== undefined && index !== null) {
    state.activeVehicle = fleet[index];
  }
  const vehicle = state.activeVehicle;
  if (!vehicle) return;
  
  bookingCarName.textContent = vehicle.name;
  bookingModal.classList.remove("hidden");
  bookingModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeBookingModal() {
  bookingModal.classList.add("hidden");
  bookingModal.setAttribute("aria-hidden", "true");
  // Only remove modal-open if the main vehicle modal is also closed
  if (modal.classList.contains("hidden")) {
    document.body.classList.remove("modal-open");
  }
}

function initializeModalDialog() {
  const vehicle = state.activeVehicle;
  if (!vehicle) return;

  modalTitle.textContent = vehicle.name;
  modalPrice.textContent = `$${vehicle.price} / day`;

  slideDots.innerHTML = vehicle.photos
    .map(
      (_, index) => `
        <button
          class="dot"
          type="button"
          aria-label="View photo ${index + 1}"
          data-dot-index="${index}"
        ></button>
      `
    )
    .join("");
}

function updateModalView() {
  const vehicle = state.activeVehicle;
  if (!vehicle) return;

  const toggleButtons = mediaToggle.querySelectorAll('.toggle-button');
  toggleButtons.forEach(btn => {
    const isMatched = btn.dataset.toggleMode === state.activeMode;
    btn.classList.toggle("active", isMatched);
    btn.setAttribute("aria-selected", isMatched);
  });

  if (state.activeMode === "model") {
    viewerStage.classList.add("show-model");
    modelLoading.classList.remove("hidden");
    modelProgress.textContent = "Loading...";
    modelViewer.src = vehicle.model;
    modelViewer.alt = `${vehicle.name} 3D model`;
    modalImage.alt = "";
    slideDots.style.display = "none";
    prevSlide.classList.add("hidden");
    nextSlide.classList.add("hidden");
    return;
  }

  viewerStage.classList.remove("show-model");
  modelLoading.classList.add("hidden");
  modalImage.src = vehicle.photos[state.activeSlide];
  modalImage.alt = `${vehicle.name} image ${state.activeSlide + 1}`;

  slideDots.style.display = "flex";
  prevSlide.classList.remove("hidden");
  nextSlide.classList.remove("hidden");

  Array.from(slideDots.children).forEach((dot, index) => {
    dot.classList.toggle("active", index === state.activeSlide);
  });
}

function moveSlide(direction) {
  const total = state.activeVehicle.photos.length;
  state.activeSlide = (state.activeSlide + direction + total) % total;
  updateModalView();
}

fleetGrid.addEventListener("click", (event) => {
  const bookTrigger = event.target.closest("[data-book-index]");
  if (bookTrigger) {
    openBookingModal(Number(bookTrigger.dataset.bookIndex));
    return;
  }

  const trigger = event.target.closest("[data-index]");
  if (!trigger) {
    return;
  }

  openModal(Number(trigger.dataset.index), trigger.dataset.mode);
});

mediaToggle.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-toggle-mode]");
  if (!trigger) {
    return;
  }

  state.activeMode = trigger.dataset.toggleMode;
  updateModalView();
});

slideDots.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-dot-index]");
  if (!trigger) {
    return;
  }

  state.activeSlide = Number(trigger.dataset.dotIndex);
  updateModalView();
});

prevSlide.addEventListener("click", () => moveSlide(-1));
nextSlide.addEventListener("click", () => moveSlide(1));
closeModal.addEventListener("click", closeViewer);

modelViewer.addEventListener("progress", (event) => {
  const detail = event.detail;
  if (!detail || typeof detail.totalProgress !== "number") {
    return;
  }

  const progress = Math.round(detail.totalProgress * 100);
  modelProgress.textContent = `Loading: ${progress}%`;
});

modelViewer.addEventListener("load", () => {
  modelLoading.classList.add("hidden");
});

modelViewer.addEventListener("error", () => {
  modelProgress.textContent = "Model failed to load";
});

modal.addEventListener("click", (event) => {
  if (event.target.hasAttribute("data-close-modal")) {
    closeViewer();
  }
});

bookNowBtn.addEventListener("click", () => openBookingModal());
closeBooking.addEventListener("click", closeBookingModal);

bookingModal.addEventListener("click", (event) => {
  if (event.target.hasAttribute("data-close-booking")) {
    closeBookingModal();
  }
});

function showSuccess() {
  successOverlay.classList.remove("hidden");
  successVideo.play().catch(() => {});
}

closeSuccessBtn.addEventListener("click", () => {
  successOverlay.classList.add("hidden");
  successVideo.pause();
  successVideo.currentTime = 0;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showSuccess();
  closeBookingModal();
  closeViewer();
  bookingForm.reset();
});

generalInquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showSuccess();
  generalInquiryForm.reset();
});

window.addEventListener("keydown", (event) => {
  if (modal.classList.contains("hidden")) {
    return;
  }

  if (event.key === "Escape") {
    closeViewer();
  }

  if (state.activeMode === "photos" && event.key === "ArrowLeft") {
    moveSlide(-1);
  }

  if (state.activeMode === "photos" && event.key === "ArrowRight") {
    moveSlide(1);
  }
});

window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY + 140;

  navLinks.forEach((link) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) {
      return;
    }

    const isActive =
      scrollPosition >= target.offsetTop &&
      scrollPosition < target.offsetTop + target.offsetHeight;

    link.classList.toggle("active", isActive);
  });
});

renderFleet();
