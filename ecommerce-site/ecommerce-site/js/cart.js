// ============================================================
// Cart page — render items, qty controls, totals
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
  var root = document.getElementById("cart-root");
  if (!root) return;
  render();

  function render() {
    var detailed = window.Cart.detailed();
    var subtotal = window.Cart.subtotal();
    var count = window.Cart.count();

    var countEl = document.getElementById("cart-count");
    if (countEl) countEl.textContent = count + " " + (count === 1 ? "item" : "items");

    if (detailed.length === 0) {
      root.innerHTML =
        '<div class="empty">' +
          '<div class="icon-circle">' +
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>' +
          '</div>' +
          '<h2>Your cart is empty</h2>' +
          '<p>Discover something you\'ll love.</p>' +
          '<a class="btn btn-primary btn-lg" href="index.html">Continue shopping</a>' +
        '</div>';
      return;
    }

    root.innerHTML =
      '<div class="cart-layout">' +
        '<div class="cart-items">' +
          detailed.map(function (x) {
            return (
              '<div class="cart-item">' +
                '<a href="product.html?id=' + x.product.id + '"><img src="' + x.product.image + '" alt="' + x.product.name + '"/></a>' +
                '<div class="info">' +
                  '<div class="top-row">' +
                    '<a href="product.html?id=' + x.product.id + '"><h4>' + x.product.name + '</h4></a>' +
                    '<button class="icon-btn" data-remove="' + x.product.id + '" aria-label="Remove">' +
                      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14a2 2 0 01-2 2H9a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>' +
                    '</button>' +
                  '</div>' +
                  '<div class="meta">' + x.product.category + '</div>' +
                  '<div class="bottom-row">' +
                    '<div class="qty">' +
                      '<button data-dec="' + x.product.id + '" aria-label="Decrease">−</button>' +
                      '<span>' + x.qty + '</span>' +
                      '<button data-inc="' + x.product.id + '" aria-label="Increase">+</button>' +
                    '</div>' +
                    '<div class="price">' + window.formatINR(x.qty * x.product.price) + '</div>' +
                  '</div>' +
                '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
        '<aside class="summary">' +
          '<h3>Order summary</h3>' +
          '<div class="line"><span class="label">Subtotal</span><span>' + window.formatINR(subtotal) + '</span></div>' +
          '<div class="line"><span class="label">Shipping</span><span class="free">FREE</span></div>' +
          '<div class="total"><span class="label">Total</span><span class="amount">' + window.formatINR(subtotal) + '</span></div>' +
          '<a href="checkout.html" class="btn btn-primary btn-lg btn-block" style="margin-top:18px">Checkout</a>' +
        '</aside>' +
      '</div>';

    root.querySelectorAll("[data-inc]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.dataset.inc;
        var item = window.Cart.items().find(function (i) { return i.id === id; });
        window.Cart.setQty(id, (item ? item.qty : 0) + 1);
        render();
      });
    });
    root.querySelectorAll("[data-dec]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.dataset.dec;
        var item = window.Cart.items().find(function (i) { return i.id === id; });
        window.Cart.setQty(id, (item ? item.qty : 1) - 1);
        render();
      });
    });
    root.querySelectorAll("[data-remove]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.Cart.remove(b.dataset.remove);
        render();
      });
    });
  }
});
