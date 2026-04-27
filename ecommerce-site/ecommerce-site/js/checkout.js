// =====================================================================
// CHECKOUT PAGE + PAYMENT.NETWORK INTEGRATION
// ---------------------------------------------------------------------
// This file implements Step 3 (form + Pay button + JS wiring) and
// Step 4 (success / failure / redirect-return) from the integration
// guide at:
//   https://ranvijay.capricorn.online/payment.network/how-to-integrate
//
// Step 2 (the <script> tag with crossorigin="anonymous" and the three
// overlay containers) lives in checkout.html.
// =====================================================================

(function () {
  // ── Render order ID + summary on load ──
  var ORDER_ID = "ORD-" + Date.now().toString(36).toUpperCase();
  var CURRENCY = "INR";

  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("order-id").textContent = ORDER_ID;

    var detailed = window.Cart.detailed();
    if (detailed.length === 0) {
      document.getElementById("checkout-root").innerHTML =
        '<div class="empty"><h2>Nothing to checkout</h2>' +
        '<p>Add items to your cart first.</p>' +
        '<a class="btn btn-primary" href="index.html">Browse products</a></div>';
      return;
    }

    var subtotal = window.Cart.subtotal();
    document.getElementById("order-list").innerHTML = detailed.map(function (x) {
      return (
        '<div class="row">' +
          '<img src="' + x.product.image + '" alt="' + x.product.name + '"/>' +
          '<div class="grow">' +
            '<div>' + x.product.name + '</div>' +
            '<div class="qty-text">Qty ' + x.qty + '</div>' +
          '</div>' +
          '<div>' + window.formatINR(x.qty * x.product.price) + '</div>' +
        '</div>'
      );
    }).join("");
    document.getElementById("subtotal").textContent = window.formatINR(subtotal);
    document.getElementById("total").textContent = window.formatINR(subtotal);
    document.getElementById("pay-amount").textContent = window.formatINR(subtotal);

    document.getElementById("payBtn").addEventListener("click", initiatePayment);
    document.getElementById("gatewayClose").addEventListener("click", closeGatewayOverlay);
    document.getElementById("resultClose").addEventListener("click", closeResult);
    document.getElementById("retryBtn").addEventListener("click", closeResult);
  });

  // =====================================================================
  // ── payment.network wiring (mirrors the React reference 1:1) ──
  // =====================================================================
  var pnReady = false;
  var pnBase = "";

  // Wait for the embed bootstrap to call PaymentNetwork.init()
  window.addEventListener("payment-network-ready", function () {
    pnReady = true;
    var b = window.PaymentNetwork && window.PaymentNetwork.base;
    pnBase = (b && b.indexOf("http") === 0) ? b : (window.location.origin + (b || ""));
    console.log("[payment.network] SDK ready. base =", pnBase);
    checkRedirectReturn(); // step 4 — handle PayU/Stripe return
  });

  // SHA-256 helper for the user-key cache lookup
  function sha256Hex(s) {
    if (!window.crypto || !window.crypto.subtle) return Promise.resolve("");
    return window.crypto.subtle
      .digest("SHA-256", new TextEncoder().encode(s))
      .then(function (h) {
        return Array.from(new Uint8Array(h))
          .map(function (b) { return b.toString(16).padStart(2, "0"); })
          .join("");
      });
  }

  function val(id) { return (document.getElementById(id) || {}).value || ""; }

  function validate() {
    var ok = true;
    ["first_name", "last_name", "email"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.classList.remove("input-error");
      if (!el.value.trim()) { el.classList.add("input-error"); ok = false; }
    });
    var email = val("email").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("email").classList.add("input-error");
      ok = false;
    }
    return ok;
  }

  function getAmount() { return window.Cart.subtotal(); }

  // ── STEP A: Open method-selector iframe ──
  function initiatePayment() {
    if (!validate()) {
      window.toast("Please fill in name and email.", { type: "error" });
      return;
    }
    if (!pnReady || !window.PaymentNetwork) {
      window.toast("Payment SDK still loading.", {
        type: "error",
        desc: "Make sure your domain is whitelisted and YOUR_TOKEN in checkout.html is valid."
      });
      return;
    }

    var amount = getAmount();
    var companyId = window.PaymentNetwork.companyId;
    var url = pnBase + "/site/pay" +
      "?companyId=" + encodeURIComponent(companyId) +
      "&amount=" + encodeURIComponent(amount) +
      "&currency=" + encodeURIComponent(CURRENCY) +
      "&orderId=" + encodeURIComponent(ORDER_ID);

    sha256Hex(val("email").trim()).then(function (key) {
      if (key) url += "&userKey=" + encodeURIComponent(key);
      console.log("[payment.network] opening selector:", url);
      document.getElementById("gatewayIframe").src = url;
      document.getElementById("gatewayOverlay").classList.add("show");
      document.body.style.overflow = "hidden";
    });
  }

  function closeGatewayOverlay() {
    document.getElementById("gatewayOverlay").classList.remove("show");
    document.getElementById("gatewayIframe").src = "about:blank";
    document.body.style.overflow = "";
  }
  function closeGatewaySilent() { closeGatewayOverlay(); }

  // ── STEP B: Listen for the iframe's PAYMENT_METHOD_SELECTED message ──
  window.addEventListener("message", function (e) {
    if (!e.data || !e.data.type) return;
    if (e.data.type === "PAYMENT_SELECTOR_CANCEL") return closeGatewayOverlay();
    if (e.data.type !== "PAYMENT_METHOD_SELECTED") return;

    console.log("[payment.network] method selected:", e.data.method);
    closeGatewaySilent();
    showProcessing("Routing to payment gateway…");

    window.PaymentNetwork.open({
      amount: getAmount(),
      currency: CURRENCY,
      paymentMethod: e.data.method,
      customer: {
        first_name: val("first_name").trim(),
        last_name:  val("last_name").trim(),
        email:      val("email").trim(),
        phone:      val("phone").trim()
      },
      returnUrl: window.location.href.split("?")[0],
      onSuccess: function (txn) {
        console.log("[payment.network] ✅ onSuccess", txn);
        hideProcessing();
        showResultIframe(txn.id);
        // Move on to confirmation page after a short delay so the user sees the receipt
        setTimeout(function () {
          var amount = getAmount();
          var email = val("email").trim();
          window.Cart.clear();
          var qs = "?orderId=" + encodeURIComponent(ORDER_ID) +
                   "&txnId="   + encodeURIComponent(txn.id) +
                   "&amount="  + encodeURIComponent(amount) +
                   "&email="   + encodeURIComponent(email);
          location.href = "confirmation.html" + qs;
        }, 2500);
      },
      onFailure: function (err) {
        console.warn("[payment.network] ❌ onFailure", err);
        hideProcessing();
        showResultError(err && err.reason);
      },
      onCancel: function () {
        console.log("[payment.network] ⚠️ onCancel");
        hideProcessing();
      },
      onStatusUpdate: function (s) {
        console.log("[payment.network] status:", s.message);
        setProcessingText(s.message);
      },
      onFailover: function (f) {
        console.log("[payment.network] failover", f);
        setProcessingText("Trying alternative gateway (" + f.attempt + "/" + f.max + ")…");
      }
    });
  });

  function showProcessing(t) {
    setProcessingText(t || "Processing…");
    document.getElementById("processingOverlay").classList.add("show");
  }
  function setProcessingText(t) {
    document.getElementById("processingText").textContent = t || "Processing…";
  }
  function hideProcessing() {
    document.getElementById("processingOverlay").classList.remove("show");
  }

  function showResultIframe(txnId) {
    document.getElementById("resultIframe").src = pnBase + "/demo/receipt/" + txnId;
    document.getElementById("resultIframeBox").style.display = "block";
    document.getElementById("resultCard").style.display = "none";
    document.getElementById("resultOverlay").classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function showResultError(reason) {
    document.getElementById("resultMsg").textContent = reason || "Payment failed.";
    document.getElementById("resultIframeBox").style.display = "none";
    document.getElementById("resultCard").style.display = "block";
    document.getElementById("resultOverlay").classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeResult() {
    document.getElementById("resultOverlay").classList.remove("show");
    document.getElementById("resultIframe").src = "about:blank";
    document.body.style.overflow = "";
  }

  // ── STEP C: PayU / Stripe redirect-return handler ──
  function checkRedirectReturn() {
    var p = new URLSearchParams(window.location.search);
    var txnId = p.get("txnId");
    if (!txnId) return;
    window.history.replaceState({}, "", window.location.pathname);
    showProcessing("Checking payment status…");
    window.PaymentNetwork.pollStatus(
      txnId,
      function (data) {
        console.log("[payment.network] redirect-return success:", data);
        hideProcessing();
        showResultIframe((data && data.id) || txnId);
      },
      function (err) {
        console.warn("[payment.network] redirect-return error:", err);
        hideProcessing();
        showResultError(err || "Status check failed");
      }
    );
  }
})();
