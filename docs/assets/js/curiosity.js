(() => {
    const exercise = document.getElementById('exercise');
    const stages = [...exercise.querySelectorAll('[data-stage]')];
    const fields = [...exercise.querySelectorAll('textarea:not([readonly])')];
    const summary = document.getElementById('curiosity-summary');
    const status = document.getElementById('exercise-status');

    function showStage(index) {
        stages.forEach((stage, position) => { stage.hidden = position !== index; });
        exercise.querySelectorAll('.working-question').forEach(element => {
            element.textContent = fields[0].value.trim();
        });
        status.textContent = '';
        (fields[index] || summary).focus();
    }

    stages.forEach((stage, index) => {
        stage.querySelector('[data-next]')?.addEventListener('click', () => {
            if (!fields[index].value.trim()) {
                status.textContent = 'Scrivi una breve risposta per continuare.';
                fields[index].focus();
                return;
            }
            if (index === fields.length - 1) {
                const headings = ['Domanda', 'Prima idea', 'Verifica o controesempio'];
                summary.value = fields.map((field, position) =>
                    headings[position] + '\n' + field.value.trim()
                ).join('\n\n');
            }
            showStage(index + 1);
        });
        stage.querySelector('[data-back]')?.addEventListener('click', () => showStage(index - 1));
    });

    document.getElementById('curiosity-example').addEventListener('click', () => {
        if (!fields[0].value.trim()) {
            fields[0].value = 'Come faccio a ricordare quello che leggo?';
        }
        showStage(1);
    });

    document.getElementById('curiosity-copy').addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(summary.value);
            status.textContent = 'Appunti copiati.';
        } catch {
            summary.focus();
            summary.select();
            status.textContent = 'Copia gli appunti selezionati.';
        }
    });

    document.getElementById('curiosity-save').addEventListener('click', () => {
        const url = URL.createObjectURL(new Blob([summary.value], { type: 'text/plain;charset=utf-8' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = 'appunti-curiosita.txt';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    exercise.hidden = false;
})();
