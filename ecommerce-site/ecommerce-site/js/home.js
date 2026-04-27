// ============================================================
// Home page — render product grid
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
  var grid = document.getElementById("products-grid");
  if (!grid) return;

  grid.innerHTML = window.PRODUCTS.map(function (p) {
    return (
      '<a class="product-card" href="product.html?id=' + p.id + '">' +
        '<div class="img-wrap">' +
          '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy" />' +
          '<span class="tag">' + p.category + '</span>' +
        '</div>' +
        '<div class="product-body">' +
          '<div class="row">' +
            '<h3 class="product-name">' + p.name + '</h3>' +
            '<span class="rating"><span class="star">★</span>' + p.rating + '</span>' +
          '</div>' +
          '<div class="price">' + window.formatINR(p.price) + '</div>' +
        '</div>' +
      '</a>'
    );
  }).join("");

  var count = document.getElementById("product-count");
  if (count) count.textContent = window.PRODUCTS.length;
});
