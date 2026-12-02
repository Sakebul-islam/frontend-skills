/*!
 * __TEMPLATE_NAME__ – main.js
 * One jQuery IIFE. Each feature: numbered banner, null-guarded, self-invoked.
 * Reveal animations run from runPageAnimations() after the preloader leaves,
 * so no element needs a 1.5s data-delay to wait for it.
 */
(function ($) {
  "use strict";

  // =========================================================================
  // Function Table of Contents
  // =========================================================================
  //
  //  [00] motion flags
  //  [01] initSmoothScroll
  //  [02] initMobileMenu
  //  [03] setBackgroundImages
  //  [04] initStickyHeader
  //  [05] setHoverActiveClass
  //  [06] counterUp
  //  [07] funMarquee
  //  [08] currentYear
  //  [09] initBackToTop
  //  [10] handleVideoModal
  //  [11] initSliders
  //  [12] initFadeAnim
  //  [13] runSplitAnimations
  //  [14] initImageReveal
  //  [15] initStackingCards
  //  [16] initParallax
  //  [17] initPreloader -> runPageAnimations
  //  [18] initIcons (Lucide only)
  //  [19] initButtonEffects (.btn-circle fill from cursor, [data-magnetic])
  //  [20] initCustomSelects (select.custom-select → accessible listbox)
  //  [21] initDatePickers (input[data-datepicker] → calendar popover)
  //  [22] initFormValidation (form[data-validate])
  //
  // =========================================================================

  // =============================================
  //  [00] motion flags
  // =============================================
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof gsap !== "undefined";
  if (hasGsap) {
    const plugins = [];
    if (typeof ScrollTrigger !== "undefined") plugins.push(ScrollTrigger);
    if (typeof SplitText !== "undefined") plugins.push(SplitText);
    if (typeof ScrollToPlugin !== "undefined") plugins.push(ScrollToPlugin);
    gsap.registerPlugin(...plugins);
    gsap.config({ nullTargetWarn: false });
  }
  if (!reduceMotion && hasGsap) document.documentElement.classList.add("js-motion");

  // One easing family for the whole template (design-direction.md §8)
  const EASE = "power3.out";

  let lenis = null;

  // =============================================
  //  [01] initSmoothScroll
  // =============================================
  const initSmoothScroll = () => {
    if (reduceMotion || typeof Lenis === "undefined" || !hasGsap) return;

    lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Lenis caches the page height: re-sync whenever ScrollTrigger recalculates (pins change height)
    ScrollTrigger.addEventListener("refresh", () => {
      requestAnimationFrame(() => lenis.resize());
    });

    let resizeTimeout;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
  };
  initSmoothScroll();

  // In-page anchors scroll with the same engine (offset clears the sticky header)
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -88 });
      else target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  // =============================================
  //  [02] initMobileMenu
  // =============================================
  const initMobileMenu = () => {
    const area = document.querySelector(".hamburger-area");
    if (!area) return;

    if ($.fn.meanmenu) {
      $(".mainmenu").meanmenu({
        meanMenuContainer: ".mobile_menu",
        meanScreenWidth: "991",
        siteLogo: "", // meanmenu 1.0.2+ injects "<a>Site Logo</a>" by default; the drawer has its own logo
        meanExpand: ['<span class="mean-plus" aria-hidden="true"></span>'],
        meanContract: ['<span class="mean-minus" aria-hidden="true"></span>'],
      });
    }

    const trigger = document.querySelector(".header__right-hamburger");
    const open = () => {
      area.classList.add("opened");
      trigger?.setAttribute("aria-expanded", "true");
      lenis?.stop();
    };
    const close = () => {
      area.classList.remove("opened");
      trigger?.setAttribute("aria-expanded", "false");
      lenis?.start();
      trigger?.focus();
    };

    trigger?.addEventListener("click", open);
    area.querySelector(".hamburger_close_btn")?.addEventListener("click", close);
    area.querySelector(".hamburger_bg")?.addEventListener("click", close);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && area.classList.contains("opened")) close();
    });
  };
  initMobileMenu();

  // =============================================
  //  [03] setBackgroundImages
  // =============================================
  const setBackgroundImages = () => {
    const elements = document.querySelectorAll("[data-background]");
    elements.forEach((element) => {
      const src = element.getAttribute("data-background");
      element.style.backgroundImage = `url(${src})`;
      element.classList.add("background-image");
      element.removeAttribute("data-background");
    });
  };
  setBackgroundImages();

  // =============================================
  //  [04] initStickyHeader
  //  .sticky when scrolling up past 400px, .transformed (hidden) when scrolling down
  // =============================================
  const initStickyHeader = () => {
    const header = document.querySelector(".header-common");
    if (!header) return;

    let lastScrollTop = window.scrollY;
    let ticking = false;

    const update = () => {
      const current = window.scrollY;
      if (current <= 400) {
        header.classList.remove("sticky", "transformed");
      } else if (current > lastScrollTop) {
        header.classList.remove("sticky");
        header.classList.add("transformed");
      } else {
        header.classList.add("sticky");
        header.classList.remove("transformed");
      }
      lastScrollTop = current;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true },
    );
  };
  initStickyHeader();

  // =============================================
  //  [05] setHoverActiveClass
  //  Hover one card -> it gets .active, siblings lose it.
  // =============================================
  const setHoverActiveClass = (listenerSelector, targetSelector, activeClass = "active") => {
    const items = document.querySelectorAll(listenerSelector);
    items.forEach((item) => {
      item.addEventListener("mouseenter", () => {
        document.querySelectorAll(targetSelector).forEach((el) => el.classList.remove(activeClass));
        item.classList.add(activeClass);
      });
    });
  };
  // setHoverActiveClass(".pricing__item", ".pricing__item");

  // =============================================
  //  [06] counterUp
  //  <span class="counter-item">2.4k+</span> — text must START with the number
  //  (put literal text around it in a sibling, not inside).
  // =============================================
  const counterUp = () => {
    const items = document.querySelectorAll(".counter-item");
    if (!items.length || !hasGsap || reduceMotion) return;

    items.forEach((item) => {
      const match = item.textContent.trim().match(/^([\d.,]+)(.*)$/);
      if (!match) return;
      const raw = match[1].replace(/,/g, "");
      const suffix = match[2] || "";
      const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
      const end = parseFloat(raw);
      const useComma = match[1].includes(",");
      const proxy = { val: 0 };
      const format = (v) => {
        const fixed = v.toFixed(decimals);
        return useComma ? Number(fixed).toLocaleString("en-US", { minimumFractionDigits: decimals }) : fixed;
      };

      item.textContent = format(0) + suffix;
      gsap.to(proxy, {
        val: end,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: item, start: "top 88%", once: true },
        onUpdate: () => {
          item.textContent = format(proxy.val) + suffix;
        },
      });
    });
  };

  // =============================================
  //  [07] funMarquee
  //  <div class="slide-track" data-speed="40" data-gap="48" data-direction="left">…</div>
  //  Logo/brand strips only. Static under reduced motion.
  // =============================================
  const funMarquee = () => {
    if (reduceMotion || !$.fn.marquee) return;
    $(".slide-track").each(function () {
      const t = $(this);
      t.marquee({
        speed: Number(t.attr("data-speed")) || 40,
        gap: Number(t.attr("data-gap")) || 48,
        delayBeforeStart: 0,
        direction: t.attr("data-direction") || "left",
        duplicated: true,
        startVisible: true,
        pauseOnHover: true,
      });
    });
  };
  funMarquee();

  // =============================================
  //  [08] currentYear
  // =============================================
  const currentYear = () => {
    document.querySelectorAll(".current-year").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  };
  currentYear();

  // =============================================
  //  [09] initBackToTop
  //  .progress-wrap ring fills with scroll progress (replaces vendor backToTop.js)
  // =============================================
  const initBackToTop = () => {
    const wrap = document.querySelector(".progress-wrap");
    const path = wrap?.querySelector("path");
    if (!wrap || !path) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length} ${length}`;
    path.style.strokeDashoffset = `${length}`;

    const update = () => {
      const scroll = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      path.style.strokeDashoffset = `${height > 0 ? length - (scroll * length) / height : length}`;
      wrap.classList.toggle("active-progress", scroll > 120);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });

    wrap.setAttribute("role", "button");
    wrap.setAttribute("tabindex", "0");
    wrap.setAttribute("aria-label", "Back to top");
    const toTop = () => {
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    };
    wrap.addEventListener("click", toTop);
    wrap.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toTop();
      }
    });
  };
  initBackToTop();

  // =============================================
  //  [10] handleVideoModal
  //  Trigger: <button type="button" data-video-id="YOUTUBE_ID">…</button>
  //  Native <dialog id="globalVideoModal"> once per page — no Bootstrap JS needed.
  // =============================================
  const handleVideoModal = (dialogId, iframeId) => {
    const dialog = document.getElementById(dialogId);
    const iframe = document.getElementById(iframeId);
    if (!dialog || !iframe || typeof dialog.showModal !== "function") return;

    const close = () => dialog.close();
    document.querySelectorAll("[data-video-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        iframe.src = `https://www.youtube.com/embed/${btn.dataset.videoId}?autoplay=1&rel=0`;
        dialog.showModal();
        lenis?.stop();
      });
    });
    dialog.querySelector(".video-dialog__close")?.addEventListener("click", close);
    // click on the backdrop closes it
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) close();
    });
    dialog.addEventListener("close", () => {
      iframe.src = "";
      lenis?.start();
    });
  };
  handleVideoModal("globalVideoModal", "globalVideoIFrame");

  // =============================================
  //  [11] initSliders
  //  Two house configs: nav-clicked (default) and continuous strip (.common-slider).
  // =============================================
  const initSliders = () => {
    if (typeof Swiper === "undefined") return;

    document.querySelectorAll(".testimonial__slider").forEach((slider) => {
      const section = slider.closest("section");
      new Swiper(slider, {
        slidesPerView: 1,
        spaceBetween: 24,
        speed: 700,
        loop: true,
        navigation: {
          nextEl: section?.querySelector(".navigation-next"),
          prevEl: section?.querySelector(".navigation-prev"),
        },
        pagination: { el: section?.querySelector(".pagination"), clickable: true },
        breakpoints: {
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 3, spaceBetween: 32 },
        },
        a11y: { enabled: true },
      });
    });

    document.querySelectorAll(".common-slider").forEach((slider) => {
      new Swiper(slider, {
        slidesPerView: "auto",
        spaceBetween: 32,
        speed: 6000,
        loop: true,
        allowTouchMove: false,
        autoplay: reduceMotion ? false : { delay: 1, disableOnInteraction: false, pauseOnMouseEnter: true },
      });
    });
  };
  initSliders();

  // =============================================
  //  [12] initFadeAnim
  //  <div class="fade-anim" data-direction="bottom|top|left|right" data-offset="40"
  //       data-duration="0.9" data-delay="0.1" data-ease="power3.out" data-on-scroll="1">
  //  Called from runPageAnimations(). Reduced motion: elements stay as they are.
  // =============================================
  const initFadeAnim = () => {
    if (!hasGsap || reduceMotion) return;
    gsap.utils.toArray(".fade-anim").forEach((item) => {
      const direction = item.getAttribute("data-direction") || "bottom";
      const offset = parseFloat(item.getAttribute("data-offset")) || 40;
      const duration = parseFloat(item.getAttribute("data-duration")) || 0.9;
      const delay = parseFloat(item.getAttribute("data-delay")) || 0;
      const ease = item.getAttribute("data-ease") || EASE;
      const onScroll = parseInt(item.getAttribute("data-on-scroll") ?? "1", 10);

      const settings = { opacity: 0, ease, duration, delay };
      if (direction === "top") settings.y = -offset;
      if (direction === "bottom") settings.y = offset;
      if (direction === "left") settings.x = -offset;
      if (direction === "right") settings.x = offset;
      if (onScroll === 1) settings.scrollTrigger = { trigger: item, start: "top 88%", once: true };
      settings.clearProps = "transform";

      gsap.from(item, settings);
    });
  };

  // =============================================
  //  [13] runSplitAnimations
  //  .title-animation        lines rise from a mask (headings)
  //  .title-animation-words  words rise with a short stagger (sub-headlines)
  //  data-on-scroll="0" plays right after the preloader (hero headline).
  //  Waits for fonts so line breaks are measured with the real font.
  // =============================================
  const runSplitAnimations = () => {
    if (!hasGsap || typeof SplitText === "undefined") return;
    const targets = document.querySelectorAll(".title-animation, .title-animation-words");
    if (!targets.length) return;

    if (reduceMotion) {
      targets.forEach((el) => gsap.set(el, { opacity: 1 }));
      return;
    }

    document.fonts.ready.then(() => {
      targets.forEach((el) => {
        const byWords = el.classList.contains("title-animation-words");
        const onScroll = el.getAttribute("data-on-scroll") !== "0";
        const delay = parseFloat(el.getAttribute("data-delay")) || 0;

        SplitText.create(el, {
          type: byWords ? "lines,words" : "lines",
          linesClass: "split-line",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { opacity: 1 });
            return gsap.from(byWords ? self.words : self.lines, {
              yPercent: 100,
              opacity: byWords ? 0 : 1,
              duration: 0.9,
              ease: EASE,
              stagger: byWords ? 0.04 : 0.08,
              delay,
              scrollTrigger: onScroll ? { trigger: el, start: "top 88%", once: true } : undefined,
            });
          },
        });
      });
    });
  };

  // =============================================
  //  [14] initImageReveal
  //  <div class="img-frame img-reveal"><img …></div> — wipe in once, image settles from 1.1
  // =============================================
  const initImageReveal = () => {
    if (!hasGsap || reduceMotion) return;
    document.querySelectorAll(".img-reveal").forEach((frame) => {
      const img = frame.querySelector("img");
      const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 85%", once: true } });
      tl.fromTo(frame, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut" });
      if (img) tl.from(img, { scale: 1.1, duration: 1.4, ease: EASE, clearProps: "transform" }, 0);
    });
  };

  // =============================================
  //  [15] initStackingCards
  //  .stack-cards > .stack-item — cards pin and scale down while the next one arrives (≥992px)
  // =============================================
  const initStackingCards = () => {
    if (!hasGsap || reduceMotion) return;
    const wrappers = document.querySelectorAll(".stack-cards");
    if (!wrappers.length) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 992px)", () => {
      wrappers.forEach((wrap) => {
        const items = wrap.querySelectorAll(".stack-item");
        items.forEach((item, index) => {
          if (index === items.length - 1) return;
          gsap.to(item, {
            scale: 0.92,
            opacity: 0.6,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 15%",
              endTrigger: wrap,
              end: "bottom 85%",
              scrub: 1,
            },
          });
        });
      });
    });
  };

  // =============================================
  //  [16] initParallax
  //  <div class="img-frame"><img class="parallax" data-speed="0.08" …></div>
  //  Images inside a frame only, ≤ 10% travel. Never on decoration.
  // =============================================
  const initParallax = () => {
    if (!hasGsap || reduceMotion) return;
    document.querySelectorAll(".parallax").forEach((el) => {
      const speed = Math.min(parseFloat(el.getAttribute("data-speed")) || 0.08, 0.1);
      gsap.fromTo(
        el,
        { yPercent: -100 * speed, scale: 1 + speed * 2 },
        {
          yPercent: 100 * speed,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
  };

  // =============================================
  //  [17] initPreloader -> runPageAnimations
  // =============================================
  const runPageAnimations = () => {
    initFadeAnim();
    runSplitAnimations();
    counterUp();
    initImageReveal();
    initStackingCards();
    initParallax();
    if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
  };

  // =============================================
  //  [18] initIcons
  //  Lucide icon set: <i data-lucide="arrow-right"></i> → inline SVG. (Font Awesome / Remix need no JS.)
  // =============================================
  const initIcons = () => {
    if (typeof lucide === "undefined") return;
    lucide.createIcons({ attrs: { "stroke-width": 1.75, "aria-hidden": "true" } });
  };
  initIcons();

  // =============================================
  //  [19] initButtonEffects
  //  .btn-circle > .btn-dot   fill grows from where the pointer entered / leaves where it exits
  //  [data-magnetic="0.25"] > .magnetic-item   item follows the pointer (strength = share of its size)
  //  Fine pointers only; nothing under reduced motion.
  // =============================================
  const initButtonEffects = () => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    document.querySelectorAll(".btn-circle").forEach((btn) => {
      const dot = btn.querySelector(".btn-dot");
      if (!dot) return;
      const place = (event) => {
        const rect = btn.getBoundingClientRect();
        dot.style.left = `${event.clientX - rect.left}px`;
        dot.style.top = `${event.clientY - rect.top}px`;
      };
      btn.addEventListener("pointerenter", place);
      btn.addEventListener("pointerleave", place);
    });

    if (!finePointer || reduceMotion || !hasGsap) return;
    document.querySelectorAll("[data-magnetic]").forEach((wrap) => {
      const item = wrap.querySelector(".magnetic-item") || wrap.firstElementChild;
      if (!item) return;
      const strength = Math.min(parseFloat(wrap.getAttribute("data-magnetic")) || 0.25, 0.4);
      const xTo = gsap.quickTo(item, "x", { duration: 0.4, ease: EASE });
      const yTo = gsap.quickTo(item, "y", { duration: 0.4, ease: EASE });
      wrap.addEventListener("pointermove", (event) => {
        const rect = wrap.getBoundingClientRect();
        xTo((event.clientX - rect.left - rect.width / 2) * strength);
        yTo((event.clientY - rect.top - rect.height / 2) * strength);
      });
      wrap.addEventListener("pointerleave", () => {
        xTo(0);
        yTo(0);
      });
    });
  };
  initButtonEffects();

  const CHEVRON_SVG =
    '<svg class="select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  // =============================================
  //  [20] initCustomSelects
  //  <select class="custom-select" id="guests" name="guests" required>
  //    <option value="">Choose party size</option> … </select>
  //  WAI-ARIA "select-only combobox": focus stays on the trigger (role=combobox), the open
  //  option is announced through aria-activedescendant. The native select stays in the DOM
  //  (hidden) so submit, reset and validation keep working.
  //  Keys: ↓/↑/Enter/Space/Alt+↓ open · ↑/↓ Home End PageUp PageDown move · type-ahead ·
  //  Enter/Space/Tab choose · Esc closes.
  // =============================================
  const closeAllSelects = (except) => {
    document.querySelectorAll(".select-box.is-open").forEach((box) => {
      if (box !== except) box._close?.();
    });
  };

  const enhanceSelect = (select) => {
    if (select.classList.contains("is-enhanced")) return;
    const uid = select.id || `select-${Math.random().toString(36).slice(2, 8)}`;
    select.id = uid;
    const label = document.querySelector(`label[for="${uid}"]`);
    if (label && !label.id) label.id = `${uid}-label`;

    const box = document.createElement("div");
    box.className = "select-box";
    box.innerHTML =
      `<button type="button" class="select-trigger" id="${uid}-trigger" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${uid}-list"${label ? ` aria-labelledby="${label.id}"` : ""}>` +
      `<span class="select-value"></span>${CHEVRON_SVG}</button>` +
      `<ul class="select-list" role="listbox" id="${uid}-list"${label ? ` aria-labelledby="${label.id}"` : ""} hidden></ul>`;
    select.after(box);
    select.classList.add("is-enhanced");
    select.setAttribute("tabindex", "-1");
    select.setAttribute("aria-hidden", "true");

    const trigger = box.querySelector(".select-trigger");
    const list = box.querySelector(".select-list");
    const valueEl = box.querySelector(".select-value");
    let active = null;
    let typed = "";
    let typedTimer;

    const options = () => [...list.querySelectorAll(".select-option")];
    const enabled = () => options().filter((o) => o.getAttribute("aria-disabled") !== "true");
    const isOpen = () => box.classList.contains("is-open");

    const sync = () => {
      const opt = select.options[select.selectedIndex];
      const isPlaceholder = !opt || opt.value === "";
      valueEl.textContent = opt ? opt.textContent : "";
      valueEl.classList.toggle("is-placeholder", isPlaceholder);
      options().forEach((li) =>
        li.setAttribute("aria-selected", String(!isPlaceholder && li.dataset.index === String(select.selectedIndex))),
      );
      box.classList.toggle("is-invalid", select.classList.contains("is-invalid"));
      trigger.setAttribute("aria-invalid", select.getAttribute("aria-invalid") || "false");
      const described = select.getAttribute("aria-describedby");
      if (described) trigger.setAttribute("aria-describedby", described);
      trigger.disabled = select.disabled;
    };

    const build = () => {
      list.innerHTML = "";
      // a first option with value "" is the placeholder: shown in the trigger, not selectable
      [...select.options].forEach((opt, i) => {
        const li = document.createElement("li");
        li.className = "select-option";
        li.id = `${uid}-opt-${i}`;
        li.setAttribute("role", "option");
        li.dataset.value = opt.value;
        li.dataset.index = String(i);
        li.textContent = opt.textContent;
        if (opt.disabled || (opt.value === "" && i === 0)) li.setAttribute("aria-disabled", "true");
        list.appendChild(li);
      });
      sync();
    };

    const setActive = (li) => {
      options().forEach((o) => o.classList.remove("is-active"));
      active = li || null;
      if (!li) {
        trigger.removeAttribute("aria-activedescendant");
        return;
      }
      li.classList.add("is-active");
      trigger.setAttribute("aria-activedescendant", li.id);
      // keep the active option inside the scrollable list without scrolling the page
      const top = li.offsetTop;
      const bottom = top + li.offsetHeight;
      if (top < list.scrollTop) list.scrollTop = top;
      else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
    };

    const open = () => {
      if (select.disabled || isOpen()) return;
      closeAllSelects(box);
      const rect = trigger.getBoundingClientRect();
      box.classList.toggle("opens-up", window.innerHeight - rect.bottom < 300 && rect.top > 300);
      list.hidden = false;
      box.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      setActive(options().find((o) => o.getAttribute("aria-selected") === "true") || enabled()[0]);
    };
    const close = () => {
      box.classList.remove("is-open");
      list.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      setActive(null);
    };
    box._close = close;

    const choose = (li) => {
      if (!li || li.getAttribute("aria-disabled") === "true") return;
      const changed = select.selectedIndex !== Number(li.dataset.index);
      select.selectedIndex = Number(li.dataset.index);
      if (changed) {
        select.dispatchEvent(new Event("input", { bubbles: true }));
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
      sync();
      close();
    };

    const move = (step) => {
      const items = enabled();
      if (!items.length) return;
      const current = items.indexOf(active);
      setActive(items[Math.min(Math.max(current + step, 0), items.length - 1)]);
    };

    trigger.addEventListener("click", () => (isOpen() ? close() : open()));
    trigger.addEventListener("keydown", (event) => {
      const { key } = event;
      if (!isOpen()) {
        if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
          event.preventDefault();
          open();
        } else if (key.length === 1 && /\S/.test(key)) {
          // type-ahead while closed selects directly, like a native select
          open();
          typed = key.toLowerCase();
          const match = enabled().find((o) => o.textContent.trim().toLowerCase().startsWith(typed));
          if (match) setActive(match);
        }
        return;
      }
      switch (key) {
        case "ArrowDown":
          event.preventDefault();
          if (event.altKey) return;
          move(1);
          break;
        case "ArrowUp":
          event.preventDefault();
          if (event.altKey) return choose(active);
          move(-1);
          break;
        case "PageDown":
          event.preventDefault();
          move(10);
          break;
        case "PageUp":
          event.preventDefault();
          move(-10);
          break;
        case "Home":
          event.preventDefault();
          setActive(enabled()[0]);
          break;
        case "End":
          event.preventDefault();
          setActive(enabled().at(-1));
          break;
        case "Enter":
        case " ":
          event.preventDefault();
          choose(active);
          break;
        case "Tab":
          choose(active);
          break;
        case "Escape":
          event.preventDefault();
          close();
          break;
        default:
          if (key.length === 1) {
            clearTimeout(typedTimer);
            typed += key.toLowerCase();
            typedTimer = setTimeout(() => (typed = ""), 600);
            const match = enabled().find((o) => o.textContent.trim().toLowerCase().startsWith(typed));
            if (match) setActive(match);
          }
      }
    });
    trigger.addEventListener("blur", (event) => {
      // clicking an option keeps focus logic simple: mousedown on the list is prevented below
      if (isOpen() && !box.contains(event.relatedTarget)) close();
    });
    list.addEventListener("mousedown", (event) => event.preventDefault()); // keep focus on the trigger
    list.addEventListener("click", (event) => choose(event.target.closest(".select-option")));
    list.addEventListener("mousemove", (event) => {
      const li = event.target.closest(".select-option");
      if (li && li !== active && li.getAttribute("aria-disabled") !== "true") setActive(li);
    });
    if (label) {
      label.addEventListener("click", (event) => {
        event.preventDefault();
        trigger.focus();
      });
    }

    // stay in sync with code changes, validation state and form reset
    select.addEventListener("change", sync);
    new MutationObserver(sync).observe(select, {
      attributes: true,
      attributeFilter: ["class", "aria-invalid", "aria-describedby", "disabled"],
    });
    new MutationObserver(build).observe(select, { childList: true });
    select.form?.addEventListener("reset", () => setTimeout(sync, 0));
    build();
  };

  const initCustomSelects = () => {
    document.querySelectorAll("select.custom-select").forEach(enhanceSelect);
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".select-box")) closeAllSelects();
    });
  };
  initCustomSelects();

  // =============================================
  //  [21] initDatePickers
  //  <input class="form-control" id="date" name="date" data-datepicker data-min="today"
  //         data-max="+90" data-disable-days="1" data-week-start="1" required>
  //  Visible input shows "Sat, 14 Mar 2027"; a hidden input with the same name submits 2027-03-14.
  //  Keyboard in the grid: arrows ±1 day / ±1 week, PageUp/PageDown month, Home/End week, Enter/Space pick, Esc close.
  // =============================================
  const pad = (n) => String(n).padStart(2, "0");
  const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fromISO = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
  };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const today = () => {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  };
  const parseLimit = (value) => {
    if (!value) return null;
    if (value === "today") return today();
    if (/^[+-]\d+$/.test(value)) return addDays(today(), Number(value));
    return fromISO(value);
  };
  const ARROW_LEFT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  const ARROW_RIGHT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  const CALENDAR_SVG = '<svg class="datepicker-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';

  const enhanceDatePicker = (input) => {
    if (input.dataset.enhanced) return;
    input.dataset.enhanced = "true";
    const locale = document.documentElement.lang || "en";
    const min = parseLimit(input.dataset.min);
    const max = parseLimit(input.dataset.max);
    const disabledDays = (input.dataset.disableDays || "").split(",").filter(Boolean).map(Number);
    const weekStart = Number(input.dataset.weekStart ?? 1);
    const fmtDisplay = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const fmtLabel = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const fmtTitle = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
    const fmtDay = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const fmtDayLong = new Intl.DateTimeFormat(locale, { weekday: "long" });

    // wrap + hidden ISO field that carries the name
    const wrap = document.createElement("div");
    wrap.className = "datepicker-wrap";
    input.before(wrap);
    wrap.appendChild(input);
    wrap.insertAdjacentHTML("beforeend", CALENDAR_SVG);
    const hidden = document.createElement("input");
    hidden.type = "hidden";
    hidden.name = input.name;
    input.removeAttribute("name");
    wrap.appendChild(hidden);
    // not readonly: readonly fields are skipped by browser validation, so "required" would never fire.
    // Typing is blocked instead; the calendar is the only way to set a value.
    input.autocomplete = "off";
    input.setAttribute("inputmode", "none");
    input.addEventListener("beforeinput", (event) => event.preventDefault());
    input.addEventListener("paste", (event) => event.preventDefault());
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-haspopup", "dialog");
    input.setAttribute("aria-controls", `${input.id}-calendar`);
    input.setAttribute("aria-expanded", "false");

    const pop = document.createElement("div");
    pop.className = "datepicker";
    pop.id = `${input.id}-calendar`;
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "Choose a date");
    pop.hidden = true;
    wrap.appendChild(pop);

    let view = fromISO(input.dataset.value) || min || today();
    view = new Date(view.getFullYear(), view.getMonth(), 1);
    let focusDate = null;

    const isDisabled = (d) => (min && d < min) || (max && d > max) || disabledDays.includes(d.getDay());
    const selected = () => fromISO(hidden.value);
    // quiet = form reset: fire "input" only, so validation ([22] checks on "change") does not
    // flag the freshly emptied field right after a successful submit
    const set = (d, quiet = false) => {
      hidden.value = d ? toISO(d) : "";
      input.value = d ? fmtDisplay.format(d) : "";
      input.dataset.value = hidden.value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      if (!quiet) input.dispatchEvent(new Event("change", { bubbles: true }));
    };

    const render = () => {
      const first = new Date(view.getFullYear(), view.getMonth(), 1);
      const offset = (first.getDay() - weekStart + 7) % 7;
      const start = addDays(first, -offset);
      const sel = selected();
      const now = today();
      const prevDisabled = min && new Date(view.getFullYear(), view.getMonth(), 0) < min;
      const nextDisabled = max && new Date(view.getFullYear(), view.getMonth() + 1, 1) > max;
      let head = "";
      for (let i = 0; i < 7; i++) {
        const d = addDays(start, i);
        head += `<th scope="col" abbr="${fmtDayLong.format(d)}">${fmtDay.format(d).slice(0, 2)}</th>`;
      }
      let rows = "";
      for (let w = 0; w < 6; w++) {
        rows += "<tr>";
        for (let i = 0; i < 7; i++) {
          const d = addDays(start, w * 7 + i);
          const iso = toISO(d);
          const isSel = Boolean(sel && toISO(sel) === iso);
          const cls = ["datepicker__day", d.getMonth() !== view.getMonth() ? "is-outside" : "", toISO(d) === toISO(now) ? "is-today" : "", isSel ? "is-selected" : ""].filter(Boolean).join(" ");
          rows += `<td role="gridcell" aria-selected="${isSel}"><button type="button" class="${cls}" data-date="${iso}" tabindex="-1" aria-label="${fmtLabel.format(d)}"${isDisabled(d) ? " disabled" : ""}>${d.getDate()}</button></td>`;
        }
        rows += "</tr>";
      }
      pop.innerHTML = `<div class="datepicker__head"><button type="button" class="datepicker__nav" data-step="-1" aria-label="Previous month"${prevDisabled ? " disabled" : ""}>${ARROW_LEFT}</button><span class="datepicker__title" aria-live="polite">${fmtTitle.format(view)}</span><button type="button" class="datepicker__nav" data-step="1" aria-label="Next month"${nextDisabled ? " disabled" : ""}>${ARROW_RIGHT}</button></div><table class="datepicker__grid" role="grid"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table><div class="datepicker__foot"><button type="button" data-action="today">Today</button><button type="button" data-action="clear">Clear</button></div>`;
      const target = focusDate && pop.querySelector(`[data-date="${toISO(focusDate)}"]:not(:disabled)`);
      const fallback = pop.querySelector(".datepicker__day.is-selected:not(:disabled)") || pop.querySelector(".datepicker__day:not(.is-outside):not(:disabled)");
      const tabStop = target || fallback;
      if (tabStop) tabStop.tabIndex = 0;
      return tabStop;
    };

    const open = () => {
      document.querySelectorAll(".datepicker.is-open").forEach((p) => p !== pop && p._close?.());
      closeAllSelects();
      const sel = selected();
      if (sel) view = new Date(sel.getFullYear(), sel.getMonth(), 1);
      focusDate = sel || (min && min > today() ? min : today());
      if (focusDate.getMonth() !== view.getMonth() || focusDate.getFullYear() !== view.getFullYear()) view = new Date(focusDate.getFullYear(), focusDate.getMonth(), 1);
      const rect = input.getBoundingClientRect();
      pop.classList.toggle("opens-up", window.innerHeight - rect.bottom < 380 && rect.top > 380);
      pop.hidden = false;
      pop.classList.add("is-open"); // synchronous, so the focus below lands on a visible day
      const stop = render();
      input.setAttribute("aria-expanded", "true");
      stop?.focus({ preventScroll: true });
    };
    const close = (focusInput = true) => {
      pop.classList.remove("is-open");
      pop.hidden = true;
      input.setAttribute("aria-expanded", "false");
      if (focusInput) input.focus({ preventScroll: true });
    };
    pop._close = () => close(false);

    const moveFocus = (d) => {
      focusDate = d;
      if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) view = new Date(d.getFullYear(), d.getMonth(), 1);
      const btn = render();
      const exact = pop.querySelector(`[data-date="${toISO(d)}"]`);
      (exact && !exact.disabled ? exact : btn)?.focus({ preventScroll: true });
      if (exact && !exact.disabled) {
        pop.querySelectorAll(".datepicker__day").forEach((b) => (b.tabIndex = -1));
        exact.tabIndex = 0;
      }
    };

    input.addEventListener("click", () => (pop.hidden ? open() : close()));
    input.addEventListener("keydown", (event) => {
      if (["ArrowDown", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        open();
      }
      if (event.key === "Escape" && !pop.hidden) close();
      if (event.key === "Backspace" || event.key === "Delete") {
        event.preventDefault();
        if (hidden.value) set(null);
      }
    });
    pop.addEventListener("click", (event) => {
      const nav = event.target.closest(".datepicker__nav");
      const day = event.target.closest(".datepicker__day");
      const action = event.target.closest("[data-action]")?.dataset.action;
      if (nav) {
        view = new Date(view.getFullYear(), view.getMonth() + Number(nav.dataset.step), 1);
        focusDate = null;
        render();
        pop.querySelector(`.datepicker__nav[data-step="${nav.dataset.step}"]`)?.focus();
      } else if (day && !day.disabled) {
        set(fromISO(day.dataset.date));
        close();
      } else if (action === "today" && !isDisabled(today())) {
        set(today());
        close();
      } else if (action === "clear") {
        set(null);
        close();
      }
    });
    pop.addEventListener("keydown", (event) => {
      const day = event.target.closest(".datepicker__day");
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (!day) return;
      const d = fromISO(day.dataset.date);
      if ((event.key === "Enter" || event.key === " ") && !day.disabled) {
        event.preventDefault();
        set(d);
        close();
        return;
      }
      const keys = {
        ArrowLeft: () => addDays(d, -1),
        ArrowRight: () => addDays(d, 1),
        ArrowUp: () => addDays(d, -7),
        ArrowDown: () => addDays(d, 7),
        PageUp: () => new Date(d.getFullYear(), d.getMonth() - 1, d.getDate()),
        PageDown: () => new Date(d.getFullYear(), d.getMonth() + 1, d.getDate()),
        Home: () => addDays(d, -((d.getDay() - weekStart + 7) % 7)),
        End: () => addDays(d, 6 - ((d.getDay() - weekStart + 7) % 7)),
      };
      if (keys[event.key]) {
        event.preventDefault();
        moveFocus(keys[event.key]());
      }
    });
    document.addEventListener("click", (event) => {
      if (!pop.hidden && !wrap.contains(event.target)) close(false);
    });
    input.form?.addEventListener("reset", () => setTimeout(() => set(null, true), 0));

    if (input.dataset.value) set(fromISO(input.dataset.value));
  };

  const initDatePickers = () => {
    document.querySelectorAll("input[data-datepicker]").forEach(enhanceDatePicker);
  };
  initDatePickers();

  // =============================================
  //  [22] initFormValidation
  //  <form novalidate data-validate data-success="We'll confirm by email within the hour">
  //    each field: .form-field > label + control + <p class="field-error" id="x-error"></p>
  //    one <p class="form-status" role="status"></p> at the end
  //  Required / email / pattern / minlength via the browser's constraint rules; messages from
  //  data-error on the control, else a sentence built from the label. No backend: demo success.
  // =============================================
  const initFormValidation = () => {
    document.querySelectorAll("form[data-validate]").forEach((form) => {
      const status = form.querySelector(".form-status");
      const controls = () => [...form.querySelectorAll("input:not([type=hidden]), select, textarea")].filter((c) => !c.disabled);
      const labelOf = (c) => form.querySelector(`label[for="${c.id}"]`)?.textContent.replace(/\(optional\)/i, "").trim() || c.name || "This field";
      const errorEl = (c) => c.closest(".form-field")?.querySelector(".field-error");

      const message = (c) => {
        if (c.dataset.error) return c.dataset.error;
        if (c.validity.valueMissing) return `${labelOf(c)} is required`;
        if (c.validity.typeMismatch && c.type === "email") return "Enter an email address like name@example.com";
        if (c.validity.tooShort) return `${labelOf(c)} needs at least ${c.minLength} characters`;
        if (c.validity.patternMismatch) return c.title || `Check the ${labelOf(c).toLowerCase()} format`;
        return c.validationMessage;
      };
      const check = (c) => {
        const ok = c.checkValidity();
        c.classList.toggle("is-invalid", !ok);
        c.setAttribute("aria-invalid", String(!ok));
        const err = errorEl(c);
        if (err) {
          if (!err.id) err.id = `${c.id || c.name}-error`;
          err.textContent = ok ? "" : message(c);
          const described = new Set((c.getAttribute("aria-describedby") || "").split(" ").filter(Boolean));
          described.add(err.id);
          c.setAttribute("aria-describedby", [...described].join(" "));
        }
        return ok;
      };
      const focusTarget = (c) => (c.classList.contains("is-enhanced") ? c.nextElementSibling?.querySelector(".select-trigger") : c);

      controls().forEach((c) => {
        const evt = c.tagName === "SELECT" || c.dataset.datepicker !== undefined ? "change" : "blur";
        c.addEventListener(evt, () => check(c));
        c.addEventListener("input", () => c.classList.contains("is-invalid") && check(c));
      });

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const invalid = controls().filter((c) => !check(c));
        if (status) {
          status.className = "form-status";
          status.textContent = "";
        }
        if (invalid.length) {
          focusTarget(invalid[0])?.focus();
          if (status) {
            status.classList.add("is-error");
            status.textContent = `Please check ${invalid.length === 1 ? "1 field" : `${invalid.length} fields`}: ${invalid.map(labelOf).join(", ")}`;
          }
          return;
        }
        const button = form.querySelector('[type="submit"]');
        button?.classList.add("is-busy");
        button?.setAttribute("aria-busy", "true");
        // No backend in a template: simulate the request
        setTimeout(() => {
          button?.classList.remove("is-busy");
          button?.removeAttribute("aria-busy");
          form.reset();
          controls().forEach((c) => {
            c.classList.remove("is-invalid");
            c.removeAttribute("aria-invalid");
            const err = errorEl(c);
            if (err) err.textContent = "";
          });
          if (status) {
            status.classList.add("is-success");
            status.textContent = form.dataset.success || "Thanks — your message is on its way";
          }
        }, 700);
      });
    });
  };
  initFormValidation();

  window.addEventListener("load", () => {
    const preloader = document.querySelector(".preloader");
    if (!preloader) {
      runPageAnimations();
      return;
    }
    if (!hasGsap || reduceMotion) {
      preloader.remove();
      runPageAnimations();
      return;
    }
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      preloader.remove();
      runPageAnimations();
    };
    gsap.to(preloader, { opacity: 0, duration: 0.5, delay: 0.2, ease: "power2.out", onComplete: finish });
    // fallback: GSAP's ticker pauses in background tabs — never leave the preloader up
    setTimeout(finish, 1200);
  });
})(jQuery);
