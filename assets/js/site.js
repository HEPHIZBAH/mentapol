(function () {
  var S = window.SITE, C = S.contact;
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // Small element builder. Text is always set as text, never as HTML.
  function h(tag, props, kids) {
    var e = document.createElement(tag);
    for (var k in props || {}) { if (k === "text") e.textContent = props[k]; else e.setAttribute(k, props[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function needed(text) { return h("p", { "class": "needed" }, [h("b", { text: "Still needed: " }), document.createTextNode(text)]); }
  function waLink(msg) { return "https://wa.me/" + C.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg); }

  // Fill a block, or show what is missing (draft), or hide its section (live).
  function fill(sel, items, make, missing, keepWhenEmpty) {
    var box = $(sel); if (!box) return;
    if (items.length) { box.textContent = ""; items.forEach(function (i) { box.appendChild(make(i)); }); return; }
    if (S.draft) { box.appendChild(needed(missing)); return; }
    if (!keepWhenEmpty) (box.closest("[data-optional]") || box).hidden = true;
  }

  // Menu
  var t = $(".menu"), nav = $("#nav");
  t.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    t.setAttribute("aria-expanded", open);
    t.textContent = open ? "Close" : "Menu";
  });

  // WhatsApp buttons. Without a number they lead to the contact page.
  all("[data-wa]").forEach(function (a) {
    if (C.whatsapp) { a.href = waLink(a.dataset.wa); a.rel = "noopener"; }
    else a.href = "contact.html";
  });

  // Photos
  var hero = $("#hero-art");
  if (hero && S.photos.hero) {
    hero.classList.add("has-photo");
    hero.insertBefore(h("img", { src: S.photos.hero, alt: "Rev. Goodness Udoh" }), hero.firstChild);
  }
  fill("#about-photo", S.photos.about ? [S.photos.about] : [], function (src) {
    return h("img", { src: src, alt: S.photos.aboutAlt || "Rev. Goodness Udoh" });
  }, "a preaching or teaching photo, with microphone.");

  // About
  fill("#bio", S.about.bio, function (p) { return h("p", { text: p }); }, "his story in about 150 words: how he came into security work, his calling, and why children.");
  fill("#credentials", S.about.credentials, function (c) {
    return h("li", {}, [c.photo && h("img", { src: c.photo, alt: c.title, loading: "lazy" }), h("h3", { text: c.title }), h("p", { text: c.detail })]);
  }, "2 or 3 certificates, awards or ordination photos, each with its name, issuer and year.");

  // Shop
  // The button takes its name from the link: "Buy on Amazon", "Buy on Selar", or "Buy from seller".
  function seller(url) {
    var host = ""; try { host = new URL(url).hostname; } catch (e) {}
    if (/(^|\.)(amazon\.|amzn\.)|^a\.co$/.test(host)) return "Buy on Amazon";
    if (/(^|\.)selar\./.test(host)) return "Buy on Selar";
    return "Buy from seller";
  }
  function product(p) {
    var links = (p.links || []).filter(function (u) { return /^https?:\/\//.test(u); });
    var buttons = links.map(function (u) {
      return h("a", { "class": "btn navy", text: seller(u), href: u, target: "_blank", rel: "noopener", "aria-label": seller(u) + ": " + p.title });
    });
    if (!links.length) {
      var ask = "Good day. Where can I get the " + p.type.toLowerCase() + " \"" + p.title + "\"?";
      buttons = [h("a", { "class": "btn navy", text: "Ask where to get it", href: C.whatsapp ? waLink(ask) : "contact.html", "aria-label": "Ask on WhatsApp where to get " + p.title })];
    }
    var cover = p.cover ? h("img", { src: p.cover, alt: "Cover of " + p.title, loading: "lazy" })
                        : h("div", { "class": "nocover", "aria-hidden": "true" }, [h("b", { text: p.title }), h("span", { text: "Goodness Udoh" })]);
    return h("li", {}, [cover, h("h3", { text: p.title }), p.subtitle && h("p", { "class": "sub", text: p.subtitle }), h("p", { text: p.about }), (p.isbn || p.year) && h("p", { "class": "isbn", text: [p.year && "Published " + p.year, p.isbn && "ISBN " + p.isbn].filter(Boolean).join(". ") }), h("div", { "class": "buy" }, buttons)]);
  }
  var pNeed = "each book, CD and manual: title, seller link, two-line description and a straight photo of the front cover.";
  fill("#shop-preview", S.products.slice(0, 3), product, pNeed, true);
  fill("#shop-list", S.products, product, pNeed, true);

  // Trainings and testimonials
  fill("#gallery", S.gallery, function (g) {
    var d = (g.size || "").split("x"), at = { src: g.src, alt: g.alt, loading: "lazy" };
    if (d[1]) { at.width = d[0].trim(); at.height = d[1].trim(); }
    return h("figure", {}, [h("img", at), h("figcaption", { text: g.caption })]); }, "training photos: teachers and workers listening, children joyful and safe, church leaders or security men.");
  fill("#testimonials", S.testimonials, function (q) {
    return h("figure", {}, [h("blockquote", { text: q.quote }), h("figcaption", { text: q.name + ", " + q.role })]);
  }, "2 or 3 real comments from people he has trained, with name and church or school.");
  var proof = $("#proof");
  if (proof && !S.draft && !S.gallery.length && !S.testimonials.length) proof.hidden = true;

  // Tap a gallery picture to see it larger
  var pics = all(".gallery figure img");
  if (pics.length && window.HTMLDialogElement) {
    var big = h("img", { alt: "" }), cap = h("p"), now = 0;
    var btn = function (t, f) { var b = h("button", { type: "button", "class": "btn", text: t }); b.addEventListener("click", f); return b; };
    var show = function (n) {
      now = (n + pics.length) % pics.length;
      var i = pics[now], c = i.closest("figure").querySelector("figcaption");
      big.src = i.src; big.alt = i.alt; cap.textContent = c ? c.textContent : "";
    };
    var box = h("dialog", { "class": "viewer", "aria-label": "Picture" }, [big, cap, h("div", {}, [
      btn("Previous", function () { show(now - 1); }), btn("Next", function () { show(now + 1); }), btn("Close", function () { box.close(); })])]);
    document.body.appendChild(box);
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(now - 1); if (e.key === "ArrowRight") show(now + 1); });
    pics.forEach(function (i, n) {
      var b = h("button", { type: "button", "class": "zoom", "aria-label": "See larger: " + i.alt });
      i.parentNode.insertBefore(b, i); b.appendChild(i);
      b.addEventListener("click", function () { show(n); box.showModal(); });
    });
  }

  // Teaching
  var tt = $("#teaching-title"); if (tt) tt.textContent = S.teaching.title;
  fill("#teaching-text", S.teaching.paragraphs, function (p) { return h("p", { text: p }); }, "the text of the essay.");
  var more = $("#teaching-more");
  if (more && S.teaching.paragraphs.length > 2) {
    var tx = $("#teaching-text"); tx.classList.add("short"); more.hidden = false;
    more.addEventListener("click", function () { tx.classList.remove("short"); more.hidden = true; });
  }

  // Contact details
  var rows = [];
  if (C.whatsapp) rows.push(["WhatsApp and phone", C.whatsappShown || "+" + C.whatsapp, waLink("Good day, Rev. Udoh.")]);
  if (C.phone) rows.push(["Second phone line", C.phone, "tel:" + C.phone.replace(/[^+\d]/g, "")]);
  if (C.email) rows.push(["Email", C.email, "mailto:" + C.email]);
  if (C.city) rows.push(["Based in", C.city]);
  if (C.facebook) rows.push(["Facebook", "Visit the page", C.facebook]);
  if (C.youtube) rows.push(["YouTube", "Watch the channel", C.youtube]);
  all(".details").forEach(function (d) {
    rows.forEach(function (r) { d.appendChild(h("p", {}, [h("span", { text: r[0] }), r[2] ? h("a", { href: r[2], text: r[1] }) : h("b", { text: r[1] })])); });
    if (S.draft && (!C.whatsapp || !C.email || !C.city)) d.appendChild(needed("WhatsApp number, email and city."));
  });

  // Booking form: writes the message, then opens WhatsApp (or email) with it ready to send.
  var f = $("#book");
  if (f) {
    var want = location.hash.slice(1), sel = f.elements.programme;
    all("#programme option").forEach(function (o) { if (o.dataset.id === want) sel.value = o.value; });
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = function (n) { return f.elements[n].value.trim(); };
      var msg = ["Good day, Rev. Udoh. I want to book a training.", "", "Name: " + v("name"), "Church, school or group: " + v("group"),
        "Training: " + v("programme"), v("date") && "Preferred date: " + v("date"), v("place") && "Town or city: " + v("place"), v("note") && "\n" + v("note")]
        .filter(function (x, i) { return x || i === 1; }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
      var out = $("#book-status");
      if (C.whatsapp) { location.href = waLink(msg); out.textContent = "Your message is ready in WhatsApp. Press send there to finish."; }
      else if (C.email) { location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Training booking") + "&body=" + encodeURIComponent(msg); out.textContent = "Your message is ready in your email app. Press send there to finish."; }
      else out.textContent = "This form starts working once the WhatsApp number is added. Nothing was sent.";
    });
  }
})();
