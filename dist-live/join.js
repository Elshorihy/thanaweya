/* ثانوية — فتح غرفة مذاكرة من لينك الدعوة /r/<code> */
(function () {
  var m = /^\/r\/([A-Za-z0-9]{6,32})\/?$/.exec(window.location.pathname);
  if (!m) return;
  var raw = m[1];
  var KEY = "thanaweya_join_room";
  var started = false;
  var finished = false;
  var msgEl = null;
  var actEl = null;

  function card() {
    if (msgEl) return;
    var wrap = document.createElement("div");
    wrap.setAttribute("dir", "rtl");
    wrap.setAttribute("lang", "ar");
    wrap.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;justify-content:center;padding:14px;pointer-events:none;font-family:system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif";
    var box = document.createElement("div");
    box.style.cssText = "pointer-events:auto;max-width:430px;width:100%;background:#101722;color:#e8eef7;border:1px solid #24313f;border-radius:16px;padding:14px 16px;box-shadow:0 12px 34px rgba(0,0,0,.5);font-size:14px;line-height:1.75";
    var title = document.createElement("div");
    title.textContent = "دعوة غرفة مذاكرة";
    title.style.cssText = "font-weight:700;margin-bottom:4px;color:#cfe3ff";
    msgEl = document.createElement("div");
    msgEl.textContent = "بنجهّز الانضمام...";
    actEl = document.createElement("div");
    actEl.style.cssText = "margin-top:10px;display:none";
    box.appendChild(title);
    box.appendChild(msgEl);
    box.appendChild(actEl);
    wrap.appendChild(box);
    (document.body || document.documentElement).appendChild(wrap);
  }

  function say(text) {
    card();
    msgEl.textContent = text;
  }

  function offer(text, label, href) {
    card();
    actEl.textContent = "";
    actEl.style.display = "block";
    if (!text) return;
    var a = document.createElement("a");
    a.href = href || "/";
    a.textContent = label || "افتح الموقع";
    a.style.cssText = "display:inline-block;background:#1d4ed8;color:#fff;text-decoration:none;padding:8px 14px;border-radius:10px;font-weight:600";
    actEl.appendChild(a);
    if (text) msgEl.textContent = text;
  }

  function api(path, body) {
    return fetch(path, {
      method: "POST",
      credentials: "include",
      cache: "no-store",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(body || {})
    }).then(function (r) {
      return r.text().then(function (t) {
        var d = {};
        try { d = JSON.parse(t) || {}; } catch (e) { d = {}; }
        return { ok: r.ok, status: r.status, data: d };
      });
    });
  }

  function finish(roomId) {
    if (finished) return;
    finished = true;
    try { localStorage.setItem(KEY, String(roomId)); } catch (e) {}
    say("تم الانضمام ✅ بنفتح الغرفة...");
    window.location.replace("/");
  }

  function fail(text) {
    say(text || "تعذر الانضمام للغرفة.");
    offer("", "افتح غرف المذاكرة", "/");
  }

  function waitForLogin() {
    say("انت مش مسجّل دخول. سجّل دخولك من الشاشة دي، والانضمام هيكمل لوحده.");
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (tries > 240) { clearInterval(timer); return; }
      fetch("/api/auth/me", { credentials: "include", cache: "no-store" })
        .then(function (r) { if (r.ok) { clearInterval(timer); started = false; join(); } })
        .catch(function () {});
    }, 2500);
  }

  function join() {
    if (started || finished) return;
    started = true;
    var isId = /^[0-9a-fA-F]{32}$/.test(raw);
    if (isId) {
      api("/api/study-rooms/" + encodeURIComponent(raw), { action: "join" })
        .then(function (r) {
          if (r.ok) return finish(raw);
          if (r.status === 401) return waitForLogin();
          fail(r.data && r.data.error);
        })
        .catch(function () { fail("تعذر الاتصال بالخادم. جرّب تفتح اللينك تاني."); });
      return;
    }
    api("/api/study-rooms", { action: "joinByCode", inviteCode: String(raw).toUpperCase() })
      .then(function (r) {
        if (r.ok && r.data && r.data.room && r.data.room.id) return finish(r.data.room.id);
        if (r.status === 401) return waitForLogin();
        fail(r.data && r.data.error);
      })
      .catch(function () { fail("تعذر الاتصال بالخادم. جرّب تفتح اللينك تاني."); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", join);
  } else {
    join();
  }
})();
