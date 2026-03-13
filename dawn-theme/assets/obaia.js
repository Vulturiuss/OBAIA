const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

const productHero = document.querySelector(".product-hero");
const stickyCart = document.getElementById("stickyCart");
const stickySelectedColor = document.getElementById("stickySelectedColor");
const stickyAddToCartButton = document.getElementById("stickyAddToCartButton");
const addToCartButton = document.getElementById("addToCartButton");
const cartCountBadges = document.querySelectorAll(".cart-count");
const productPriceLabels = document.querySelectorAll("[data-product-price]");
const CART_COUNT_KEY = "obaia_cart_count";

const syncHeader = () => {
  if (!header) return;
  header.classList.toggle("compact", window.scrollY > 30);
};

const updateMedia = (button) => {
  const targetId = button.dataset.target;
  const imageSrc = button.dataset.image;
  if (!targetId || !imageSrc) return;

  const targetImage = document.getElementById(targetId);
  if (!targetImage) return;

  targetImage.src = imageSrc;
  targetImage.alt = button.textContent.trim()
    ? `OBAIA PARIS - ${button.textContent.trim()}`
    : targetImage.alt;
};

const readCartCount = () => {
  try {
    const value = Number.parseInt(window.localStorage.getItem(CART_COUNT_KEY) || "0", 10);
    return Number.isFinite(value) && value >= 0 ? value : 0;
  } catch {
    return 0;
  }
};

const writeCartCount = (count) => {
  try {
    window.localStorage.setItem(CART_COUNT_KEY, String(count));
  } catch {
    // no-op when storage is unavailable
  }
};

const renderCartCount = (count) => {
  cartCountBadges.forEach((badge) => {
    badge.textContent = String(count);
  });
};

const incrementCartCount = () => {
  const next = readCartCount() + 1;
  writeCartCount(next);
  renderCartCount(next);
};

const syncSelectedColor = () => {
  if (!stickySelectedColor) return;
  const activeVariant = document.querySelector(".product-details .variant-options .variant-pill.active");
  if (activeVariant) {
    stickySelectedColor.textContent = activeVariant.textContent.trim();
  }
};

const syncVariantState = (button) => {
  const variantInputId = button.dataset.variantInput;
  const variantId = button.dataset.variantId;
  const variantPrice = button.dataset.variantPrice;

  if (variantInputId && variantId) {
    const variantInput = document.getElementById(variantInputId);
    if (variantInput) {
      variantInput.value = variantId;
    }
  }

  if (variantPrice) {
    productPriceLabels.forEach((label) => {
      label.textContent = variantPrice;
    });
  }
};

const syncStickyCartVisibility = () => {
  if (!stickyCart || !productHero) return;
  const hasPassedProductSection = productHero.getBoundingClientRect().bottom <= 0;
  stickyCart.classList.toggle("visible", hasPassedProductSection);
  stickyCart.setAttribute("aria-hidden", hasPassedProductSection ? "false" : "true");
};

const setCartButtonState = (isAdded) => {
  [addToCartButton, stickyAddToCartButton].forEach((button) => {
    if (!button) return;
    button.classList.toggle("added", isAdded);
    button.textContent = isAdded ? "Ajoute au panier" : "Ajouter au panier";
  });
};

const handleAddToCart = () => {
  incrementCartCount();
  setCartButtonState(true);
  window.setTimeout(() => setCartButtonState(false), 1700);
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

document.querySelectorAll(".variant-pill").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.closest(".variant-options");
    if (group) {
      group.querySelectorAll(".variant-pill").forEach((item) => item.classList.remove("active"));
    }
    button.classList.add("active");
    updateMedia(button);
    syncVariantState(button);
    syncSelectedColor();
  });
});

document.querySelectorAll(".thumb-button").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.closest(".thumbs");
    if (group) {
      group.querySelectorAll(".thumb-button").forEach((item) => item.classList.remove("active"));
    }
    button.classList.add("active");
    updateMedia(button);
  });
});

if (addToCartButton) {
  addToCartButton.addEventListener("click", handleAddToCart);
}

if (stickyAddToCartButton) {
  stickyAddToCartButton.addEventListener("click", handleAddToCart);
}

syncSelectedColor();
renderCartCount(readCartCount());
syncStickyCartVisibility();
window.addEventListener("scroll", syncStickyCartVisibility, { passive: true });
window.addEventListener("resize", syncStickyCartVisibility);

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("in-view"));
}
