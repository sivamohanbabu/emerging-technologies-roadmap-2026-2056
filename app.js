document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;

  /* 1. Reading Progress Bar */
  const progressFill = document.getElementById("progress-fill");
  window.addEventListener("scroll", () => {
    if (!progressFill) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressFill.style.width = `${pct}%`;
  }, { passive: true });

  /* 2. Theme Toggle */
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("tech-roadmap-theme") || "dark";
  root.setAttribute("data-theme", savedTheme);
  updateThemeButton(savedTheme);

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("tech-roadmap-theme", next);
    updateThemeButton(next);
  });

  function updateThemeButton(theme) {
    if (!themeBtn) return;
    themeBtn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
  }

  /* 3. Simple vs Architect Mode Toggle */
  const modeButtons = document.querySelectorAll(".mode-btn");
  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const isArch = btn.dataset.mode === "architect";
      document.body.classList.toggle("architect-mode", isArch);
    });
  });

  /* 4. Interactive 2026-2056 Year Scrubber */
  const yearSlider = document.getElementById("year-slider");
  const yearNum = document.getElementById("year-num");
  const yearEra = document.getElementById("year-era");
  const snapAi = document.getElementById("snap-ai");
  const snapCompute = document.getElementById("snap-compute");
  const snapEnergy = document.getElementById("snap-energy");
  const snapBio = document.getElementById("snap-bio");
  const presetBtns = document.querySelectorAll(".preset-btn");

  const milestones = [
    {
      maxYear: 2028,
      era: "Horizon 1 • Commercialization & Infrastructure Crunch",
      ai: "Multi-agent workflows, generative coding, causal world models, and early warehouse humanoids.",
      compute: "Hybrid quantum chemistry sims, confidential TEEs, and urgent post-quantum lattice crypto migration.",
      energy: "Everything-to-Grid EVs, sodium-ion batteries, Direct Lithium Extraction, radiative cooling, and SMR pilots.",
      bio: "Personalized mRNA cancer vaccines, CRISPR base editing, exosome delivery, and precision fermentation."
    },
    {
      maxYear: 2033,
      era: "Horizon 1→2 Transition • Industrial Automation & Security Overhaul",
      ai: "Self-verifying enterprise software and general-purpose robots entering hospitals and construction.",
      compute: "Silicon photonics replacing copper in AI clusters; widespread PQC compliance across finance & gov.",
      energy: "Co-located SMRs powering hyperscale AI data centers; multi-day iron-air & thermal grid storage.",
      bio: "AI-designed de novo protein therapeutics and microbial bio-foundries replacing petrochemical plastics."
    },
    {
      maxYear: 2040,
      era: "Horizon 2 • Systemic Convergence & Scaling",
      ai: "Real-time city & supply-chain digital twins plus tactile eldercare and surgical robots.",
      compute: "Fault-tolerant logical qubits solving catalysis & materials; 6G integrated sensing-and-comms.",
      energy: "First commercial nuclear fusion pilot plants; global direct-to-device satellite-6G mesh.",
      bio: "In-vivo cellular reprogramming, organ-on-chip trials, and non-invasive high-resolution neural wearables."
    },
    {
      maxYear: 2049,
      era: "Horizon 2→3 • Autonomous Discovery & Orbital Industry",
      ai: "Closed-loop scientific discovery engines pairing AI hypothesis with automated robotic labs.",
      compute: "Distributed quantum networks, milliwatt neuromorphic edge chips, and DNA archival storage.",
      energy: "Regional fusion baseload expansion, superconducting transmission, and gigaton carbon removal.",
      bio: "Personalized 3D-bioprinted vascular tissues and lunar in-situ resource utilization (ISRU) habitats."
    },
    {
      maxYear: 2056,
      era: "Horizon 3 • Post-Scarcity Infrastructure & Planetary Engineering",
      ai: "Ambient planetary coordination and autonomous off-world construction fleets.",
      compute: "Post-silicon molecular architectures and bidirectional sensory brain-computer interfaces.",
      energy: "Abundant clean fusion + orbital manufacturing of ultra-pure optics and programmable matter.",
      bio: "Whole-organ bioprinting eliminating waitlists and multi-modal healthspan extension."
    }
  ];

  function updateTimelineYear(yearVal) {
    const y = Number(yearVal);
    if (yearNum) yearNum.textContent = String(y);
    const m = milestones.find((item) => y <= item.maxYear) || milestones[milestones.length - 1];
    if (yearEra) yearEra.textContent = m.era;
    if (snapAi) snapAi.textContent = m.ai;
    if (snapCompute) snapCompute.textContent = m.compute;
    if (snapEnergy) snapEnergy.textContent = m.energy;
    if (snapBio) snapBio.textContent = m.bio;

    presetBtns.forEach((p) => {
      p.classList.toggle("active", Number(p.dataset.year) === y);
    });
  }

  yearSlider?.addEventListener("input", (e) => updateTimelineYear(e.target.value));
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (yearSlider) yearSlider.value = btn.dataset.year;
      updateTimelineYear(btn.dataset.year);
    });
  });
  updateTimelineYear(yearSlider?.value || 2026);

  /* 5. High-Level Design (HLD) Interactive Component Inspector */
  const hldData = {
    "ar-bci": {
      layer: "Layer 5 • Human & Autonomous Interfaces",
      title: "Spatial AR Wearables & Bidirectional BCIs",
      role: "Translates human visual attention, voice, and neural intent into digital/robotic commands while feeding spatial overlays or tactile sensations back to the user.",
      protocols: "OpenXR, Ultra-Low-Latency 6G Sub-THz Links, Closed-Loop Neural Decoding, Edge On-Device Privacy Filters.",
      bottleneck: "Invasive surgical risk vs. non-invasive signal-to-noise ratio; battery & thermal limits on all-day eyewear.",
      evolution: "2026: Clinical BCIs & lightweight AI glasses → 2040: High-res non-invasive neural headbands → 2056: Bidirectional tactile-feedback prosthetics."
    },
    "holographic": {
      layer: "Layer 5 • Human & Autonomous Interfaces",
      title: "Holographic Telepresence & Tactile Control",
      role: "Lets surgeons, engineers, and remote teams collaborate inside shared volumetric 3D workspaces with haptic force feedback.",
      protocols: "Volumetric Video Codecs, Haptic Feedback Streams (<5ms jitter), WebGPU Spatial Rendering.",
      bottleneck: "Symmetric multi-gigabit uplink and sub-10ms round-trip latency across continents.",
      evolution: "2026: Stereoscopic headsets → 2040: Volumetric 6G tele-operation → 2056: Glasses-free light-field collaboration rooms."
    },
    "agent-ui": {
      layer: "Layer 5 • Human & Autonomous Interfaces",
      title: "Intent-Driven Agent Copilots",
      role: "Replaces manual app-clicking with goal-oriented delegation where users approve plans, budgets, and safety guardrails.",
      protocols: "Agent-to-User Confirmation Flows, Cryptographic Action Receipts, Auditable Undo/Rollback Logs.",
      bottleneck: "Preventing prompt-injection, silent privilege escalation, and over-reliance on unverified outputs.",
      evolution: "2026: Single-domain copilots → 2040: Personal lifelong learning & health orchestrators → 2056: Ambient institutional copilots."
    },
    "orchestrator": {
      layer: "Layer 4 • Agentic Intelligence & World Models",
      title: "Multi-Agent Orchestration Bus",
      role: "Coordinates specialized planner, coder, researcher, and safety-verifier agents to execute complex end-to-end workflows.",
      protocols: "Agent-to-Agent (A2A) Messaging, Model Context Protocol (MCP), Formal Verification Checkpoints.",
      bottleneck: "Error compounding across long multi-step chains and deterministic replay for compliance audits.",
      evolution: "2026: Supervised enterprise workflows → 2040: Self-healing software pipelines → 2056: Autonomous scientific R&D organizations."
    },
    "world-models": {
      layer: "Layer 4 • Agentic Intelligence & World Models",
      title: "Causal 3D Physics World Models",
      role: "Simulates gravity, fluid dynamics, supply chains, and molecular interactions so AI and robots test outcomes before physical execution.",
      protocols: "Sim-to-Real Physics Engines, Synthetic Rollout Trees, Multimodal Sensor Fusion.",
      bottleneck: "Closing the 'reality gap' for rare physical edge cases and massive GPU/photonic training budgets.",
      evolution: "2026: Factory & warehouse digital twins → 2040: City-wide real-time causal twins → 2056: Planetary climate & biological digital twins."
    },
    "interpretability": {
      layer: "Layer 4 • Agentic Intelligence & World Models",
      title: "Mechanistic Interpretability & Guardrails",
      role: "Inspects internal neural activations and enforces formal safety invariants before high-stakes medical, grid, or financial actions run.",
      protocols: "Sparse Autoencoder Feature Probes, Formal Proof Assistants, Runtime Policy Enforcers.",
      bottleneck: "Scaling circuit-level interpretability to frontier multi-trillion-parameter models without slowing inference.",
      evolution: "2026: Early circuit probing tools → 2040: Automated safety certificates per model → 2056: Mathematically bounded autonomous agents."
    },
    "pqc": {
      layer: "Layer 3 • Trust, Security & Connectivity Fabric",
      title: "Post-Quantum Lattice Cryptography & Provenance",
      role: "Protects long-lived data from quantum decryption ('harvest now, decrypt later') and cryptographically signs authentic media, code, and sensor telemetry.",
      protocols: "NIST ML-KEM / ML-DSA Lattice Standards, C2PA Content Credentials, Hardware Root-of-Trust Signatures.",
      bottleneck: "Upgrading billions of legacy IoT, banking, and defense endpoints without breaking compatibility.",
      evolution: "2026: Urgent enterprise PQC migration → 2040: Universal hardware-signed provenance → 2056: Autonomous self-rotating quantum-safe fabrics."
    },
    "confidential": {
      layer: "Layer 3 • Trust, Security & Connectivity Fabric",
      title: "Confidential Compute & Geopatriation",
      role: "Runs AI and sensitive analytics inside hardware-encrypted memory enclaves (TEEs) while keeping regulated data inside regional jurisdictions.",
      protocols: "Hardware TEEs (TDX/SEV), Zero-Knowledge Proofs, Sovereign Regional Cloud Meshes.",
      bottleneck: "Memory bandwidth overhead inside enclaves and fragmented cross-border compliance rules.",
      evolution: "2026: Cloud TEE adoption & regional clouds → 2040: Verifiable encrypted multi-party AI → 2056: Zero-trust global compute federation."
    },
    "6g-leo": {
      layer: "Layer 3 • Trust, Security & Connectivity Fabric",
      title: "6G Sensing + LEO Satellite Mesh",
      role: "Merges terrestrial 6G towers with low-Earth-orbit satellites to deliver zero-dead-zone broadband plus real-time RF environmental sensing.",
      protocols: "Non-Terrestrial Networks (NTN), Integrated Sensing & Communication (ISAC), Optical Inter-Satellite Laser Links.",
      bottleneck: "Orbital spectrum crowding, space debris mitigation, and handoff latency across fast-moving satellites.",
      evolution: "2026: Direct-to-device emergency/data → 2040: 6G sensing mesh → 2056: Seamless Earth-Moon optical backbone."
    },
    "photonic-quantum": {
      layer: "Layer 2 • Compute, Actuation & Bio-Foundries",
      title: "Photonic AI Clusters & Logical Quantum Units",
      role: "Uses laser light inside silicon photonics to cut AI interconnect heat, paired with quantum QPUs for exact molecular chemistry and optimization.",
      protocols: "Co-Packaged Optics (CPO), Hybrid Classical-QPU Schedulers, Quantum Error Correction (QEC) Surface/LDPC Codes.",
      bottleneck: "Cryogenic scaling and error rates for logical qubits; optical-electrical conversion efficiency.",
      evolution: "2026: Copper-limited AI clusters & noisy QPUs → 2040: Photonic interconnects & logical qubits → 2056: Modular quantum-neuromorphic fabric."
    },
    "humanoids": {
      layer: "Layer 2 • Compute, Actuation & Bio-Foundries",
      title: "Sim-to-Real Humanoids & Autonomous Fleets",
      role: "Executes physical labor across factories, farms, eldercare, and disaster zones using edge vision-language-action models.",
      protocols: "Vision-Language-Action (VLA) Models, Tactile Force-Control Loops, Fleet V2X Coordination.",
      bottleneck: "Actuator durability, dexterous hand manipulation, and battery energy density for full-shift runtime.",
      evolution: "2026: Structured warehouse pilots → 2040: General-purpose service & eldercare → 2056: Self-maintaining industrial & space fleets."
    },
    "bio-foundry": {
      layer: "Layer 2 • Compute, Actuation & Bio-Foundries",
      title: "Automated Bio-Foundries & 3D Bioprinters",
      role: "Compiles genetic sequences into personalized mRNA therapies, base-edited cells, fermented proteins, and vascularized replacement tissues.",
      protocols: "Robotic DNA Synthesis Screening, Exosome Targeting Payloads, Multi-Material Stem-Cell Bioprinting.",
      bottleneck: "Vascularizing thick printed organs and biosecurity screening of synthetic DNA orders.",
      evolution: "2026: Personalized mRNA & precision fermentation → 2040: Programmable cell therapies → 2056: On-demand whole-organ printing."
    },
    "v2g-storage": {
      layer: "Layer 1 • Energy, Materials & Orbital Infrastructure",
      title: "Everything-to-Grid VPPs & Sodium-Ion Storage",
      role: "Turns parked EVs, smart buildings, and abundant salt-based batteries into fast-response grid stabilizers.",
      protocols: "ISO 15118 Bidirectional Charging, Sub-Second Grid Frequency Bidding, Direct Lithium Extraction (DLE).",
      bottleneck: "Distribution transformer upgrades and utility market rules for millions of micro-generators.",
      evolution: "2026: Early V2G & sodium-ion factories → 2040: Multi-day iron-air & VPP cities → 2056: Autonomous lossless smart grids."
    },
    "smr-fusion": {
      layer: "Layer 1 • Energy, Materials & Orbital Infrastructure",
      title: "Next-Gen Nuclear (SMRs), Fusion & Cooling",
      role: "Delivers 24/7 zero-carbon electricity and high-grade industrial heat while passive radiative roofs and PFAS destruction protect ecosystems.",
      protocols: "High-Temperature Gas/Molten-Salt SMRs, Magnetic/Inertial Confinement Fusion, Supercritical PFAS Oxidation.",
      bottleneck: "Reactor licensing timelines, tritium/HALEU fuel supply chains, and superconducting magnet manufacturing.",
      evolution: "2026: SMR & radiative cooling deployments → 2040: Commercial fusion pilots → 2056: Grid-scale fusion + desalination + DAC."
    },
    "orbital-mat": {
      layer: "Layer 1 • Energy, Materials & Orbital Infrastructure",
      title: "Orbital Microgravity & Self-Healing Matter",
      role: "Manufactures ultra-pure crystals/fibers in zero gravity and embeds self-healing polymers into Earth infrastructure.",
      protocols: "Reusable Heavy-Lift Logistics, Microgravity Vapor Deposition, Embedded Fiber-Optic Structural Health Sensors.",
      bottleneck: "Re-entry thermal protection economics and autonomous maintenance in high-radiation space.",
      evolution: "2026: Reusable launch & early orbital capsules → 2040: In-orbit servicing & composites → 2056: Lunar ISRU & orbital factories."
    }
  };

  const hldNodes = document.querySelectorAll(".hld-node");
  const insLayer = document.getElementById("ins-layer");
  const insTitle = document.getElementById("ins-title");
  const insRole = document.getElementById("ins-role");
  const insProtocols = document.getElementById("ins-protocols");
  const insBottleneck = document.getElementById("ins-bottleneck");
  const insEvolution = document.getElementById("ins-evolution");

  function selectHldNode(key) {
    const info = hldData[key];
    if (!info) return;
    hldNodes.forEach((n) => n.classList.toggle("active", n.dataset.hld === key));
    if (insLayer) insLayer.textContent = info.layer;
    if (insTitle) insTitle.textContent = info.title;
    if (insRole) insRole.textContent = info.role;
    if (insProtocols) insProtocols.textContent = info.protocols;
    if (insBottleneck) insBottleneck.textContent = info.bottleneck;
    if (insEvolution) insEvolution.textContent = info.evolution;
  }

  hldNodes.forEach((node) => {
    node.addEventListener("click", () => selectHldNode(node.dataset.hld));
  });
  selectHldNode("orchestrator");

  /* 6. Global Horizon Filter & Search */
  const tabButtons = document.querySelectorAll(".tab-btn");
  const searchInput = document.getElementById("tech-search");
  const domainCards = document.querySelectorAll(".domain-card");
  const stepBoxes = document.querySelectorAll(".step-box");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const horizon = btn.dataset.horizon;

      // When filtering by a specific horizon, switch cards to Timeline tab so user sees the highlight immediately!
      if (horizon !== "all") {
        document.querySelectorAll(".domain-card").forEach((card) => {
          activateCardTab(card, "timeline");
        });
      }

      stepBoxes.forEach((box) => {
        if (horizon === "all") {
          box.classList.remove("dimmed", "focused");
        } else if (box.dataset.horizon === horizon) {
          box.classList.remove("dimmed");
          box.classList.add("focused");
        } else {
          box.classList.add("dimmed");
          box.classList.remove("focused");
        }
      });
    });
  });

  searchInput?.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    domainCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      card.classList.toggle("hidden", query.length > 0 && !text.includes(query));
    });
  });

  /* 7. Per-Card Inner Tab Switching */
  function activateCardTab(card, tabName) {
    card.querySelectorAll(".card-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === tabName);
    });
    card.querySelectorAll(".card-panel").forEach((p) => {
      p.classList.toggle("active", p.dataset.panel === tabName);
    });
  }

  domainCards.forEach((card) => {
    card.querySelectorAll(".card-tab").forEach((tab) => {
      tab.addEventListener("click", () => activateCardTab(card, tab.dataset.tab));
    });
  });

  /* 8. Goal-Based Industry Playbook Filter */
  const goalButtons = document.querySelectorAll(".goal-btn");
  const sectorCards = document.querySelectorAll(".sector-card");

  goalButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      goalButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const goal = btn.dataset.goal;
      sectorCards.forEach((sc) => {
        if (goal === "all") {
          sc.classList.remove("hidden");
        } else {
          const goals = (sc.dataset.goals || "").split(",");
          sc.classList.toggle("hidden", !goals.includes(goal));
        }
      });
    });
  });

  /* 9. Lightbox Image Gallery with Next/Prev */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  const galleryTriggers = Array.from(document.querySelectorAll("[data-lightbox]"));
  let currentIdx = 0;

  function openLightboxAt(idx) {
    if (!galleryTriggers.length || !lightbox) return;
    currentIdx = (idx + galleryTriggers.length) % galleryTriggers.length;
    const trigger = galleryTriggers[currentIdx];
    const img = trigger.querySelector("img");
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxTitle.textContent = `${currentIdx + 1}/${galleryTriggers.length} • ${trigger.dataset.title || img.alt}`;
    lightboxDesc.textContent = trigger.dataset.desc || "";
    lightbox.classList.add("open");
  }

  galleryTriggers.forEach((trigger, idx) => {
    trigger.addEventListener("click", () => openLightboxAt(idx));
  });

  document.querySelectorAll("[data-open-gallery]").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const idx = Number(thumb.dataset.openGallery || 0);
      openLightboxAt(idx);
    });
  });

  function closeLightbox() {
    lightbox?.classList.remove("open");
  }

  lightboxPrev?.addEventListener("click", () => openLightboxAt(currentIdx - 1));
  lightboxNext?.addEventListener("click", () => openLightboxAt(currentIdx + 1));
  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightboxAt(currentIdx - 1);
    if (e.key === "ArrowRight") openLightboxAt(currentIdx + 1);
  });
});
