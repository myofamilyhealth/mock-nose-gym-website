/* Nose Gym — shared site behavior: mobile nav, cart drawer, reveal
   animations, product option pricing, and mock form handling. */

(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  const nav = document.querySelector(".main-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navClose = document.querySelector(".nav-close");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => nav.classList.add("open"));
    navClose && navClose.addEventListener("click", () => nav.classList.remove("open"));
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("open"))
    );
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Toast ---------- */
  let toastEl = null;
  let toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ---------- Cart (localStorage-backed mock) ---------- */
  const CART_KEY = "nosegym-cart";

  function readCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }
  function writeCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCart();
  }

  const drawer = document.querySelector(".cart-drawer");
  const overlay = document.querySelector(".cart-overlay");
  const cartCount = document.querySelector(".cart-count");
  const cartItemsEl = document.querySelector(".cart-items");
  const cartTotalEl = document.querySelector("[data-cart-total]");

  function openCart() {
    drawer && drawer.classList.add("open");
    overlay && overlay.classList.add("open");
  }
  function closeCart() {
    drawer && drawer.classList.remove("open");
    overlay && overlay.classList.remove("open");
  }

  document.querySelectorAll("[data-open-cart]").forEach((btn) =>
    btn.addEventListener("click", openCart)
  );
  document.querySelectorAll("[data-close-cart]").forEach((btn) =>
    btn.addEventListener("click", closeCart)
  );
  overlay && overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });

  function renderCart() {
    const items = readCart();
    const totalQty = items.reduce((n, it) => n + it.qty, 0);

    if (cartCount) {
      cartCount.textContent = totalQty;
      cartCount.hidden = totalQty === 0;
    }
    if (!cartItemsEl) return;

    if (!items.length) {
      cartItemsEl.innerHTML =
        '<p class="cart-empty">Your cart is empty.<br>Your best sleep is one tap away.</p>';
    } else {
      cartItemsEl.innerHTML = items
        .map(
          (it, i) => `
        <div class="cart-item">
          <b>${it.name}</b>
          <span class="price">$${(it.price * it.qty).toFixed(2)}</span>
          <span class="meta">${it.meta || ""}</span>
          <button class="remove" data-remove="${i}">Remove</button>
          <span class="qty-controls">
            <button data-qty="${i}:-1" aria-label="Decrease quantity">−</button>
            <span>${it.qty}</span>
            <button data-qty="${i}:1" aria-label="Increase quantity">+</button>
          </span>
        </div>`
        )
        .join("");
    }

    const total = items.reduce((n, it) => n + it.price * it.qty, 0);
    if (cartTotalEl) cartTotalEl.textContent = "$" + total.toFixed(2);

    cartItemsEl.querySelectorAll("[data-remove]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const next = readCart();
        next.splice(Number(btn.dataset.remove), 1);
        writeCart(next);
      })
    );
    cartItemsEl.querySelectorAll("[data-qty]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const [idx, delta] = btn.dataset.qty.split(":").map(Number);
        const next = readCart();
        next[idx].qty = Math.max(1, next[idx].qty + delta);
        writeCart(next);
      })
    );
  }

  function addToCart(name, price, meta) {
    const items = readCart();
    const existing = items.find((it) => it.name === name);
    if (existing) existing.qty += 1;
    else items.push({ name, price: Number(price), meta: meta || "", qty: 1 });
    writeCart(items);
    toast(name + " added to cart ✓");
    openCart();
  }

  document.querySelectorAll("[data-add-to-cart]").forEach((btn) =>
    btn.addEventListener("click", () => {
      addToCart(btn.dataset.name, btn.dataset.price, btn.dataset.meta);
    })
  );

  /* Product page: add currently-selected purchase option */
  const buyForm = document.querySelector("[data-buy-form]");
  if (buyForm) {
    buyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const chosen = buyForm.querySelector("input[name='purchase-option']:checked");
      if (!chosen) return;
      addToCart(chosen.dataset.name, chosen.dataset.price, chosen.dataset.meta);
    });
  }

  const checkoutBtn = document.querySelector("[data-checkout]");
  checkoutBtn &&
    checkoutBtn.addEventListener("click", () => {
      if (!readCart().length) {
        toast("Your cart is empty");
        return;
      }
      toast("This is a demo store — checkout is disabled. Sleep tight!");
    });

  renderCart();

  /* ---------- Mock forms (contact / account) ---------- */
  document.querySelectorAll("[data-mock-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const successMsg = form.dataset.success || "Thanks! We'll be in touch shortly.";
      form.innerHTML = `
        <div class="form-success">
          <h3>All set ✓</h3>
          <p>${successMsg}</p>
        </div>`;
    });
  });

  /* ---------- Account tabs (sign in / register) ---------- */
  const tabs = document.querySelectorAll(".account-tabs button");
  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.tabPanel !== tab.dataset.tab;
      });
    })
  );
})();
