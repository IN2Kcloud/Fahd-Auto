// Showroom Ignition Preloader Choreography
  const preloader = document.getElementById('preloader');
  const rpmArc = document.getElementById('rpmArc');
  const loaderPercent = document.getElementById('loaderPercent');
  const loaderRpm = document.getElementById('loaderRpm');
  const loaderBarFill = document.getElementById('loaderBarFill');
  const chk1 = document.getElementById('chk1');
  const chk2 = document.getElementById('chk2');
  const chk3 = document.getElementById('chk3');

  document.body.classList.add('is-loading');

  function runEntranceAnimation() {
    document.body.classList.remove('is-loading');
    if (!window.gsap) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.top-nav', {
      y: -16,
      opacity: 0,
      duration: 0.55,
    })
      .from(
        '.portfolio-card',
        {
          y: 24,
          opacity: 0,
          duration: 0.8,
        },
        '-=0.35'
      )
      .from(
        '.discipline-text',
        {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.09,
        },
        '-=0.45'
      )
      .from(
        '.bio-copy, .diamond-divider',
        {
          y: 10,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
        },
        '-=0.4'
      )
      .from(
        '.wordmark',
        {
          y: 22,
          opacity: 0,
          duration: 0.7,
        },
        '-=0.45'
      );
  }

  function startBootSequence() {
    if (!preloader || !window.gsap) {
      if (preloader) preloader.remove();
      runEntranceAnimation();
      return;
    }

    const totalLen = rpmArc ? rpmArc.getTotalLength() : 283;
    if (rpmArc) {
      gsap.set(rpmArc, { strokeDasharray: totalLen, strokeDashoffset: totalLen });
    }

    const prog = { val: 0 };

    const bootTl = gsap.timeline({
      onComplete: () => {
        gsap.to(preloader, {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut',
          onStart: () => {
            runEntranceAnimation();
          },
          onComplete: () => {
            preloader.remove();
          },
        });
      },
    });

    bootTl.to(prog, {
      val: 100,
      duration: 3,
      ease: 'power2.inOut',
      onUpdate: () => {
        const p = Math.round(prog.val);
        if (loaderPercent) {
          loaderPercent.textContent = `${String(p).padStart(2, '0')}`;
        }
        if (loaderBarFill) {
          loaderBarFill.style.width = `${p}%`;
        }
        if (rpmArc) {
          rpmArc.style.strokeDashoffset = totalLen - (totalLen * p) / 100;
        }

        const rpm = Math.round(800 + (p / 100) * 6000);
        if (loaderRpm) {
          const phase = p < 35 ? 'IGNITION' : p < 80 ? 'TELEMETRY' : 'FLOOR READY';
          loaderRpm.textContent = `${String(rpm).padStart(4, '0')} RPM // ${phase}`;
        }

        if (p >= 30 && chk1 && !chk1.classList.contains('is-ready')) {
          chk1.classList.add('is-ready');
          chk1.querySelector('.check-state').textContent = 'OK';
        }
        if (p >= 65 && chk2 && !chk2.classList.contains('is-ready')) {
          chk2.classList.add('is-ready');
          chk2.querySelector('.check-state').textContent = 'OK';
        }
        if (p >= 92 && chk3 && !chk3.classList.contains('is-ready')) {
          chk3.classList.add('is-ready');
          chk3.querySelector('.check-state').textContent = 'OK';
        }
      },
    });
  }

  // Wait briefly for initial video metadata or window load, capped so slow connections don't stall
  const initialVideoReady = new Promise((resolve) => {
    if (!innerVideoA || innerVideoA.readyState >= 2) {
      resolve();
      return;
    }
    const onReady = () => resolve();
    innerVideoA.addEventListener('loadeddata', onReady, { once: true });
    innerVideoA.addEventListener('error', onReady, { once: true });
    setTimeout(onReady, 900);
  });

  initialVideoReady.then(() => {
    startBootSequence();
  });

document.addEventListener('DOMContentLoaded', () => {
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

// ========== VIDEO FORCE PLAY ========== //
document.addEventListener("DOMContentLoaded", () => {
  const videos = document.querySelectorAll("video");
  videos.forEach(vid => {
    vid.muted = true; // Desktop browsers almost require this for autoplay
    vid.setAttribute('preload', 'metadata'); // Don't choke the network immediately
    // Delay play by 500ms to let the Canvas/GSAP settle
    setTimeout(() => {
      vid.play().catch(err => console.log("Autoplay blocked", err));
    }, 500);
  });
});
  
  const navButtons = document.querySelectorAll('.nav-link');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerClose = document.getElementById('drawerClose');
  const drawerTag = document.getElementById('drawerTag');
  const panels = {
    about: document.getElementById('panel-about'),
    works: document.getElementById('panel-works'),
    contact: document.getElementById('panel-contact'),
  };

  // Video & Parallax Stacks
  const innerMedia = document.getElementById('innerMedia');
  const outerMedia = document.getElementById('outerMedia');
  const innerVideoA = document.getElementById('innerVideoA');
  const innerVideoB = document.getElementById('innerVideoB');
  const outerVideoA = document.getElementById('outerVideoA');
  const outerVideoB = document.getElementById('outerVideoB');

  const copyButtons = document.querySelectorAll('.copy-btn');
  const ambientScrollHint = document.getElementById('ambientScrollHint');
  const motionToggleBtn = document.getElementById('motionToggleBtn');
  const setifClockEl = document.getElementById('setifClock');

  // Dynamic Stage Elements
  const line1El = document.getElementById('line1');
  const line2El = document.getElementById('line2');
  const line3El = document.getElementById('line3');
  const bioCopyEl = document.getElementById('bioCopy');
  const wordmarkEl = document.getElementById('cardWordmark');
  const chapterIndexEl = document.getElementById('chapterIndex');
  const chapterFillEl = document.getElementById('chapterFill');
  const chapterDots = document.querySelectorAll('.chapter-dot');
  const segments = document.querySelectorAll('.scroll-segment');

  // Dual-Layer Marquee Elements
  const marqueeContainer = document.querySelector('.card-marquee');
  const layerA = document.getElementById('marqueeLayerA');
  const layerB = document.getElementById('marqueeLayerB');
  const trackA = layerA.querySelector('.marquee-track');
  const trackB = layerB.querySelector('.marquee-track');

  // 4 Showroom Chapters (Replace video URLs with local Fahd Auto MP4 loops)
  const chapters = [
    {
      indexLabel: '01 / 04',
      video: './assets/BMW.mp4',
      poster: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=85',
      lines: ['PRESTIGE AUTOMOBILES', 'BESPOKE IMPORT & SOURCING', 'SÉTIF — ALGERIA'],
      bio: 'Positioned on RN 28 in Aïn Sfiha, Sétif, Fahd Auto curates Algeria’s finest selection of luxury SUVs, high-performance flagships, and zero-kilometer international imports. Combining direct global sourcing with rigorous vehicle inspection and transparent documentation, the showroom delivers a private, collector-grade acquisition experience across all 58 wilayas.',
      wordmark: 'FAHD AUTO',
      marquee: [
        'FAHD AUTO®',
        'LUXURY & PRESTIGE IMPORTS',
        'RN 28 — AÏN SFIHA, SÉTIF',
        'BESPOKE SOURCING & DELIVERY',
        '0 KM & COLLECTOR ALLOCATIONS',
        'ALGERIA — 58 WILAYAS',
      ],
    },
    {
      indexLabel: '02 / 04',
      video: './assets/Audi.mp4',
      poster: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=85',
      lines: ['GLOBAL ACQUISITION', 'DIRECT GCC & EUROPEAN ALLOCATIONS', 'TAILORED SPECIFICATIONS'],
      bio: 'Every vehicle entering our Sétif floor is sourced directly through verified international channels. From factory-new zero-kilometer builds to rare collector trims, our acquisition specialists match exact client specifications—paint, interior package, and mechanical configuration—before shipment.',
      wordmark: 'ACQUISITION',
      marquee: [
        'DIRECT GCC & EU SOURCING',
        'FACTORY-NEW 0 KM',
        'VERIFIED PROVENANCE',
        'BESPOKE CONFIGURATIONS',
        'FAHD AUTO SÉTIF',
        'COLLECTOR STANDARDS',
      ],
    },
    {
      indexLabel: '03 / 04',
      video: './assets/Ferrari.mp4',
      poster: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1600&q=85',
      lines: ['INSPECTION & HANDOVER', 'CUSTOMS CLEARANCE & REGISTRATION', 'NATIONWIDE DELIVERY'],
      bio: 'We handle every technical and administrative stage with complete transparency. Multi-point diagnostic verification, customs clearance, and Algerian registration dossiers are managed in-house, culminating in private showroom handover or enclosed transport anywhere across the 58 wilayas.',
      wordmark: 'PROVENANCE',
      marquee: [
        'MULTI-POINT DIAGNOSTICS',
        'CUSTOMS & DOSSIER MANAGEMENT',
        'PRIVATE SHOWROOM HANDOVER',
        'ENCLOSED TRANSPORT — 58 WILAYAS',
        'TRANSPARENT DOCUMENTATION',
        'RN 28 AÏN SFIHA',
      ],
    },
    {
      indexLabel: '04 / 04',
      video: './assets/RR.mp4',
      poster: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1600&q=85',
      lines: ['PRIVATE COMMISSIONS', 'GLOBAL SOURCING & LOGISTICS', '0550 20 88 88 — SÉTIF'],
      bio: 'Looking for a specific configuration, trim, or marque not currently on our RN 28 floor? Our acquisition desk coordinates international sourcing, inspection, and delivery directly from Sétif.',
      wordmark: 'SOURCING',
      marquee: [
        'PRIVATE COMMISSIONS',
        'RN 28 AÏN SFIHA, SÉTIF',
        'TEL: 0550 20 88 88',
        'FAHDAUTO19@GMAIL.COM',
        'CUSTOM IMPORT MANDATES',
        'FAHD AUTO®',
      ],
    },
  ];

  let activePanel = null;
  let currentChapterIndex = 0;
  let pointerNormX = 0;
  let pointerNormY = 0;
  let scrollParallaxY = 0;
  let activeVideoSlot = 'A';
  let motionPaused = false;
  let activeMarqueeLayer = layerA;
  let tweenA = null;
  let tweenB = null;

  const panelMeta = {
    about: 'SHOWROOM // 01 — FAHD AUTO SÉTIF',
    works: 'INVENTORY // 02 — CURRENT ALLOCATIONS',
    contact: 'INQUIRIES // 03 — SALES DESK',
  };

  // Live Sétif (Algeria / CET) Clock
  function updateSetifClock() {
    if (!setifClockEl) return;
    try {
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Algiers',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      setifClockEl.textContent = `${formatted} CET`;
    } catch {
      setifClockEl.textContent = 'SÉTIF — CET';
    }
  }
  updateSetifClock();
  setInterval(updateSetifClock, 1000);

  // Set Initial Video Sources
  function setVideoSource(videoEl, chapter) {
    if (!videoEl) return;
    videoEl.poster = chapter.poster;
    if (videoEl.src !== chapter.video) {
      videoEl.src = chapter.video;
      videoEl.load();
    }
    if (!motionPaused) {
      videoEl.play().catch(() => {});
    }
  }

  setVideoSource(innerVideoA, chapters[0]);
  setVideoSource(outerVideoA, chapters[0]);

  function crossfadeVideos(chapter) {
    const incomingInner = activeVideoSlot === 'A' ? innerVideoB : innerVideoA;
    const outgoingInner = activeVideoSlot === 'A' ? innerVideoA : innerVideoB;
    const incomingOuter = activeVideoSlot === 'A' ? outerVideoB : outerVideoA;
    const outgoingOuter = activeVideoSlot === 'A' ? outerVideoA : outerVideoB;

    setVideoSource(incomingInner, chapter);
    setVideoSource(incomingOuter, chapter);

    if (!window.gsap) {
      outgoingInner.style.opacity = '0';
      outgoingOuter.style.opacity = '0';
      incomingInner.style.opacity = '1';
      incomingOuter.style.opacity = '1';
      activeVideoSlot = activeVideoSlot === 'A' ? 'B' : 'A';
      return;
    }

    gsap.killTweensOf([incomingInner, outgoingInner, incomingOuter, outgoingOuter]);
    gsap.fromTo(
      [incomingInner, incomingOuter],
      { opacity: 0 },
      { opacity: 1, duration: 0.55, ease: 'power2.inOut' }
    );
    gsap.to([outgoingInner, outgoingOuter], {
      opacity: 0,
      duration: 0.55,
      ease: 'power2.inOut',
      onComplete: () => {
        outgoingInner.pause();
        outgoingOuter.pause();
      },
    });

    activeVideoSlot = activeVideoSlot === 'A' ? 'B' : 'A';
  }

  // Dual-Layer Marquee Helpers
  function buildMarqueeHtml(items) {
    return items
      .map((label) => `<span>${label}</span><span class="marquee-sep">◆</span>`)
      .join('');
  }

  function startTrackTween(trackEl, existingTween) {
    if (!window.gsap || !trackEl) return existingTween;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return null;

    if (existingTween) existingTween.kill();
    gsap.set(trackEl, { xPercent: 0 });
    return gsap.to(trackEl, {
      xPercent: -50,
      ease: 'none',
      duration: 24,
      repeat: -1,
    });
  }

  function crossfadeMarquee(items) {
    const incomingLayer = activeMarqueeLayer === layerA ? layerB : layerA;
    const outgoingLayer = activeMarqueeLayer;
    const incomingTrack = incomingLayer.querySelector('.marquee-track');
    const contents = incomingTrack.querySelectorAll('.marquee-content');
    const html = buildMarqueeHtml(items);

    contents[0].innerHTML = html;
    contents[1].innerHTML = html;

    if (incomingLayer === layerA) {
      tweenA = startTrackTween(trackA, tweenA);
    } else {
      tweenB = startTrackTween(trackB, tweenB);
    }

    if (!window.gsap) {
      outgoingLayer.style.opacity = '0';
      incomingLayer.style.opacity = '1';
      activeMarqueeLayer = incomingLayer;
      return;
    }

    gsap.killTweensOf([incomingLayer, outgoingLayer]);
    gsap.fromTo(
      incomingLayer,
      { opacity: 0, y: 4 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.inOut' }
    );
    gsap.to(outgoingLayer, {
      opacity: 0,
      y: -4,
      duration: 0.4,
      ease: 'power2.inOut',
    });

    activeMarqueeLayer = incomingLayer;
  }

  tweenA = startTrackTween(trackA, null);

  if (marqueeContainer) {
    marqueeContainer.addEventListener('mouseenter', () => {
      if (!window.gsap) return;
      if (tweenA) gsap.to(tweenA, { timeScale: 0.25, duration: 0.45, ease: 'power2.out' });
      if (tweenB) gsap.to(tweenB, { timeScale: 0.25, duration: 0.45, ease: 'power2.out' });
    });

    marqueeContainer.addEventListener('mouseleave', () => {
      if (!window.gsap) return;
      if (tweenA) gsap.to(tweenA, { timeScale: 1, duration: 0.45, ease: 'power2.out' });
      if (tweenB) gsap.to(tweenB, { timeScale: 1, duration: 0.45, ease: 'power2.out' });
    });
  }

  function updateParallaxTransforms() {
    if (!window.gsap) return;
    gsap.to(innerMedia, {
      x: pointerNormX * -10,
      y: pointerNormY * -7 + scrollParallaxY * 0.45,
      scale: 1.06,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    gsap.to(outerMedia, {
      x: pointerNormX * 14,
      y: pointerNormY * 10 - scrollParallaxY * 0.25,
      scale: 1.15,
      duration: 0.65,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  }

  function applyChapter(nextIndex) {
    const chapter = chapters[nextIndex];
    if (!chapter || nextIndex === currentChapterIndex) return;
    currentChapterIndex = nextIndex;

    if (chapterIndexEl) {
      chapterIndexEl.textContent = chapter.indexLabel;
    }

    chapterDots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === nextIndex);
    });

    if (chapterFillEl && window.gsap) {
      gsap.to(chapterFillEl, {
        height: `${((nextIndex + 1) / chapters.length) * 100}%`,
        duration: 0.35,
        ease: 'power2.out',
      });
    }

    crossfadeVideos(chapter);
    crossfadeMarquee(chapter.marquee);

    if (!window.gsap) {
      line1El.textContent = chapter.lines[0];
      line2El.textContent = chapter.lines[1];
      line3El.textContent = chapter.lines[2];
      bioCopyEl.textContent = chapter.bio;
      wordmarkEl.innerHTML = `${chapter.wordmark}<span class="reg-mark">®</span>`;
      return;
    }

    gsap.to(['#line1', '#line2', '#line3', '#bioCopy'], {
      opacity: 0,
      y: -8,
      duration: 0.2,
      stagger: 0.03,
      ease: 'power2.in',
      onComplete: () => {
        line1El.textContent = chapter.lines[0];
        line2El.textContent = chapter.lines[1];
        line3El.textContent = chapter.lines[2];
        bioCopyEl.textContent = chapter.bio;
        wordmarkEl.innerHTML = `${chapter.wordmark}<span class="reg-mark">®</span>`;

        gsap.fromTo(
          ['#line1', '#line2', '#line3', '#bioCopy'],
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.05,
            ease: 'power3.out',
          }
        );

        gsap.fromTo(
          wordmarkEl,
          { opacity: 0.35, y: 10 },
          { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' }
        );
      },
    });
  }

  // Clickable Chapter Rail Dots
  chapterDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.target);
      const targetSeg = segments[idx];
      if (targetSeg) {
        targetSeg.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Ambient Video Motion Toggle
  if (motionToggleBtn) {
    motionToggleBtn.addEventListener('click', () => {
      motionPaused = !motionPaused;
      motionToggleBtn.textContent = motionPaused ? 'MOTION: PAUSED' : 'MOTION: ACTIVE';
      motionToggleBtn.setAttribute('aria-pressed', String(motionPaused));

      const allVideos = [innerVideoA, innerVideoB, outerVideoA, outerVideoB];
      allVideos.forEach((v) => {
        if (!v) return;
        if (motionPaused) {
          v.pause();
        } else if (v.src) {
          v.play().catch(() => {});
        }
      });
    });
  }

  // ScrollTrigger Chapter Switches & Parallax Scrub
  if (window.gsap && window.ScrollTrigger) {
    segments.forEach((seg, idx) => {
      ScrollTrigger.create({
        trigger: seg,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => applyChapter(idx),
        onEnterBack: () => applyChapter(idx),
      });
    });

    ScrollTrigger.create({
      trigger: '#scrollTrack',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollParallaxY = (self.progress - 0.5) * 48;
        updateParallaxTransforms();
        if (ambientScrollHint) {
          ambientScrollHint.style.opacity = self.progress > 0.08 ? '0' : '1';
        }
      },
    });
  }

  // Initial Entrance Choreography
  if (window.gsap) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.top-nav', {
      y: -16,
      opacity: 0,
      duration: 0.6,
    })
      .from(
        '.portfolio-card',
        {
          y: 24,
          opacity: 0,
          duration: 0.85,
        },
        '-=0.4'
      )
      .from(
        '.discipline-text',
        {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
        },
        '-=0.45'
      )
      .from(
        '.bio-copy, .diamond-divider',
        {
          y: 10,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
        },
        '-=0.4'
      )
      .from(
        '.wordmark',
        {
          y: 22,
          opacity: 0,
          duration: 0.75,
        },
        '-=0.45'
      );
  }

  // Dual-Layer Automotive Parallax on Pointer Move
  window.addEventListener('pointermove', (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pointerNormX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerNormY = (e.clientY / window.innerHeight - 0.5) * 2;
    updateParallaxTransforms();
  });

  // Drawer Navigation Logic
  function openPanel(key) {
    if (activePanel === key) {
      closeDrawer();
      return;
    }

    activePanel = key;
    drawerTag.textContent = panelMeta[key] || 'SHOWROOM';

    Object.entries(panels).forEach(([panelKey, el]) => {
      if (el) el.hidden = panelKey !== key;
    });

    navButtons.forEach((btn) => {
      const isTarget = btn.dataset.panel === key;
      btn.classList.toggle('is-active', isTarget);
      btn.setAttribute('aria-expanded', String(isTarget));
    });

    drawerOverlay.hidden = false;

    if (window.gsap) {
      gsap.fromTo(
        drawerOverlay,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      );
    }
  }

  function closeDrawer() {
    if (!activePanel) return;
    activePanel = null;

    navButtons.forEach((btn) => {
      btn.classList.remove('is-active');
      btn.setAttribute('aria-expanded', 'false');
    });

    if (window.gsap) {
      gsap.to(drawerOverlay, {
        opacity: 0,
        y: -6,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => {
          drawerOverlay.hidden = true;
        },
      });
    } else {
      drawerOverlay.hidden = true;
    }
  }

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => openPanel(btn.dataset.panel));
  });

  drawerClose.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activePanel) {
      closeDrawer();
    }
  });

  // Copy Phone / Email Utility in Inquiries Panel
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.email;
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.textContent;
        btn.textContent = 'COPIED';
        setTimeout(() => {
          btn.textContent = original;
        }, 2000);
      } catch {
        btn.textContent = value;
      }
    });
  });
});
