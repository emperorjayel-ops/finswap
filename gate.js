/* FinSwap sign-up gate (2026-12-24).
   Free account required to use the app. Static site: the account is stored
   in this browser's localStorage only. No server, no Web3 connection.
   FinSwap Wallet stays Bitcoin-only. */
(function () {
  "use strict";
  var ACCT_KEY = "finswapGateAccount";
  var SESS_KEY = "finswapGateSession";

  function getAccount() {
    try { return JSON.parse(localStorage.getItem(ACCT_KEY) || "null"); } catch (e) { return null; }
  }
  function getSession() {
    try { return localStorage.getItem(SESS_KEY) || ""; } catch (e) { return ""; }
  }
  function signedIn() {
    var a = getAccount(), s = getSession();
    return !!(a && s && a.email === s);
  }

  var CSS = [
    "#fsGate{position:fixed;inset:0;z-index:99999;overflow:auto;background:var(--bg,#f2f0e9);color:var(--ink,#131711);font-family:inherit;padding:24px 14px 40px;box-sizing:border-box}",
    "#fsGate *{box-sizing:border-box}",
    ".fsGateCard{max-width:430px;margin:4vh auto;background:var(--panel,#fbfaf6);border:1px solid var(--line,#d9d5c6);border-radius:14px;box-shadow:var(--shadow,0 10px 30px rgba(30,30,10,.10));padding:26px 22px}",
    ".fsGateCard h1{font-size:26px;margin:0 0 4px;color:var(--gold,#a07d10);letter-spacing:.5px}",
    ".fsGateCard .fsSub{color:var(--muted,#5c6357);margin:0 0 18px;font-size:15px;line-height:1.45}",
    ".fsTabs{display:flex;gap:8px;margin:0 0 18px}",
    ".fsTabs button{flex:1;padding:11px 10px;min-height:44px;border-radius:9px;border:1px solid var(--line,#d9d5c6);background:var(--panel2,#efede4);color:var(--ink,#131711);font-size:15px;font-weight:700;cursor:pointer}",
    ".fsTabs button.sel{background:var(--green,#177245);border-color:var(--green,#177245);color:#fff}",
    ".fsGateCard label{display:block;font-size:13px;font-weight:700;margin:12px 0 5px}",
    ".fsGateCard input,.fsGateCard select{width:100%;padding:12px;min-height:44px;border:1px solid var(--line,#d9d5c6);border-radius:9px;background:#fff;color:#131711;font-size:16px}",
    ".fsGateCard .fsGo{width:100%;margin-top:18px;padding:13px;min-height:48px;border:0;border-radius:9px;background:var(--green,#177245);color:#fff;font-size:16px;font-weight:800;cursor:pointer}",
    ".fsGateCard .fsErr{display:none;margin-top:12px;color:var(--red,#c0392b);font-size:14px;line-height:1.4}",
    ".fsGateCard .fsNote{margin-top:14px;font-size:13px;color:var(--muted,#5c6357);line-height:1.45}",
    "#fsSignOutChip{position:fixed;right:10px;bottom:10px;z-index:99998;background:var(--green,#177245);color:#fff;border:0;border-radius:9px;padding:10px 14px;min-height:44px;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}"
  ].join("\n");

  function signOut() {
    try { localStorage.removeItem(SESS_KEY); } catch (e) {}
    window.location.reload();
  }

  function addSignOutUI() {
    var menu = document.getElementById("menuDrop");
    if (menu && !document.getElementById("fsSignOutItem")) {
      var b = document.createElement("button");
      b.type = "button"; b.id = "fsSignOutItem"; b.textContent = "Sign Out";
      b.addEventListener("click", signOut);
      menu.appendChild(b);
    }
    var side = document.querySelector(".qa-inner");
    if (side && !document.getElementById("fsSignOutSide")) {
      var sb = document.createElement("button");
      sb.type = "button"; sb.id = "fsSignOutSide"; sb.textContent = "Sign Out";
      sb.addEventListener("click", signOut);
      side.appendChild(sb);
    }
    if (!menu && !side && !document.getElementById("fsSignOutChip")) {
      var chip = document.createElement("button");
      chip.type = "button"; chip.id = "fsSignOutChip"; chip.textContent = "Sign Out";
      chip.addEventListener("click", signOut);
      document.body.appendChild(chip);
    }
  }

  function showGate() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);
    document.body.style.overflow = "hidden";

    var wrap = document.createElement("div");
    wrap.id = "fsGate";
    wrap.innerHTML =
      '<div class="fsGateCard">' +
      "<h1>FinSwap</h1>" +
      '<p class="fsSub">Create your free account or sign in to open FinSwap.</p>' +
      '<div class="fsTabs"><button type="button" id="fsTabUp" class="sel">Sign Up</button>' +
      '<button type="button" id="fsTabIn">Sign In</button></div>' +

      '<form id="fsUpForm" novalidate>' +
      '<label for="fsUpName">Full name</label>' +
      '<input id="fsUpName" type="text" autocomplete="name" required />' +
      '<label for="fsUpEmail">Email</label>' +
      '<input id="fsUpEmail" type="email" autocomplete="email" required />' +
      '<label for="fsUpPass">Password</label>' +
      '<input id="fsUpPass" type="password" autocomplete="new-password" required />' +
      '<label for="fsUpPlan">Plan</label>' +
      '<select id="fsUpPlan">' +
      '<option value="Free Member">Free Member — Free</option>' +
      '<option value="App Access">App Access — $1.99</option>' +
      "</select>" +
      '<button class="fsGo" type="submit">Create Free Account</button>' +
      '<p class="fsErr" id="fsUpErr"></p>' +
      "</form>" +

      '<form id="fsInForm" style="display:none" novalidate>' +
      '<label for="fsInEmail">Email</label>' +
      '<input id="fsInEmail" type="email" autocomplete="email" required />' +
      '<label for="fsInPass">Password</label>' +
      '<input id="fsInPass" type="password" autocomplete="current-password" required />' +
      '<button class="fsGo" type="submit">Sign In</button>' +
      '<p class="fsErr" id="fsInErr"></p>' +
      "</form>" +

      '<p class="fsNote">Your account is stored only in this browser on this device. FinSwap Wallet is Bitcoin-only — no Web3 connection.</p>' +
      "</div>";
    document.body.appendChild(wrap);

    var tabUp = wrap.querySelector("#fsTabUp"), tabIn = wrap.querySelector("#fsTabIn");
    var upForm = wrap.querySelector("#fsUpForm"), inForm = wrap.querySelector("#fsInForm");
    function pick(up) {
      tabUp.classList.toggle("sel", up);
      tabIn.classList.toggle("sel", !up);
      upForm.style.display = up ? "" : "none";
      inForm.style.display = up ? "none" : "";
    }
    tabUp.addEventListener("click", function () { pick(true); });
    tabIn.addEventListener("click", function () { pick(false); });
    if (getAccount()) pick(false);

    function openApp() {
      document.body.style.overflow = "";
      wrap.parentNode.removeChild(wrap);
      addSignOutUI();
    }
    function err(id, msg) {
      var e = wrap.querySelector(id);
      e.textContent = msg; e.style.display = "block";
    }

    upForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = wrap.querySelector("#fsUpName").value.trim();
      var email = wrap.querySelector("#fsUpEmail").value.trim();
      var pass = wrap.querySelector("#fsUpPass").value;
      var plan = wrap.querySelector("#fsUpPlan").value;
      if (!name || !email || !pass) { err("#fsUpErr", "Fill in your name, email, and a password."); return; }
      if (email.indexOf("@") < 1 || email.indexOf(".") < 0) { err("#fsUpErr", "Enter a valid email address."); return; }
      try {
        localStorage.setItem(ACCT_KEY, JSON.stringify({ name: name, email: email, pass: pass, plan: plan }));
        localStorage.setItem(SESS_KEY, email);
      } catch (e) { err("#fsUpErr", "This browser blocked local storage, so the account cannot be saved here."); return; }
      openApp();
    });

    inForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var email = wrap.querySelector("#fsInEmail").value.trim();
      var pass = wrap.querySelector("#fsInPass").value;
      var a = getAccount();
      if (!a) { err("#fsInErr", "No account exists in this browser yet — sign up first."); return; }
      if (a.email !== email || a.pass !== pass) { err("#fsInErr", "Email or password does not match the account in this browser."); return; }
      try { localStorage.setItem(SESS_KEY, email); } catch (e) {}
      openApp();
    });
  }

  function init() {
    if (signedIn()) addSignOutUI();
    else showGate();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
