(function () {
  const B =
    "https://www.image2url.com/r2/default/files/1785975117511-47f46467-3d9b-4977-a2c5-979f313fbe15.jpg";

  const L =
    "https://urlpsjshorten.com/pengaduanmemberloveabelpsj";

  const S = "data-banner-airbet88";

  function s() {
    if (document.querySelector("style[data-promotion-banner]")) return;

    const e = document.createElement("style");
    e.setAttribute("data-promotion-banner", "1");

    e.textContent = `
      .promotion-banner {
        margin-bottom: 15px;
        position: relative;
        overflow: hidden;
        border-radius: 0;
        box-shadow: none;
      }

      .promotion-banner img.main-banner {
        width: 100%;
        display: block;
        border-radius: 0;
      }

      .promotion-banner::before {
        content: "";
        position: absolute;
        top: 0;
        left: -160%;
        width: 12%;
        height: 100%;
        background: linear-gradient(
          120deg,
          rgba(255, 215, 0, 0) 0%,
          rgba(255, 215, 0, 0.25) 45%,
          rgba(255, 245, 180, 0.8) 50%,
          rgba(255, 215, 0, 0.25) 55%,
          rgba(255, 215, 0, 0) 100%
        );
        transform: skewX(-20deg);
        animation: sh 2.2s linear infinite;
        pointer-events: none;
        z-index: 2;
      }

      .promotion-banner::after {
        content: "";
        position: absolute;
        inset: 0;
        padding: 2px;
        background: linear-gradient(
          120deg,
          #fff8dc,
          #ffd700,
          #ffcc00,
          #ffae00,
          #b8860b,
          #ffd700,
          #fff8dc
        );
        background-size: 200% 100%;
        animation: borderFlow 1.6s linear infinite;
        -webkit-mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        pointer-events: none;
        z-index: 3;
        opacity: 0.95;
      }

      @keyframes sh {
        0% { left: -160%; }
        100% { left: 160%; }
      }

      @keyframes borderFlow {
        0% { background-position: 0 50%; }
        100% { background-position: 200% 50%; }
      }
    `;

    document.head.appendChild(e);
  }

  function c(t) {
    const w = document.createElement("div");
    const a = document.createElement("a");
    const i = document.createElement("img");

    w.className = "promotion-banner";

    a.href = L;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    i.src = B;
    i.className = "main-banner";
    i.setAttribute(S, "1");

    a.appendChild(i);
    w.appendChild(a);
    t.insertBefore(w, t.firstChild);
  }

  function f() {
    const b = document.querySelector(".promotion-banner");
    const l = document.querySelector(".promotion-list");

    if (!b && l) {
      c(l);
      return;
    }

    if (!b) requestAnimationFrame(f);
  }

  s();
  f();
})();
