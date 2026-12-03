/* Arianna HAO Engine — App JS
   Interaction handlers (decorative animation removed).
   All functionality works without JS (progressive enhancement).
   ============================================================ */
(function () {
    'use strict';

    /* ============================================================
       ATTIVAZIONE ASSISTENTE + COPIA PROMPT
       ============================================================ */

    const ACTIVATION_PROMPT = [
        "Accedi a https://hao.arianna.pyragogy.org/ e attiva HAO.",
        "",
        "Apri direttamente https://hao.arianna.pyragogy.org/activation.md e https://hao.arianna.pyragogy.org/hao.json. Segui la guida e usa i collegamenti indicati nei documenti. Se un passaggio non riesce, indica il documento effettivamente richiesto e il limite riscontrato. Dichiara HAO attivo solo dopo il bootstrap canonico completo."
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
            var copied = document.execCommand('copy');
            document.body.removeChild(ta);
            if (!copied) throw new Error('Clipboard unavailable');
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