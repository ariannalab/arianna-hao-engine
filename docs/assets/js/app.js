(function () {
    'use strict';

    const prompt = document.getElementById('activationPrompt');
    const feedback = document.getElementById('copyFeedback');
    const assistantUrls = {
        chatgpt: 'https://chatgpt.com/',
        gemini: 'https://gemini.google.com/app',
    };

    async function copyPrompt(assistantName) {
        try {
            await navigator.clipboard.writeText(prompt.value);
            feedback.textContent = assistantName
                ? `Prompt copiato. Incollalo in ${assistantName} se il campo è vuoto.`
                : 'Prompt copiato. Incollalo nel tuo assistente.';
        } catch {
            document.getElementById('promptDetails').open = true;
            prompt.focus();
            prompt.select();
            feedback.textContent = 'Copia il testo selezionato e incollalo nel tuo assistente.';
        }
    }

    const claude = document.querySelector('[data-assistant="claude"]');
    const claudeUrl = new URL(claude.href);
    claudeUrl.searchParams.set('q', prompt.value);
    claude.href = claudeUrl.href;

    document.querySelectorAll('[data-assistant]').forEach(control => {
        control.addEventListener('click', () => {
            const assistant = control.dataset.assistant;
            if (assistant === 'other') {
                copyPrompt();
                return;
            }

            copyPrompt(control.textContent.trim());
            if (assistant === 'claude') return;

            const url = new URL(assistantUrls[assistant]);
            if (assistant === 'chatgpt') url.searchParams.set('q', prompt.value);
            window.open(url.href, '_blank', 'noopener,noreferrer');
        });
    });
})();
