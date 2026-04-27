// ============================================================
// Product detail page — read ?id= and render
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
  var root = document.getElementById("detail-root");
  if (!root) return;

  var id = new URLSearchParams(location.search).get("id");
  var p = id && window.getProduct(id);
  if (!p) {
    root.innerHTML =
      '<div class="empty"><h2>Product not found</h2>' +
      '<a class="btn btn-primary" href="index.html">Back to shop</a></div>';
    return;
  }
  document.title = p.name + " — Lumen";

  root.innerHTML =
    '<div class="detail">' +
      '<div class="gallery"><img src="' + p.image + '" alt="' + p.name + '" /></div>' +
      '<div>' +
        '<span class="category">' + p.category + '</span>' +
        '<h1>' + p.name + '</h1>' +
        '<div class="rating" style="margin-top:8px"><span class="star">★</span> ' + p.rating + ' · 1,284 reviews</div>' +
        '<p class="desc">' + p.description + '</p>' +
        '<div class="price-lg">' + window.formatINR(p.price) + '</div>' +
        '<div class="actions">' +
          '<button id="add-cart" class="btn btn-primary btn-lg btn-block">Add to Cart</button>' +
          '<button id="buy-now" class="btn btn-outline btn-lg btn-block">Buy Now</button>' +
        '</div>' +
        '<div class="feature-row">' +
          '<div class="item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg> Free delivery in 3–5 days</div>' +
          '<div class="item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> 2-year warranty included</div>' +
        '</div>' +
      '</div>' +
    '</div>';

  document.getElementById("add-cart").addEventListener("click", function () {
    window.Cart.add(p.id);
    window.toast("Added to cart", { type: "success", desc: p.name });
  });
  document.getElementById("buy-now").addEventListener("click", function () {
    window.Cart.add(p.id);
    location.href = "checkout.html";
  });
});
