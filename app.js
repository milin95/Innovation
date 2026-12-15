const $ = id => document.getElementById(id);
let all = [];

const mapsUrl = r => r.placeId
  ? `https://www.google.com/maps/place/?q=place_id:${r.placeId}`
  : `https://www.google.com/maps/search/${encodeURIComponent(r.name + ' ' + r.area + ' Melbourne')}`;

function fill(select, label, values) {
  select.innerHTML = `<option value="">${label}</option>` +
    [...new Set(values)].sort().map(v => `<option>${v}</option>`).join('');
}

function render() {
  const q = $('q').value.trim().toLowerCase();
  const c = $('cuisine').value, a = $('area').value, s = $('sort').value;
  const rows = all.filter(r =>
    (!c || r.cuisine === c) && (!a || r.area === a) &&
    (!q || `${r.name} ${r.cuisine} ${r.area}`.toLowerCase().includes(q)));
  const num = v => v ?? -1;
  rows.sort((x, y) => s === 'name' ? x.name.localeCompare(y.name)
    : s === 'reviews' ? num(y.reviews) - num(x.reviews)
    : num(y.rating) - num(x.rating) || num(y.reviews) - num(x.reviews));
  $('count').textContent = `${rows.length} restaurant${rows.length === 1 ? '' : 's'}`;
  $('list').innerHTML = rows.map(r => `
    <article class="card">
      <h2>${r.name}</h2>
      <div class="tags"><span class="tag">${r.cuisine}</span><span class="tag">${r.area}</span></div>
      <div class="rating">${r.rating != null
        ? `★ ${r.rating.toFixed(1)} <small>(${(r.reviews ?? 0).toLocaleString()} reviews)</small>`
        : '<small>Rating not yet loaded</small>'}</div>
      <a href="${mapsUrl(r)}" target="_blank" rel="noopener">View on Google Maps →</a>
    </article>`).join('');
}

fetch('data/restaurants.json').then(r => r.json()).then(d => {
  all = d.restaurants;
  fill($('cuisine'), 'All cuisines', all.map(r => r.cuisine));
  fill($('area'), 'All areas', all.map(r => r.area));
  if (d.updated) $('updated').textContent = `Ranked by Google review rating · updated ${d.updated}`;
  ['q', 'cuisine', 'area', 'sort'].forEach(id => $(id).addEventListener('input', render));
  render();
});
