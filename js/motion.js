/* Northspan Commercial - home motion (Lenis + GSAP) */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof gsap !== "undefined";
  var hasLenis = typeof Lenis !== "undefined";

  function splitTextToWords(element) {
    var text = element.textContent;
    var words = text.split(/\s+/).filter(Boolean);
    element.innerHTML = "";
    words.forEach(function (word) {
      var wordWrap = document.createElement("span");
      wordWrap.className = "word-wrap";
      wordWrap.innerHTML = '<span class="word-inner">' + word + "&nbsp;</span>";
      element.appendChild(wordWrap);
    });
  }

  document.querySelectorAll(".split-animate").forEach(function (el) {
    if (!reduce) splitTextToWords(el);
  });

  function initSite() {
    if (!hasGsap) return;
    gsap.registerPlugin(ScrollTrigger);

    if (!reduce) {
      gsap.to(".hero-title span", {
        y: 0,
        stagger: 0.1,
        duration: 1.5,
        ease: "power4.out"
      });
      gsap.to(".hero-fade", { opacity: 1, y: 0, stagger: 0.1, duration: 1, delay: 0.5 });

      gsap.to(".hero-img", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      document.querySelectorAll(".split-animate").forEach(function (el) {
        var words = el.querySelectorAll(".word-inner");
        gsap.to(words, {
          y: "0%",
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.015,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none reverse"
          }
        });
      });

      var cards = gsap.utils.toArray(".card-item");
      cards.forEach(function (card, i) {
        var nextCard = cards[i + 1];
        if (nextCard) {
          gsap.to(card.querySelector(".card-inner"), {
            scale: 0.95,
            opacity: 0.5,
            filter: "blur(5px)",
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top bottom",
              end: "top 10vh",
              scrub: true
            }
          });
        }
      });

      gsap.from(".footer-sticky > .footer-inner", {
        y: 50,
        opacity: 0,
        scale: 0.95,
        scrollTrigger: {
          trigger: ".wrapper",
          start: "bottom 90%",
          end: "bottom top",
          scrub: true
        }
      });
    } else {
      document.querySelectorAll(".hero-fade").forEach(function (el) {
        el.style.opacity = "1";
      });
      document.querySelectorAll(".hero-title span").forEach(function (el) {
        el.style.transform = "none";
      });
    }

    /* Impact count-up */
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10) || 0;
      if (reduce) {
        el.textContent = String(target);
        return;
      }
      var obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
        onUpdate: function () {
          el.textContent = Math.round(obj.val).toLocaleString();
        }
      });
    });
  }

  function startLenis() {
    if (reduce || !hasLenis) return null;
    var lenis = new Lenis({
      duration: 1.2,
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      smooth: true
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    if (hasGsap && typeof ScrollTrigger !== "undefined") {
      lenis.on("scroll", ScrollTrigger.update);
    }
    return lenis;
  }

  var loader = document.querySelector(".loader");
  if (loader && hasGsap && !reduce) {
    document.body.classList.add("is-loading");
    var loadTl = gsap.timeline({
      onComplete: function () {
        document.body.classList.remove("is-loading");
        document.body.style.opacity = "1";
        startLenis();
        initSite();
      }
    });
    loadTl
      .to(".loader-bar", { width: "100%", duration: 1.2, ease: "power2.inOut" })
      .to(".loader-text", { y: -50, opacity: 0, duration: 0.5 })
      .to(".loader", { yPercent: -100, duration: 0.8, ease: "power4.inOut" });
  } else {
    if (loader) loader.style.display = "none";
    document.body.classList.remove("is-loading");
    document.body.style.opacity = "1";
    startLenis();
    if (hasGsap) {
      gsap.registerPlugin(ScrollTrigger);
      initSite();
    }
  }
})();
