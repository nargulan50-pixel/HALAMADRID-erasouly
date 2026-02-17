let currentMatchId = "";
const thoughtsData = JSON.parse(localStorage.getItem('madrid_legacy_thoughts') || '{}');

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = document.getElementById('themeIcon');
    icon.className = document.body.classList.contains('dark-mode') ?
        "fas fa-sun" :
        "fas fa-moon";
}

function openThoughtModal(matchTitle) {
    currentMatchId = matchTitle;
    document.getElementById('modalTitle').innerText = matchTitle;
    document.getElementById('thoughtArea').value = thoughtsData[matchTitle] || "";
    document.getElementById('thoughtModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('thoughtModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function saveThought() {
    const text = document.getElementById('thoughtArea').value;
    thoughtsData[currentMatchId] = text;
    localStorage.setItem('madrid_legacy_thoughts', JSON.stringify(thoughtsData));

    const btn = document.querySelector('button[onclick="saveThought()"]');
    btn.innerText = "RECORDED";
    btn.classList.add('bg-green-600');

    setTimeout(() => {
        btn.innerText = "Save Record";
        btn.classList.remove('bg-green-600');
        closeModal();
    }, 1000);
}

window.onclick = function(event) {
    const modal = document.getElementById('thoughtModal');
    if (event.target == modal) closeModal();
}