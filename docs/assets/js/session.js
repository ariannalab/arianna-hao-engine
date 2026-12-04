(async () => {
    const status = document.getElementById('load-status');
    const briefing = document.getElementById('briefing');
    status.textContent = 'Sto caricando lo stato pubblico del Lab.';

    function appendText(parent, tag, value) {
        const element = document.createElement(tag);
        element.textContent = value;
        parent.append(element);
        return element;
    }

    try {
        const response = await fetch('status.json');
        if (!response.ok) throw new Error('Public status unavailable');
        const state = await response.json();
        if (state.schemaVersion !== 1 || state.mode !== 'public_orientation') {
            throw new Error('Unsupported public status');
        }

        const date = document.getElementById('briefing-date');
        date.dateTime = state.asOf;
        date.textContent = new Intl.DateTimeFormat('it-IT', {
            dateStyle: 'long', timeZone: 'UTC',
        }).format(new Date(state.asOf));

        const project = document.getElementById('project-status');
        state.project.forEach(item => {
            const row = document.createElement('div');
            appendText(row, 'dt', item.label);
            appendText(row, 'dd', item.text);
            project.append(row);
        });

        const groups = document.getElementById('groups-list');
        document.getElementById('groups-note').textContent = state.groupsNote;
        state.groups.forEach(group => {
            const row = document.createElement('li');
            const detail = document.createElement('details');
            appendText(detail, 'summary', group.number + ' · ' + group.name);
            appendText(detail, 'p', group.status + (group.priority ? ' · Tra le priorità del Lab' : ''));
            appendText(detail, 'p', group.mandate);
            appendText(detail, 'p', 'Primo risultato previsto: ' + group.milestone);
            row.append(detail);
            groups.append(row);
        });

        const sources = document.getElementById('source-list');
        state.sources.forEach(source => {
            const row = document.createElement('li');
            const link = appendText(row, 'a', source.label);
            link.href = source.url;
            sources.append(row);
        });

        briefing.hidden = false;
        status.textContent = 'Stato pubblico disponibile.';
        status.classList.add('session-announcement');
    } catch {
        status.textContent = 'Non riesco a caricare lo stato in questa scheda. Puoi consultare ';
        const link = appendText(status, 'a', 'il documento pubblico');
        link.href = 'status.json';
        status.append('.');
    }
})();

const activationPanel = document.getElementById('avvia');
function openLinkedActivationPanel() {
    if (location.hash === '#avvia') activationPanel.open = true;
}

openLinkedActivationPanel();
window.addEventListener('hashchange', openLinkedActivationPanel);

const copyActivation = document.getElementById('copy-activation');
if (navigator.clipboard?.writeText) {
    copyActivation.hidden = false;
    copyActivation.addEventListener('click', async () => {
        const status = document.getElementById('copy-status');
        const command = document.getElementById('activation-command');
        try {
            await navigator.clipboard.writeText(command.textContent.trim());
            status.textContent = 'Comando copiato. Incollalo nel tuo assistente.';
        } catch {
            status.textContent = 'Seleziona e copia il comando qui sopra.';
            document.getElementById('activation-instructions').open = true;
            command.focus();
        }
    });
}
