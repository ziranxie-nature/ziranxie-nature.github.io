(() => {
  const isZh = document.documentElement.lang.startsWith("zh");
  const rootPrefix = isZh ? "../" : "";
  const typePrefix = rootPrefix + "assets/types/";

  // 1. Partner Pokémon switcher
  const partners = isZh
    ? [
        { icon: "electric.svg", alt: "电属性", text: "搭档：皮卡丘 · Lv. 26", bg: "#fffbeb", border: "#fde68a", color: "#92400e" },
        { icon: "grass.svg", alt: "草属性", text: "搭档：妙蛙种子 · 智慧农业", bg: "#ecfdf5", border: "#a7f3d0", color: "#065f46" },
        { icon: "psychic.svg", alt: "超能力属性", text: "搭档：超梦 · 视觉感知", bg: "#f5f3ff", border: "#ddd6fe", color: "#5b21b6" },
        { icon: "fire.svg", alt: "火属性", text: "搭档：小火龙 · 科研冲刺", bg: "#fef2f2", border: "#fecaca", color: "#991b1b" }
      ]
    : [
        { icon: "electric.svg", alt: "Electric", text: "Partner: Pikachu · Lv. 26", bg: "#fffbeb", border: "#fde68a", color: "#92400e" },
        { icon: "grass.svg", alt: "Grass", text: "Partner: Bulbasaur · Smart Agri", bg: "#ecfdf5", border: "#a7f3d0", color: "#065f46" },
        { icon: "psychic.svg", alt: "Psychic", text: "Partner: Mewtwo · Vision AI", bg: "#f5f3ff", border: "#ddd6fe", color: "#5b21b6" },
        { icon: "fire.svg", alt: "Fire", text: "Partner: Charmander · Research", bg: "#fef2f2", border: "#fecaca", color: "#991b1b" }
      ];

  const companionBtn = document.getElementById("companion-btn");
  const companionIcon = document.getElementById("companion-icon");
  const companionText = document.getElementById("companion-text");

  if (companionBtn && companionIcon && companionText) {
    let pIdx = 0;
    companionBtn.addEventListener("click", () => {
      pIdx = (pIdx + 1) % partners.length;
      const p = partners[pIdx];
      companionIcon.src = typePrefix + p.icon;
      companionIcon.alt = p.alt;
      companionText.textContent = p.text;
      companionBtn.style.background = p.bg;
      companionBtn.style.borderColor = p.border;
      companionBtn.style.color = p.color;
    });
  }

  // 2. Holo Rarities (Random on load + Left-click card to switch with animation)
  const rarities = isZh
    ? [
        { id: "holo", label: "✨ 经典闪" },
        { id: "cosmos", label: "🌌 宇宙闪" },
        { id: "rainbow", label: "🌈 彩虹闪" },
        { id: "gold", label: "👑 金卡" },
        { id: "radiant", label: "💎 光辉闪" }
      ]
    : [
        { id: "holo", label: "✨ Regular Holo" },
        { id: "cosmos", label: "🌌 Cosmos Holo" },
        { id: "rainbow", label: "🌈 Rainbow" },
        { id: "gold", label: "👑 Gold Secret" },
        { id: "radiant", label: "💎 Radiant" }
      ];

  const scene = document.getElementById("holo-scene");
  const card = document.getElementById("holo-card");
  const holoLabel = document.getElementById("holo-effect-label");

  let rarityIdx = Math.floor(Math.random() * rarities.length);

  const applyRarity = (idx, animate) => {
    if (!card) return;
    const r = rarities[idx];
    if (animate) {
      card.classList.remove("holo-switching");
      void card.offsetWidth; // trigger reflow for replayable animation
      card.classList.add("holo-switching");
      setTimeout(() => {
        card.setAttribute("data-rarity", r.id);
        if (holoLabel) holoLabel.textContent = r.label;
      }, 170);
      setTimeout(() => {
        card.classList.remove("holo-switching");
      }, 500);
    } else {
      card.setAttribute("data-rarity", r.id);
      if (holoLabel) holoLabel.textContent = r.label;
    }
  };

  applyRarity(rarityIdx, false);

  if (card) {
    card.addEventListener("click", (e) => {
      if (e.button !== 0) return;
      rarityIdx = (rarityIdx + 1) % rarities.length;
      applyRarity(rarityIdx, true);
    });
  }

  // 3. 3D Pointer Tilt Physics
  if (scene && card) {
    const updateCardFromPointer = (clientX, clientY) => {
      const rect = card.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      const px = (x * 100).toFixed(2);
      const py = (y * 100).toFixed(2);
      const rotX = ((x - 0.5) * 26).toFixed(2);
      const rotY = ((0.5 - y) * 26).toFixed(2);
      const bgX = (25 + x * 50).toFixed(2);
      const bgY = (25 + y * 50).toFixed(2);

      scene.style.setProperty("--pointer-x", `${px}%`);
      scene.style.setProperty("--pointer-y", `${py}%`);
      scene.style.setProperty("--rotate-x", `${rotX}deg`);
      scene.style.setProperty("--rotate-y", `${rotY}deg`);
      scene.style.setProperty("--bg-x", `${bgX}%`);
      scene.style.setProperty("--bg-y", `${bgY}%`);
      scene.style.setProperty("--card-opacity", "1");
    };

    const resetCard = () => {
      card.classList.remove("interacting");
      scene.style.setProperty("--pointer-x", "50%");
      scene.style.setProperty("--pointer-y", "50%");
      scene.style.setProperty("--rotate-x", "0deg");
      scene.style.setProperty("--rotate-y", "0deg");
      scene.style.setProperty("--bg-x", "50%");
      scene.style.setProperty("--bg-y", "50%");
      scene.style.setProperty("--card-opacity", "0");
    };

    card.addEventListener("pointerenter", () => {
      card.classList.add("interacting");
    });

    card.addEventListener("pointermove", (e) => {
      card.classList.add("interacting");
      updateCardFromPointer(e.clientX, e.clientY);
    });

    card.addEventListener("pointerleave", resetCard);
    card.addEventListener("pointercancel", resetCard);
  }

  // 4. Multi-Card Deck Switcher (FGO Mooncell style)
  // Put exported pokecardmaker.net PNGs at assets/cards/card1.png, card2.png, card3.png
  // OR put photos at assets/photo.jpg, assets/photo2.jpg, assets/photo3.jpg
  const cardDeck = isZh
    ? [
        {
          fullCardPng: rootPrefix + "assets/cards/08-14-ziran-xie.jpg",
          photo: rootPrefix + "assets/photo.jpg",
          stage: "博士",
          hp: "HP 260",
          typeIcon: "electric.svg",
          caption: "2026–至今 · 澳门科技大学 (MUST)",
          rarityMark: "★ SSR"
        },
        {
          fullCardPng: rootPrefix + "assets/cards/08-14-ziran-xie.jpg",
          photo: rootPrefix + "assets/photo2.jpg",
          stage: "硕士",
          hp: "HP 220",
          typeIcon: "grass.svg",
          caption: "2022–2025 · 华南农业大学 (SCAU)",
          rarityMark: "★ SR"
        },
        {
          fullCardPng: rootPrefix + "assets/cards/08-14-ziran-xie.jpg",
          photo: rootPrefix + "assets/photo3.jpg",
          stage: "学士",
          hp: "HP 180",
          typeIcon: "psychic.svg",
          caption: "2018–2022 · 北京科技大学 (USTB)",
          rarityMark: "★ R"
        }
      ]
    : [
        {
          fullCardPng: rootPrefix + "assets/cards/08-14-ziran-xie.jpg",
          photo: rootPrefix + "assets/photo.jpg",
          stage: "Ph.D.",
          hp: "HP 260",
          typeIcon: "electric.svg",
          caption: "2026–Present · MUST · Ph.D. Student",
          rarityMark: "★ SSR"
        },
        {
          fullCardPng: rootPrefix + "assets/cards/08-14-ziran-xie.jpg",
          photo: rootPrefix + "assets/photo2.jpg",
          stage: "M.Eng.",
          hp: "HP 220",
          typeIcon: "grass.svg",
          caption: "2022–2025 · SCAU · Optical Eng.",
          rarityMark: "★ SR"
        },
        {
          fullCardPng: rootPrefix + "assets/cards/08-14-ziran-xie.jpg",
          photo: rootPrefix + "assets/photo3.jpg",
          stage: "B.Eng.",
          hp: "HP 180",
          typeIcon: "psychic.svg",
          caption: "2018–2022 · USTB · CS & Tech",
          rarityMark: "★ R"
        }
      ];

  const prevBtn = document.getElementById("card-prev");
  const nextBtn = document.getElementById("card-next");
  const stageLabel = document.getElementById("card-stage-label");
  const fullCardImg = document.getElementById("full-card-png");
  const fallbackInner = document.getElementById("fallback-card-inner");
  const tStage = document.getElementById("tcard-stage");
  const tHp = document.getElementById("tcard-hp");
  const tArt = document.getElementById("tcard-art-img");
  const tCaption = document.getElementById("tcard-caption");
  const tRarity = document.getElementById("tcard-rarity-mark");

  let cardIdx = 0;

  const renderCardFace = (idx, animate) => {
    const item = cardDeck[idx];
    if (animate && card) {
      card.classList.remove("deck-swapping");
      void card.offsetWidth;
      card.classList.add("deck-swapping");
    }

    if (stageLabel) {
      stageLabel.textContent = isZh
        ? `卡面 ${idx + 1} / ${cardDeck.length}`
        : `Card ${idx + 1} / ${cardDeck.length}`;
    }

    // Update fallback HTML card fields
    if (tStage) tStage.textContent = item.stage;
    if (tHp) {
      tHp.innerHTML = `${item.hp} <img id="tcard-type-icon" src="${typePrefix}${item.typeIcon}" alt="" />`;
    }
    if (tCaption) tCaption.textContent = item.caption;
    if (tRarity) tRarity.textContent = item.rarityMark;
    if (tArt) {
      tArt.onerror = () => {
        tArt.onerror = null;
        tArt.src = rootPrefix + "assets/avatar-placeholder.svg";
      };
      tArt.src = item.photo;
    }

    // Check if full-card image exists; if yes, show it and keep fallback hidden!
    if (fullCardImg && fallbackInner) {
      fullCardImg.onload = () => {
        fullCardImg.hidden = false;
        fallbackInner.hidden = true;
      };
      fullCardImg.onerror = () => {
        fullCardImg.hidden = true;
        fallbackInner.hidden = false;
      };
      fullCardImg.src = item.fullCardPng;
    }
  };

  renderCardFace(cardIdx, false);

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      cardIdx = (cardIdx - 1 + cardDeck.length) % cardDeck.length;
      renderCardFace(cardIdx, true);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      cardIdx = (cardIdx + 1) % cardDeck.length;
      renderCardFace(cardIdx, true);
    });
  }

  // 5. Active Menu Tab Sliding Indicator (Pokémon Bag / Menu Cursor)
  const navContainer = document.querySelector(".nav-links");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  if (navContainer && navLinks.length) {
    const slider = document.createElement("span");
    slider.className = "nav-slider";
    slider.setAttribute("aria-hidden", "true");
    navContainer.insertBefore(slider, navContainer.firstChild);

    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const moveSliderTo = (linkEl) => {
      if (!linkEl) return;
      slider.style.width = `${linkEl.offsetWidth}px`;
      slider.style.height = `${linkEl.offsetHeight}px`;
      slider.style.transform = `translate3d(${linkEl.offsetLeft}px, ${linkEl.offsetTop}px, 0)`;

      // On mobile horizontal swipe tray, auto-center the active tab
      if (window.innerWidth <= 768) {
        const targetScroll = linkEl.offsetLeft - (navContainer.clientWidth - linkEl.offsetWidth) / 2;
        navContainer.scrollTo({ left: Math.max(0, targetScroll), behavior: "smooth" });
      }
    };

    let activeId = "about";
    let scrollLockUntil = 0;

    const setActiveLink = (id) => {
      if (id === activeId && slider.style.width) return;
      activeId = id;
      let activeEl = null;
      navLinks.forEach((a) => {
        const isMatch = a.getAttribute("href") === `#${id}`;
        a.classList.toggle("active", isMatch);
        if (isMatch) activeEl = a;
      });
      if (activeEl) moveSliderTo(activeEl);
    };

    setActiveLink("about");

    navLinks.forEach((a) => {
      a.addEventListener("click", () => {
        const id = a.getAttribute("href").slice(1);
        scrollLockUntil = performance.now() + 750;
        setActiveLink(id);
      });
    });

    const onScroll = () => {
      if (performance.now() < scrollLockUntil) return;
      let currentId = "about";
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= 140) {
          currentId = sec.id;
        }
      }
      setActiveLink(currentId);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", () => {
      scrollLockUntil = 0;
    }, { passive: true });
    window.addEventListener("resize", () => {
      const current = navLinks.find((a) => a.classList.contains("active")) || navLinks[0];
      moveSliderTo(current);
    });
  }

  // 6. Research Dex Frame Switcher (Classic Pokédex vs Rotom Phone)
  const dexShell = document.getElementById("dex-shell");
  const dexModeBtns = document.querySelectorAll(".dex-mode-btn");
  if (dexShell && dexModeBtns.length) {
    dexModeBtns.forEach((mBtn) => {
      mBtn.addEventListener("click", () => {
        const mode = mBtn.getAttribute("data-dex-mode");
        if (!mode) return;
        dexShell.setAttribute("data-frame", mode);
        dexModeBtns.forEach((b) => b.classList.remove("active"));
        mBtn.classList.add("active");
      });
    });
  }
})();
