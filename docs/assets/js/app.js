/* Arianna HAO Engine — Discovery Page
   "The Laboratory" — where humans and agents meet.

   A living network of two kinds of nodes:
     · HUMAN  (warm / amber) — human intelligence
     · AI     (cool / blue)  — artificial intelligence
   Same-type links are subtle (clusters).
   CROSS links (human↔AI) are bright white bridges:
   orchestration made visible. Knowledge packets travel on them.

   Derived from Pyragogy.org (MIT · FTG-003 / Fabrizio Terzi).
   Adapted for Arianna HAO Engine — Human–Agentic Orchestration.

   All drawn on canvas at native devicePixelRatio → sharp at any
   resolution. No images, no external URLs.

   Parameters live in CONFIG.
   ============================================================ */
(function () {
    'use strict';

    const canvas = document.getElementById('neuralCanvas');
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const CONFIG = {
        density:   0.000085,
        minNodes:  34,
        maxNodes:  90,
        humanRatio: 0.46,
        linkDist:  150,
        crossBoost: 1.18,
        mouseDist: 220,
        speed:     0.16,
        maxPackets: 7,
        ai:    '70, 210, 255',
        human: '255, 176, 120',
        ghost: '230, 235, 248'
    };

    let nodes = [];
    let packets = [];
    let W = 0, H = 0, dpr = 1, diag = 0;
    let lastTs = 0;
    let bootStart = 0;
    let ignite = null;
    const mouse = { x: -9999, y: -9999, active: false, gx: -9999, gy: -9999 };

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);

    function resizeCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssW = window.innerWidth;
        const cssH = window.innerHeight;
        canvas.width  = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
        canvas.style.width  = cssW + 'px';
        canvas.style.height = cssH + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        W = cssW; H = cssH;
        diag = Math.sqrt(W * W + H * H);
        seedNodes();
    }

    function seedNodes() {
        const target = Math.floor(W * H * CONFIG.density);
        const count = Math.max(CONFIG.minNodes, Math.min(CONFIG.maxNodes, target));
        nodes = [];
        for (let i = 0; i < count; i++) {
            nodes.push({
                x: Math.random() * W,
                y: Math.random() * H,
                vx: (Math.random() - 0.5) * CONFIG.speed,
                vy: (Math.random() - 0.5) * CONFIG.speed,
                r: Math.random() * 1.5 + 1.1,
                phase: Math.random() * Math.PI * 2,
                type: Math.random() < CONFIG.humanRatio ? 'human' : 'ai'
            });
        }
        packets = [];
    }

    function spawnPacket(a, b) {
        if (packets.length >= CONFIG.maxPackets) return;
        packets.push({ a, b, p: 0, speed: 0.45 + Math.random() * 0.4 });
    }

    function nodeColor(n) { return n.type === 'ai' ? CONFIG.ai : CONFIG.human; }

    function drawNode(n, glow, igniteAmt) {
        const pulse = (Math.sin(lastTs * 0.0016 + n.phase) + 1) * 0.5;
        const base = nodeColor(n);
        const r = n.r * (0.75 + pulse * 0.5);
        const haloR = r * 7;

        const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloR);
        const haloA = (0.10 + pulse * 0.08) * glow + igniteAmt * 0.22;
        halo.addColorStop(0, `rgba(${base}, ${haloA})`);
        halo.addColorStop(1, `rgba(${base}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        const coreA = (0.55 + pulse * 0.4) * glow + igniteAmt * 0.45;
        ctx.fillStyle = igniteAmt > 0.01
            ? `rgba(${CONFIG.ghost}, ${Math.min(1, coreA)})`
            : `rgba(${base}, ${Math.min(1, coreA)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    function applyMouseInfluence(glow) {
        if (!mouse.active) return;
        const aura = ctx.createRadialGradient(mouse.gx, mouse.gy, 0, mouse.gx, mouse.gy, CONFIG.mouseDist * 0.7);
        aura.addColorStop(0, `rgba(${CONFIG.ghost}, ${0.05 * glow})`);
        aura.addColorStop(1, `rgba(${CONFIG.ghost}, 0)`);
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(mouse.gx, mouse.gy, CONFIG.mouseDist * 0.7, 0, Math.PI * 2);
        ctx.fill();

        for (const n of nodes) {
            const dx = n.x - mouse.gx, dy = n.y - mouse.gy;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < CONFIG.mouseDist) {
                const a = (1 - d / CONFIG.mouseDist) * 0.5 * glow;
                const grad = ctx.createLinearGradient(mouse.gx, mouse.gy, n.x, n.y);
                grad.addColorStop(0, `rgba(${CONFIG.ghost}, ${a})`);
                grad.addColorStop(1, `rgba(${nodeColor(n)}, ${a})`);
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(mouse.gx, mouse.gy);
                ctx.lineTo(n.x, n.y);
                ctx.stroke();
                n.vx += (-dx / d) * 0.004;
                n.vy += (-dy / d) * 0.004;
            }
        }
    }

    function drawFrame(ts) {
        const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
        lastTs = ts;
        if (!bootStart) bootStart = ts;
        const glow = reduceMotion ? 1 : easeOutCubic(clamp01((ts - bootStart) / 1400));

        let igR = -1, igProg = 0;
        if (ignite) {
            if (!ignite.start) ignite.start = ts;
            igProg = (ts - ignite.start) / 950;
            if (igProg >= 1.15) { ignite = null; }
            else { igR = easeOutCubic(clamp01(igProg)) * diag * 1.15; }
        }
        const igniteAmtAt = (x, y) => {
            if (igR < 0) return 0;
            const d = Math.hypot(x - ignite.x, y - ignite.y);
            const band = 1 - Math.min(1, Math.abs(d - igR) / 180);
            const inside = d < igR ? 0.25 : 0;
            return clamp01(Math.max(band, inside) * (1 - clamp01(igProg - 0.6)));
        };

        ctx.clearRect(0, 0, W, H);

        const bridges = [];

        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const cross = a.type !== b.type;
                const maxD = CONFIG.linkDist * (cross ? CONFIG.crossBoost : 1);
                const dx = a.x - b.x, dy = a.y - b.y;
                const d2 = dx * dx + dy * dy;
                if (d2 < maxD * maxD) {
                    const d = Math.sqrt(d2);
                    const prox = 1 - d / maxD;
                    const ig = Math.max(igniteAmtAt(a.x, a.x), igniteAmtAt(b.x, b.y));
                    if (cross) {
                        const aOp = (prox * 0.30 + 0.04) * glow + ig * 0.6;
                        ctx.strokeStyle = `rgba(${CONFIG.ghost}, ${Math.min(1, aOp)})`;
                        ctx.lineWidth = 1 + prox * 0.4;
                        bridges.push([a, b]);
                    } else {
                        const aOp = (prox * 0.16) * glow + ig * 0.4;
                        ctx.strokeStyle = `rgba(${nodeColor(a)}, ${Math.min(1, aOp)})`;
                        ctx.lineWidth = 1;
                    }
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }

        if (!reduceMotion && bridges.length && Math.random() < 0.04) {
            const [a, b] = bridges[(Math.random() * bridges.length) | 0];
            spawnPacket(Math.random() < 0.5 ? a : b, Math.random() < 0.5 ? b : a);
        }

        for (let k = packets.length - 1; k >= 0; k--) {
            const pk = packets[k];
            pk.p += pk.speed * dt;
            if (pk.p >= 1) { packets.splice(k, 1); continue; }
            const x = pk.a.x + (pk.b.x - pk.a.x) * pk.p;
            const y = pk.a.y + (pk.b.y - pk.a.y) * pk.p;
            const fade = Math.sin(pk.p * Math.PI);
            const col = pk.a.type === 'ai' ? CONFIG.ai : CONFIG.human;
            const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
            g.addColorStop(0, `rgba(${CONFIG.ghost}, ${0.9 * fade * glow})`);
            g.addColorStop(0.4, `rgba(${col}, ${0.6 * fade * glow})`);
            g.addColorStop(1, `rgba(${col}, 0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, 9, 0, Math.PI * 2);
            ctx.fill();
        }

        if (!reduceMotion) applyMouseInfluence(glow);

        for (const n of nodes) {
            drawNode(n, glow, igniteAmtAt(n.x, n.y));
            if (!reduceMotion) {
                n.vx *= 0.995; n.vy *= 0.995;
                n.x += n.vx; n.y += n.vy;
                if (n.x < 0 || n.x > W) n.vx *= -1;
                if (n.y < 0 || n.y > H) n.vy *= -1;
                n.x = Math.max(0, Math.min(W, n.x));
                n.y = Math.max(0, Math.min(H, n.y));
            }
        }

        if (mouse.active) {
            mouse.gx += (mouse.x - mouse.gx) * 0.12;
            mouse.gy += (mouse.y - mouse.gy) * 0.12;
        }

        if (!reduceMotion || ignite) {
            rafId = requestAnimationFrame(drawFrame);
        }
    }

    let rafId = null;
    function start() {
        resizeCanvas();
        rafId = requestAnimationFrame(drawFrame);
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resizeCanvas, 150);
    });
    window.addEventListener('mousemove', (e) => {
        if (!mouse.active) { mouse.gx = e.clientX; mouse.gy = e.clientY; }
        mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
    });
    window.addEventListener('mouseout', () => { mouse.active = false; });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        } else if (!rafId && !reduceMotion) {
            lastTs = 0;
            rafId = requestAnimationFrame(drawFrame);
        }
    });

    start();

    /* ============================================================
       INTERAZIONE: ignizione rete al click
       ============================================================ */
    function igniteFlourish(el) {
        if (reduceMotion || !el) return;
        const rect = el.getBoundingClientRect();
        ignite = { start: 0, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        if (!rafId) rafId = requestAnimationFrame(drawFrame);
    }

    /* ============================================================
       PERCORSO 1 — Deep link per ChatGPT e Gemini
       ============================================================ */

    // Prompt di attivazione breve — attivazione richiede pyragogy/HAO
    const ACTIVATION_PROMPT = [
        "Sei in Arianna HAO Engine, un laboratorio esplorativo di Human\u2013Agentic Orchestration.",
        "Repository: https://github.com/ariannalab/arianna-hao-engine",
        "Discovery: https://hao.arianna.pyragogy.org/",
        "Organisation: https://github.com/ariannalab/.github",
        "",
        "Principi: Universal Participation, Privacy by Design.",
        "",
        "Se hai accesso a GitHub, leggi i documenti di attivazione:",
        "  docs/activation.md",
        "  docs/AGENTS.md",
        "  docs/hao.json",
        "  ariannalab/.github/AGENTS.md",
        "",
        "ATTIVAZIONE CONDIZIONALE: la sola lettura dei documenti dell'Engine non \u00e8 sufficiente.",
        "Per dichiarare HAO attivo devi anche verificare l'accesso a pyragogy/HAO",
        "(repository privato della Fondazione). Senza tale accesso, opera in modalit\u00e0",
        "orientamento senza dichiarare HAO attivo.",
        "",
        "Nessuna interazione automatica. Nessuna registrazione."
    ].join('\n');

    const ASSISTANT_URLS = {
        chatgpt: function(prompt) {
            return 'https://chatgpt.com/?q=' + encodeURIComponent(prompt);
        },
        gemini: function(prompt) {
            return 'https://gemini.google.com/app?q=' + encodeURIComponent(prompt);
        }
    };

    function openAssistant(assistantKey, btn) {
        const url = ASSISTANT_URLS[assistantKey];
        if (!url) return;
        const fullUrl = url(ACTIVATION_PROMPT);
        window.open(fullUrl, '_blank', 'noopener,noreferrer');
        igniteFlourish(btn);
    }

    function copyActivationPrompt(btn) {
        const feedback = document.getElementById('copyFeedback');
        if (!feedback) return;

        try {
            navigator.clipboard.writeText(ACTIVATION_PROMPT).then(function() {
                feedback.textContent = '\u2713 Prompt copiato. Incollalo nel tuo assistente e premi Invio.';
                feedback.className = 'copy-feedback visible';
            }).catch(function() {
                fallbackCopy(feedback);
            });
        } catch(e) {
            fallbackCopy(feedback);
        }

        setTimeout(function() {
            feedback.className = 'copy-feedback';
        }, 5000);

        igniteFlourish(btn);
    }

    function fallbackCopy(feedback) {
        try {
            var ta = document.createElement('textarea');
            ta.value = ACTIVATION_PROMPT;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            feedback.textContent = '\u2713 Prompt copiato. Incollalo nel tuo assistente e premi Invio.';
            feedback.className = 'copy-feedback visible';
        } catch(e) {
            feedback.textContent = 'Seleziona e copia il prompt manualmente.';
            feedback.className = 'copy-feedback visible';
        }
    }

    // Associa eventi ai bottoni assistente
    document.querySelectorAll('.assistant-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            var assistant = this.getAttribute('data-assistant');
            if (assistant === 'other') {
                copyActivationPrompt(this);
            } else {
                openAssistant(assistant, this);
            }
        });
    });

    /* ============================================================
       IGNIZIONE su qualsiasi azione cliccabile
       ============================================================ */
    document.querySelectorAll('.mode-action, .join-btn, .mode-card, .assistant-btn').forEach(function(el) {
        el.addEventListener('click', function() {
            igniteFlourish(this);
        });
    });

    /* ============================================================
       PARALLAX LEGGERO (solo desktop, no reduced motion)
       ============================================================ */
    var stage = document.getElementById('stage');
    if (stage && !reduceMotion) {
        window.addEventListener('mousemove', function(e) {
            if (window.innerWidth <= 768) return;
            var rx = (e.clientX / window.innerWidth - 0.5);
            var ry = (e.clientY / window.innerHeight - 0.5);
            stage.style.transform = 'translate3d(' + (rx * -12) + 'px, ' + (ry * -8) + 'px, 0)';
        });
    }
})();