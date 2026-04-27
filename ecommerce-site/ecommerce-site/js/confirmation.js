// ============================================================
// Order confirmation page — read query params and render
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
  var p = new URLSearchParams(location.search);
  var orderId = p.get("orderId");
  var txnId   = p.get("txnId");
  var amount  = p.get("amount");
  var email   = p.get("email");

  if (!orderId) { location.href = "index.html"; return; }

  document.getElementById("conf-email").textContent = email || "your email";
  document.getElementById("conf-order").textContent = orderId;
  if (txnId) {
    document.getElementById("conf-txn").textContent = txnId;
    document.getElementById("conf-txn-row").style.display = "flex";
  }
  document.getElementById("conf-amount").textContent =
    amount ? window.formatINR(parseFloat(amount)) : "—";
});
