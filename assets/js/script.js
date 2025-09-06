
document.addEventListener("DOMContentLoaded", () => {

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* =========================
   * Load Navbar + Highlight Current Page
   * ========================= */
  fetch("nav.html")
    .then(response => response.text())
    .then(data => {
      const navContainer = document.getElementById("nav-placeholder");
      if (navContainer) {
        navContainer.innerHTML = data;

        // highlight current page
        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        const navLinks = document.querySelectorAll("#nav-placeholder .nav-link");
        navLinks.forEach(link => {
          if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
          }
        });
      }
    })
    .catch(error => console.error("Error loading nav:", error));

  /* =========================
   * Load Footer + Back to Top
   * ========================= */
  fetch("footer.html")
    .then(response => response.text())
    .then(data => {
      const footerContainer = document.getElementById("footer-placeholder");
      if (footerContainer) {
        footerContainer.innerHTML = data;

        // Back to Top functionality
        const backToTop = document.getElementById("backToTop");
        if (backToTop) {
          window.addEventListener("scroll", () => {
            if (window.scrollY > 200) {
              backToTop.classList.add("show");
              backToTop.classList.remove("hide");
            } else {
              backToTop.classList.add("hide");
              setTimeout(() => backToTop.classList.remove("show"), 300);
            }
          });

          backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        }
      }
    })
    .catch(error => console.error("Error loading footer:", error));

  /* =========================
   * Sticky / Fixed Header
   * ========================= */
  const header = $("#siteHeader");
  if (header) {
    const setBodyOffset = () =>
      document.body.style.setProperty("--header-h", `${header.offsetHeight}px`);
    setBodyOffset();
    window.addEventListener("resize", setBodyOffset);

    const onScroll = () => {
      header.classList.toggle("is-fixed", window.scrollY > 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* =========================
   * Counters
   * ========================= */
  $$(".counter").forEach(counter => {
    counter.innerText = "0";
    const updateCounter = () => {
      const target = +counter.getAttribute("data-target");
      const c = +counter.innerText;
      const increment = Math.max(1, Math.ceil(target / 200));
      if (c < target) {
        counter.innerText = `${Math.min(target, c + increment)}`;
        setTimeout(updateCounter, 10);
      } else {
        counter.innerText = target;
      }
    };
    updateCounter();
  });

  /* =========================
   * Top Bar Close (session)
   * ========================= */
  const topBar = $("#topBar");
  const closeTopBar = $("#closeTopBar");
  if (topBar) {
    if (sessionStorage.getItem("topBarClosed") === "1") {
      topBar.classList.add("hidden");
    }
    if (closeTopBar) {
      closeTopBar.addEventListener("click", (e) => {
        e.preventDefault();
        topBar.classList.add("hidden");
        sessionStorage.setItem("topBarClosed", "1");
      });
    }
  }

  /* =========================
   * Hero Slideshow
   * ========================= */
  const hero = $(".hero-slideshow");
  if (hero) {
    const slides = $$(".slide", hero);
    if (slides.length > 0) {
      let idx = slides.findIndex(s => s.classList.contains("active"));
      if (idx < 0) { idx = 0; slides[0].classList.add("active"); }

      setInterval(() => {
        slides[idx].classList.remove("active");
        idx = (idx + 1) % slides.length;
        slides[idx].classList.add("active");
      }, 5000);
    }
  }

  /* =========================
   * Mobile Menu Toggle
   * ========================= */
  const menuToggle = $("#menuToggle");
  const mobileMenu = $("#mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", (e) => {
      e.preventDefault();
      mobileMenu.classList.toggle("show");
    });
  }

});