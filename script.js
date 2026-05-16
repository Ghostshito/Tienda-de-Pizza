// Búsqueda y filtrado básico
const search = document.getElementById('search');
const grid = document.getElementById('catalogGrid');
const items = Array.from(grid.querySelectorAll('.pizza'));

function filterCatalog(query, tag){
    const q = query.trim().toLowerCase();
    items.forEach(it => {
        const name = it.querySelector('h3').textContent.toLowerCase();
        const tags = it.dataset.tags || '';
        const matchesQuery = !q || name.includes(q);
        const matchesTag = !tag || tag === 'all' || tags.includes(tag);
        it.style.display = (matchesQuery && matchesTag) ? '' : 'none';
    });
}

search.addEventListener('input', () => filterCatalog(search.value, currentTag));

let currentTag = 'all';
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentTag = btn.dataset.filter || 'all';
        filterCatalog(search.value, currentTag);
    });
});

// Acción simple en 'Agregar'
document.querySelectorAll('.add').forEach(btn => btn.addEventListener('click', e => {
    const name = e.target.closest('.pizza').querySelector('h3').textContent;
    alert(name + ' agregado al pedido (demo)');
}));