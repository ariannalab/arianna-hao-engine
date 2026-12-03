(function () {
    'use strict';

    const prompts = {
        practice: document.getElementById('practicePrompt'),
        public: document.getElementById('publicPrompt'),
        collaborator: document.getElementById('collaboratorPrompt'),
    };
    const modeOptions = document.querySelectorAll('[name="entry-mode"]');
    const hint = document.getElementById('entry-hint');
    const hints = {
        practice: hint.textContent,
        public: 'Il prompt include una descrizione del progetto. Puoi usarlo anche in una chat senza connettore o accesso al web.',
        collaborator: 'Se hai già collegato le repo in una chat, usa «Copia prompt» e incollalo lì. Puoi anche iniziare dalle fonti pubbliche.',
    };
    let prompt = prompts.practice;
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
    function selectMode(mode) {
        prompt = prompts[mode];
        Object.values(prompts).forEach(field => { field.hidden = field !== prompt; });
        hint.textContent = hints[mode];
        feedback.textContent = '';
        const url = new URL(claude.href);
        url.searchParams.set('q', prompt.value);
        claude.href = url.href;
    }

    modeOptions.forEach(option => {
        option.addEventListener('change', () => selectMode(option.value));
    });
    document.querySelectorAll('[data-entry]').forEach(link => {
        link.addEventListener('click', () => {
            const option = [...modeOptions].find(input => input.value === link.dataset.entry);
            option.checked = true;
            selectMode(option.value);
        });
    });
    selectMode([...modeOptions].find(option => option.checked).value);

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
