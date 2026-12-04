const $ = s => document.querySelector(s);
const CATS = ['Food', 'Travel', 'Bills', 'Shopping', 'Salary', 'Other'];
const COL = ['#1b6ca8', '#b8322a', '#c9921a', '#2e8b57', '#7d5ba6', '#6b7a8f'];
const KEY = 'kharcha.v1';

let tx = [];
try { tx = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(tx)); } catch {} };

const inr = n => (n < 0 ? '-' : '') + '₹' + Math.abs(n).toLocaleString('en-IN');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const colorOf = c => COL[Math.max(CATS.indexOf(c), 0)];

$('#cat').innerHTML = CATS.map(c => `<option>${c}</option>`).join('');
$('#date').value = today();
$('#month').value = today().slice(0, 7);

function view() {
  const m = $('#month').value, s = $('#show').value;
  return tx
    .filter(t => (!m || t.date.startsWith(m)) && (s === 'all' || t.type === s))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
}

function chart(rows, total) {
  const by = {};
  rows.forEach(t => (by[t.cat] = (by[t.cat] || 0) + t.amt));
  const ents = Object.entries(by).sort((a, b) => b[1] - a[1]);
  let off = 0;
  const ring = (col, p, o) => `<circle cx="18" cy="18" r="15.9155" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="${p} ${100 - p}" stroke-dashoffset="${-o}"/>`;
  $('#donut').innerHTML = ring('var(--rule)', 100, 0) + ents.map(([c, v]) => {
    const p = (v / total) * 100, el = ring(colorOf(c), p, off);
    off += p;
    return el;
  }).join('');
  $('#legend').innerHTML = ents.length
    ? ents.map(([c, v]) => `<li><span><i style="background:${colorOf(c)}"></i>${esc(c)}</span><b>${inr(v)}</b></li>`).join('')
    : '<li class="empty">Spending by category shows up here.</li>';
}

function render() {
  const rows = view();
  const sum = k => rows.filter(t => t.type === k).reduce((a, t) => a + t.amt, 0);
  const inc = sum('income'), exp = sum('expense');
  $('#inc').textContent = inr(inc);
  $('#exp').textContent = inr(exp);
  $('#balance').textContent = inr(inc - exp);
  $('#list').innerHTML = rows.length
    ? rows.map(t => `<li><time>${t.date.slice(5).split('-').reverse().join('/')}</time>
        <span>${esc(t.note || t.cat)}<small>${esc(t.cat)}</small></span>
        <span class="amt ${t.type[0]}">${t.type === 'income' ? '+' : '-'}${inr(t.amt)}</span>
        <button class="del" data-id="${t.id}" aria-label="Delete entry">✕</button></li>`).join('')
    : '<li class="empty">No entries in this view. Add your first one.</li>';
  chart(rows.filter(t => t.type === 'expense'), exp);
}

$('#f').addEventListener('submit', e => {
  e.preventDefault();
  const amt = Math.round(+$('#amt').value);
  if (!(amt > 0)) return;
  tx.push({ id: Date.now(), type: $('#type').value, amt, cat: $('#cat').value, date: $('#date').value, note: $('#note').value.trim() });
  save();
  $('#amt').value = '';
  $('#note').value = '';
  $('#month').value = $('#date').value.slice(0, 7);
  render();
  $('#amt').focus();
});

$('#list').addEventListener('click', e => {
  const b = e.target.closest('.del');
  if (!b) return;
  tx = tx.filter(t => t.id !== +b.dataset.id);
  save();
  render();
});

['#month', '#show'].forEach(s => $(s).addEventListener('input', render));

$('#csv').addEventListener('click', () => {
  const q = v => `"${String(v).replace(/"/g, '""')}"`;
  const csv = ['date,type,category,amount,note', ...view().map(t => [t.date, t.type, t.cat, t.amt, q(t.note)].join(','))].join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = 'kharcha.csv';
  a.click();
  URL.revokeObjectURL(a.href);
});

render();
