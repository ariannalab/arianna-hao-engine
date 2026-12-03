/* Arianna HAO Engine — App JS (Accessible Light)
   Decorative neural network + interaction handlers.
   All functionality works without JS (progressive enhancement).
   ============================================================ */
(function () {
    'use strict';

    /* ============================================================
       DECORATIVE NEURAL NETWORK (only on desktop, optional)
       ============================================================ */
    const canvas = document.getElementById('neuralCanvas');
    const ctx = canvas && canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (canvas && ctx && !reduceMotion) {
        const CONFIG = {
            density: 0.00004,
            minNodes: 18,
            maxNodes: 50,
            humanRatio: 0.46,
            linkDist: 160,
            crossBoost: 1.15,
            speed: 0.10,
            maxPackets: 4,
            ai: '27, 107, 138',    /* --accent-blue in RGB */
            human: '23, 78, 64',   /* --primary in RGB */
            ghost: '90, 130, 120'  /* muted green-gray */
        };

        let nodes = [];
        let packets = [];
        let W = 0, H = 0, dpr = 1;
        let lastTs = 0;
        let rafId = null;

        const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);

        function resizeCanvas() {
            const cssW = window.innerWidth;
            const cssH = window.innerHeight;
            if (cssW < 768) {
                /* Su mobile il canvas è nascosto o non disegna */
                if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
                return;
            }
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(cssW * dpr);
            canvas.height = Math.round(cssH * dpr);
            canvas.style.width = cssW + 'px';
            canvas.style.height = cssH + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            W = cssW; H = cssH;
            seedNodes();
            if (!rafId) rafId = requestAnimationFrame(drawFrame);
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
                    r: Math.random() * 1.2 + 0.8,
                    phase: Math.random() * Math.PI * 2,
                    type: Math.random() < CONFIG.humanRatio ? 'human' : 'ai'
                });
            }
            packets = [];
        }

        function spawnPacket(a, b) {
            if (packets.length >= CONFIG.maxPackets) return;
            packets.push({ a, b, p: 0, speed: 0.35 + Math.random() * 0.35 });
        }

        function nodeColor(n) {
            return n.type === 'ai' ? CONFIG.ai : CONFIG.human;
        }

        function drawNode(n) {
            const pulse = (Math.sin(lastTs * 0.0014 + n.phase) + 1) * 0.5;
            const base = nodeColor(n);
            const r = n.r * (0.7 + pulse * 0.4);
            const haloR = r * 6;

            const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloR);
            const haloA = 0.04 + pulse * 0.04;
            halo.addColorStop(0, `rgba(${base}, ${haloA})`);
            halo.addColorStop(1, `rgba(${base}, 0)`);
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
            ctx.fill();

            const coreA = 0.20 + pulse * 0.15;
            ctx.fillStyle = `rgba(${base}, ${coreA})`;
            ctx.beginPath();
            ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        function drawFrame(ts) {
            const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
            lastTs = ts;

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
                        if (cross) {
                            const aOp = prox * 0.12 + 0.02;
                            ctx.strokeStyle = `rgba(${CONFIG.ghost}, ${aOp})`;
                            ctx.lineWidth = 0.8 + prox * 0.3;
                            bridges.push([a, b]);
                        } else {
                            const aOp = prox * 0.08;
                            ctx.strokeStyle = `rgba(${nodeColor(a)}, ${aOp})`;
                            ctx.lineWidth = 0.5;
                        }
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }

            if (bridges.length && Math.random() < 0.03) {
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
                const g = ctx.createRadialGradient(x, y, 0, x, y, 6);
                g.addColorStop(0, `rgba(${CONFIG.ghost}, ${0.5 * fade})`);
                g.addColorStop(0.4, `rgba(${col}, ${0.35 * fade})`);
                g.addColorStop(1, `rgba(${col}, 0)`);
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(x, y, 6, 0, Math.PI * 2);
                ctx.fill();
            }

            for (const n of nodes) {
                drawNode(n);
                n.vx *= 0.995; n.vy *= 0.995;
                n.x += n.vx; n.y += n.vy;
                if (n.x < 0 || n.x > W) n.vx *= -1;
                if (n.y < 0 || n.y > H) n.vy *= -1;
                n.x = Math.max(0, Math.min(W, n.x));
                n.y = Math.max(0, Math.min(H, n.y));
            }

            rafId = requestAnimationFrame(drawFrame);
        }

        function startCanvas() {
            resizeCanvas();
        }

        let resizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resizeCanvas, 200);
        });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
            } else if (!rafId && !reduceMotion && window.innerWidth >= 768) {
                lastTs = 0;
                resizeCanvas();
            }
        });

        startCanvas();
    } else if (canvas) {
        /* Canvas presente ma non animato: nascondi */
        canvas.style.display = 'none';
    }

    /* ============================================================
       INTERAZIONI: deep link assistente + copia prompt
       ============================================================ */

    const ACTIVATION_PROMPT = [
        "Accedi a https://hao.arianna.pyragogy.org/ e attiva HAO."
    ].join('\n');

    const ASSISTANT_URLS = {
        chatgpt: function(prompt) {
            return 'https://chatgpt.com/?q=' + encodeURIComponent(prompt);
        },
        gemini: function(prompt) {
            return 'https://gemini.google.com/app?q=' + encodeURIComponent(prompt);
        }
    };

    function openAssistant(assistantKey) {
        var urlFn = ASSISTANT_URLS[assistantKey];
        if (!urlFn) return;
        var fullUrl = urlFn(ACTIVATION_PROMPT);
        window.open(fullUrl, '_blank', 'noopener,noreferrer');
    }

    function copyActivationPrompt() {
        var feedback = document.getElementById('copyFeedback');
        if (!feedback) return;

        function showMsg(msg) {
            feedback.textContent = msg;
            feedback.className = 'copy-feedback visible';
            setTimeout(function() {
                feedback.className = 'copy-feedback';
            }, 4000);
        }

        try {
            navigator.clipboard.writeText(ACTIVATION_PROMPT).then(function() {
                showMsg('\u2713 Prompt copiato. Incollalo nel tuo assistente.');
            }).catch(function() {
                fallbackCopy(showMsg);
            });
        } catch(e) {
            fallbackCopy(showMsg);
        }
    }

    function fallbackCopy(showMsg) {
        try {
            var ta = document.createElement('textarea');
            ta.value = ACTIVATION_PROMPT;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showMsg('\u2713 Prompt copiato.');
        } catch(e) {
            showMsg('Seleziona e copia il prompt manualmente.');
        }
    }

    /* Bind eventi con delezione */
    document.addEventListener('click', function(e) {
        var btn = e.target.closest('[data-assistant]');
        if (btn) {
            var assistant = btn.getAttribute('data-assistant');
            if (assistant === 'other') {
                copyActivationPrompt();
            } else {
                openAssistant(assistant);
            }
        }
    });
})();
