const ownerName    = "Onyx Store";
const profileImage = "profile.png";
const danaNumber   = "087711160003";
const ovoNumber    = "087711160003";
const gopayNumber  = "087711160003";
const qrisImage    = "qris.png";

const bgVideoFile = "bg.mp4";
const bgImageFile = "bg.png";

document.addEventListener("DOMContentLoaded", function () {
  applyConfig();
  initBackground();
  staggerCards();
  initCopyButtons();
});

function applyConfig() {
  document.title = "Bayar ke " + ownerName;

  var nameEl = document.getElementById("ownerName");
  if (nameEl) nameEl.textContent = ownerName;

  var profileEl = document.getElementById("profileImg");
  if (profileEl) {
    profileEl.src = profileImage;
    profileEl.addEventListener("error", function () {
      profileEl.src = buildAvatarSvg(ownerName);
    });
  }

  document.getElementById("danaNum").textContent  = danaNumber;
  document.getElementById("ovoNum").textContent   = ovoNumber;
  document.getElementById("gopayNum").textContent = gopayNumber;

  var qrisEl = document.getElementById("qrisImg");
  if (qrisEl) {
    qrisEl.src = qrisImage;
    qrisEl.addEventListener("error", function () {
      qrisEl.src = buildQrisPlaceholder();
    });
  }
}

function initBackground() {
  var wrap  = document.getElementById("bgWrap");
  var video = document.getElementById("bgVideo");
  var src   = document.getElementById("bgVideoSrc");

  if (!wrap || !video) return;
  if (src) src.src = bgVideoFile;
  video.load();

  video.addEventListener("canplay", function onCanPlay() {
    video.classList.add("visible");
    video.removeEventListener("canplay", onCanPlay);
  });

  var timer = setTimeout(function () {
    if (video.readyState < 3) activateFallback(wrap, video);
  }, 5000);

  video.addEventListener("playing", function () { clearTimeout(timer); });
  video.addEventListener("error",   function () { activateFallback(wrap, video); });
}

function activateFallback(wrap, video) {
  video.style.display = "none";
  wrap.classList.add("fallback");
  wrap.style.backgroundImage = "url('" + bgImageFile + "')";
}

function staggerCards() {
  var cards = document.querySelectorAll(".method-card");
  cards.forEach(function (card, i) {
    setTimeout(function () { card.classList.add("visible"); }, 300 + i * 100);
  });
}

function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var el = document.getElementById(btn.getAttribute("data-target"));
      if (el) copyToClipboard(el.textContent.trim(), btn);
    });
  });
}

function copyToClipboard(text, btn) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(function () {
      showCopied(btn);
    }).catch(function () { legacyCopy(text, btn); });
  } else {
    legacyCopy(text, btn);
  }
}

function legacyCopy(text, btn) {
  var ta = document.createElement("textarea");
  ta.value = text;
  ta.style.cssText = "position:fixed;top:-999px;left:-999px;opacity:0";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try { document.execCommand("copy"); } catch (e) { }
  document.body.removeChild(ta);
  showCopied(btn);
}

function showCopied(btn) {
  var svgHTML = btn.querySelector("svg").outerHTML;
  btn.classList.add("copied");
  btn.querySelector("span").textContent = "Tersalin!";
  showToast();
  setTimeout(function () {
    btn.classList.remove("copied");
    btn.innerHTML = svgHTML + "<span>Salin</span>";
  }, 2000);
}

function showToast() {
  var toast = document.getElementById("toast");
  if (!toast) return;
  toast.classList.add("show");
  setTimeout(function () { toast.classList.remove("show"); }, 2200);
}

function buildAvatarSvg(name) {
  var initials = name.split(" ").map(function (w) { return w[0] || ""; }).join("").slice(0, 2).toUpperCase();
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="92" height="92"><circle cx="46" cy="46" r="46" fill="#1a1508"/>'
    + '<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" font-family="Georgia,serif" font-size="32" font-weight="bold" fill="#c9a84c">'
    + initials + '</text></svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function buildQrisPlaceholder() {
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220">'
    + '<rect width="220" height="220" fill="#fff"/>'
    + '<rect x="20" y="20" width="70" height="70" rx="6" fill="none" stroke="#333" stroke-width="5"/>'
    + '<rect x="32" y="32" width="46" height="46" fill="#333" rx="3"/>'
    + '<rect x="130" y="20" width="70" height="70" rx="6" fill="none" stroke="#333" stroke-width="5"/>'
    + '<rect x="142" y="32" width="46" height="46" fill="#333" rx="3"/>'
    + '<rect x="20" y="130" width="70" height="70" rx="6" fill="none" stroke="#333" stroke-width="5"/>'
    + '<rect x="32" y="142" width="46" height="46" fill="#333" rx="3"/>'
    + '<text x="110" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#999">Ganti dengan qris.png</text>'
    + '</svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
