// ============================================================
// Shared helpers: cart store (localStorage), header, formatting
// ============================================================
(function () {
  var STORAGE = "lumen.cart.v1";

  window.Cart = {
    items: function () {
      try { return JSON.parse(localStorage.getItem(STORAGE)) || []; }
      catch (e) { return []; }
    },
    save: function (items) {
      localStorage.setItem(STORAGE, JSON.stringify(items));
      renderHeaderBadge();
    },
    add: function (productId, qty) {
      qty = qty || 1;
      var items = this.items();
      var found = items.find(function (i) { return i.id === productId; });
      if (found) found.qty += qty;
      else items.push({ id: productId, qty: qty });
      this.save(items);
    },
    setQty: function (productId, qty) {
      var items = this.items()
        .map(function (i) { return i.id === productId ? { id: i.id, qty: Math.max(1, qty) } : i; })
        .filter(function (i) { return i.qty > 0; });
      this.save(items);
    },
    remove: function (productId) {
      this.save(this.items().filter(function (i) { return i.id !== productId; }));
    },
    clear: function () { this.save([]); },
    count: function () {
      return this.items().reduce(function (s, i) { return s + i.qty; }, 0);
    },
    detailed: function () {
      return this.items()
        .map(function (i) {
          var p = window.getProduct(i.id);
          return p ? { product: p, qty: i.qty } : null;
        })
        .filter(Boolean);
    },
    subtotal: function () {
      return this.detailed().reduce(function (s, x) { return s + x.qty * x.product.price; }, 0);
    }
  };

  window.formatINR = function (n) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency", currency: "INR", maximumFractionDigits: 0
    }).format(n);
  };

  // ── Header rendering ──
  function renderHeader() {
    var el = document.getElementById("site-header");
    if (!el) return;
    var path = location.pathname.split("/").pop() || "index.html";
    var navItem = function (href, label) {
      var active = path === href ? " active" : "";
      return '<a class="' + active + '" href="' + href + '">' + label + '</a>';
    };
    el.innerHTML =
      '<div class="container">' +
        '<a class="brand" href="index.html">' +
          '<div class="brand-logo"></div>' +
          '<span class="brand-name">Lumen</span>' +
        '</a>' +
        '<nav class="nav">' +
          navItem("index.html", "Shop") +
          navItem("cart.html", "Cart") +
        '</nav>' +
        '<a class="cart-btn" href="cart.html" aria-label="Cart">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>' +
          '<span id="cart-badge" class="cart-badge hidden">0</span>' +
        '</a>' +
      '</div>';
    renderHeaderBadge();
  }
  function renderHeaderBadge() {
    var b = document.getElementById("cart-badge");
    if (!b) return;
    var c = window.Cart.count();
    if (c > 0) { b.textContent = c; b.classList.remove("hidden"); }
    else { b.classList.add("hidden"); }
  }

  // ── Toasts ──
  function ensureToastWrap() {
    var w = document.getElementById("toast-wrap");
    if (!w) {
      w = document.createElement("div");
      w.id = "toast-wrap"; w.className = "toast-wrap";
      document.body.appendChild(w);
    }
    return w;
  }
  window.toast = function (title, opts) {
    opts = opts || {};
    var w = ensureToastWrap();
    var el = document.createElement("div");
    el.className = "toast " + (opts.type || "");
    el.innerHTML =
      '<div class="t-title">' + title + '</div>' +
      (opts.desc ? '<div class="t-desc">' + opts.desc + '</div>' : "");
    w.appendChild(el);
    setTimeout(function () {
      el.style.transition = "opacity .3s, transform .3s";
      el.style.opacity = "0"; el.style.transform = "translateX(20px)";
      setTimeout(function () { el.remove(); }, 300);
    }, 3000);
  };

  document.addEventListener("DOMContentLoaded", renderHeader);
})();
