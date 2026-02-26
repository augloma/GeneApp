let unlocked = false;

// Stripe paywall link
const stripeLink = "https://buy.stripe.com/test_28E00kbk8fTc3mk792gnK00";

// When user clicks Download
document.getElementById("downloadBtn").onclick = function () {

  if (unlocked) {

    // User already unlocked → download file
    window.location.href = "Template96wP_rtPCR_AUGLOMA2026.xlsx";

  } else {

    // Locked → show paywall options
    document.getElementById("message").innerHTML = `
      🔒 Download locked.<br><br>
      <a href="${stripeLink}" target="_blank">
        👉 Pay $4 to unlock
      </a><br><br>
      Or enter unlock code below.
    `;

  }

};

// Unlock function
function unlock() {

  const code = document.getElementById("codeInput").value.trim();

  if (code === "GENE4") {

    unlocked = true;

    alert("✅ Download unlocked! Click Download again.");

  } else {

    alert("❌ Invalid code");

  }

}
