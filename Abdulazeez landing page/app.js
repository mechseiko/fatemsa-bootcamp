(() => {
  const d = document,
    R = d.documentElement,
    $ = (s, c = d) => c.querySelector(s),
    $$ = (s, c = d) => [...c.querySelectorAll(s)];
  if (!R.dataset.theme)
    R.dataset.theme = matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  $("#tg").onclick = () => {
    const t = R.dataset.theme === "dark" ? "light" : "dark";
    R.dataset.theme = t;
    try {
      localStorage.setItem("kt", t);
    } catch (e) {}
  };
  if (/Chrom(e|ium)|Edg\//.test(navigator.userAgent)) R.classList.add("rf");

  // navbar: top bar, then drops to a bottom icon dock on scroll
  const nav = $("#nav");
  let tk = 0;
  const f = () => {
    tk = 0;
    const y = scrollY;
    if (y > 90) nav.classList.add("dn");
    else if (y < 40) nav.classList.remove("dn");
  };
  addEventListener(
    "scroll",
    () => {
      tk || (tk = requestAnimationFrame(f));
    },
    { passive: true },
  );
  f();
  const links = $$('.ni[href^="#"]');
  const so = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting)
          links.forEach((a) =>
            a.classList.toggle(
              "on",
              a.getAttribute("href") === "#" + e.target.id,
            ),
          );
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  $$("main section[id]").forEach((s) => so.observe(s));
  const ro = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          ro.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  $$(".rv").forEach((e, i) => {
    e.style.setProperty("--d", (i % 3) * 80 + "ms");
    ro.observe(e);
  });

  // email validation
  const T = {
    "gmial.com": "gmail.com",
    "gmai.com": "gmail.com",
    "gamil.com": "gmail.com",
    "gmail.co": "gmail.com",
    "yaho.com": "yahoo.com",
    "hotmial.com": "hotmail.com",
    "outlok.com": "outlook.com",
    "iclod.com": "icloud.com",
  };
  const re =
    /^[a-z0-9._%+-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/i;
  function check(v) {
    v = v.trim();
    if (!v)
      return { m: "Enter your email so we know where to send your invite." };
    if (/\s/.test(v)) return { m: "Email addresses can’t contain spaces." };
    const p = v.split("@");
    if (p.length < 2)
      return { m: "That’s missing an “@”. Try name@university.edu." };
    if (p.length > 2)
      return { m: "Only one “@” is allowed in an email address." };
    const [l, dm] = p;
    if (!l) return { m: "Add the part before the “@”." };
    if (!dm) return { m: "Add your domain after the “@”, like gmail.com." };
    if (!dm.includes(".") || dm.endsWith("."))
      return {
        m: "The domain looks incomplete. It needs an ending like “.com” or “.edu”.",
      };
    if (v.includes("..") || l.startsWith(".") || l.endsWith("."))
      return { m: "Dots can’t be doubled or sit at the edges of the name." };
    if (v.length > 254 || !re.test(v))
      return {
        m: "That doesn’t look like a valid email yet. Check for stray symbols.",
      };
    const t = T[dm.toLowerCase()];
    if (t) return { m: "Did you mean ", fix: l + "@" + t };
    return { ok: 1 };
  }
  let n = 2431;
  const tpl = $("#wf");
  $$(".slot").forEach((s, k) => {
    s.append(tpl.content.cloneNode(true));
    const form = $("form", s),
      inp = $("input", s),
      fld = $(".fld", s),
      msg = $(".msg", s),
      btn = $("button", s);
    inp.id = "em" + k;
    $("label", s).htmlFor = inp.id;
    msg.id = "m";
    const show = (r) => {
      fld.classList.toggle("err", !r.ok);
      inp.setAttribute("aria-invalid", r.ok ? "false" : "true");
      msg.className = "msg" + (r.ok ? "" : " bad");
      msg.textContent = r.ok ? "" : r.m;
      if (r.fix) {
        const b = d.createElement("button");
        b.type = "button";
        b.className = "fix";
        b.textContent = r.fix;
        b.onclick = () => {
          inp.value = r.fix;
          form.requestSubmit();
        };
        msg.append(b, "?");
      }
    };
    inp.addEventListener("input", () => {
      if (fld.classList.contains("err")) show(check(inp.value));
    });
    inp.addEventListener("blur", () => {
      if (inp.value.trim()) show(check(inp.value));
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const r = check(inp.value);
      show(r);
      if (!r.ok) {
        fld.classList.remove("shake");
        void fld.offsetWidth;
        fld.classList.add("shake");
        inp.focus();
        return;
      }
      btn.disabled = true;
      btn.firstElementChild.textContent = "Saving your spot…";
      const name =
        inp.value
          .trim()
          .split("@")[0]
          .replace(/[^a-z]/gi, " ")
          .trim()
          .split(" ")[0] || "friend";
      setTimeout(() => {
        n++;
        const num = n.toLocaleString("en-US");
        $$(".count").forEach((c) => (c.textContent = num));
        const dn = d.createElement("div");
        dn.className = "done";
        dn.setAttribute("role", "status");
        dn.innerHTML =
          '<div class="ck"><svg class="i"><use href="#i-check"/></svg></div><div><b></b><span></span></div>';
        $("b", dn).textContent = "You’re in, " + name + "!";
        $("span", dn).textContent =
          "You’re number " +
          num +
          " on the list. Watch your inbox for a confirmation.";
        form.replaceWith(dn);
      }, 900);
    });
  });
})();
