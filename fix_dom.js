setInterval(function() {
  var p = document.getElementById("my-only-profile");
  if (p) {
    p.style.setProperty("min-height", "280px", "important");
    p.style.setProperty("padding", "55px 22px", "important");
  }
  var u = document.getElementById("topUserName");
  var i = document.getElementById("topUserUid");
  if (u && u.parentElement) { u.parentElement.style.setProperty("margin", "0", "important"); u.parentElement.style.setProperty("line-height", "1.1", "important"); }
  if (i && i.parentElement) { i.parentElement.style.setProperty("margin-top", "2px", "important"); i.parentElement.style.setProperty("line-height", "1.1", "important"); }
  var h = document.body.classList.contains("home-active");
  document.querySelectorAll("div").forEach(function(d) {
    if (d.innerText && d.innerText.includes("Account Bal") && d.innerText.includes("USDT Wallet") && d.offsetHeight > 40 && d.offsetHeight < 220) {
      d.style.setProperty("display", h ? "grid" : "none", "important");
      if (d.parentElement && d.parentElement.offsetHeight < 240) d.parentElement.style.setProperty("display", h ? "block" : "none", "important");
    }
  });
}, 400);
