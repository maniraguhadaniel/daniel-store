const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const liveClock = document.getElementById("liveClock");
const greetingMessage = document.getElementById("greetingMessage");
const currentYear = document.getElementById("currentYear");
const cartCount = document.getElementById("cartCount");
const addCartButtons = document.querySelectorAll(".add-cart");
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card[data-category]");
const contactForm = document.getElementById("contactForm");
const slider = document.getElementById("heroSlider");
const sliderDots = document.getElementById("sliderDots");
const quickViewButtons = document.querySelectorAll(".quick-view");
const productModal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalCopy = document.getElementById("modalCopy");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (themeToggle) {
  const savedTheme = localStorage.getItem("danielstore-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const theme = document.body.classList.contains("dark-mode") ? "dark" : "light";
    localStorage.setItem("danielstore-theme", theme);
  });
}

if (liveClock || greetingMessage) {
  const updateTimeDisplay = () => {
    const now = new Date();
    const hours = now.getHours();
    let greeting = "Welcome to DANIELSTORE";

    if (hours < 12) {
      greeting = "Good morning, welcome to DANIELSTORE";
    } else if (hours < 18) {
      greeting = "Good afternoon, welcome to DANIELSTORE";
    } else {
      greeting = "Good evening, welcome to DANIELSTORE";
    }

    if (greetingMessage) {
      greetingMessage.textContent = greeting;
    }

    if (liveClock) {
      liveClock.textContent = now.toLocaleTimeString();
    }
  };

  updateTimeDisplay();
  setInterval(updateTimeDisplay, 1000);
}

const getCartValue = () => Number(localStorage.getItem("danielstore-cart") || 0);

const setCartValue = (value) => {
  localStorage.setItem("danielstore-cart", String(value));
  if (cartCount) {
    cartCount.textContent = value;
  }
};

setCartValue(getCartValue());

addCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextValue = getCartValue() + 1;
    setCartValue(nextValue);
    button.innerHTML = '<i class="fa-solid fa-check"></i>';

    setTimeout(() => {
      button.innerHTML = '<i class="fa-solid fa-cart-plus"></i>';
    }, 1200);
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    productCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !matches);
    });
  });
});

if (contactForm) {
  const formStatus = document.getElementById("formStatus");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let valid = true;
    const fields = [
      { id: "name", message: "Please enter your full name." },
      { id: "email", message: "Please enter a valid email address." },
      { id: "subject", message: "Please enter a subject." },
      { id: "message", message: "Please enter your message." }
    ];

    fields.forEach(({ id, message }) => {
      const input = document.getElementById(id);
      const formGroup = input.parentElement;
      const errorText = formGroup.querySelector(".error-text");
      const value = input.value.trim();
      let fieldError = "";

      if (!value) {
        fieldError = message;
      } else if (id === "email" && !emailPattern.test(value)) {
        fieldError = "Email format is not correct.";
      }

      formGroup.classList.toggle("error", Boolean(fieldError));
      errorText.textContent = fieldError;

      if (fieldError) {
        valid = false;
      }
    });

    if (!valid) {
      formStatus.textContent = "Please correct the form errors and try again.";
      return;
    }

    formStatus.textContent = "Your message has been submitted successfully.";
    contactForm.reset();
  });
}

if (slider) {
  const slides = slider.querySelectorAll(".slide");
  let index = 0;

  const renderDots = () => {
    if (!sliderDots) {
      return;
    }

    sliderDots.innerHTML = "";

    slides.forEach((_, slideIndex) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `slider-dot${slideIndex === index ? " active" : ""}`;
      dot.setAttribute("aria-label", `Go to slide ${slideIndex + 1}`);
      dot.addEventListener("click", () => showSlide(slideIndex));
      sliderDots.appendChild(dot);
    });
  };

  const showSlide = (nextIndex) => {
    slides[index].classList.remove("active");
    index = nextIndex;
    slides[index].classList.add("active");
    renderDots();
  };

  renderDots();
  setInterval(() => {
    const nextIndex = (index + 1) % slides.length;
    showSlide(nextIndex);
  }, 3500);
}

if (productModal && quickViewButtons.length) {
  const openModal = ({ name, price, copy }) => {
    modalTitle.textContent = name;
    modalPrice.textContent = price;
    modalCopy.textContent = copy;
    productModal.classList.add("open");
    productModal.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    productModal.classList.remove("open");
    productModal.setAttribute("aria-hidden", "true");
  };

  quickViewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openModal({
        name: button.dataset.name,
        price: button.dataset.price,
        copy: button.dataset.copy
      });
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  productModal.addEventListener("click", (event) => {
    if (event.target === productModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && productModal.classList.contains("open")) {
      closeModal();
    }
  });
}
