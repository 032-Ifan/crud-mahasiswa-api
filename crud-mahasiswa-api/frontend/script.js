const API_URL = 'http://localhost:3000/api/mahasiswa';
const form = document.getElementById('studentForm');
const table = document.getElementById('studentTable');
const alertBox = document.getElementById('alert');
const fields = ['nim', 'nama', 'jurusan', 'email'];

function notify(message, isError = false) {
  alertBox.textContent = message;
  alertBox.className = isError ? 'error' : '';
  window.setTimeout(() => { alertBox.textContent = ''; }, 4000);
}
async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...(options.headers || {}) } });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'Permintaan gagal');
  return result;
}
async function loadStudents() {
  table.innerHTML = '<tr><td colspan="6" class="empty">Memuat data...</td></tr>';
  try {
    const result = await request(API_URL);
    document.getElementById('totalText').textContent = `${result.data.length} mahasiswa terdaftar`;
    if (!result.data.length) { table.innerHTML = '<tr><td colspan="6" class="empty">Belum ada data mahasiswa.</td></tr>'; return; }
    table.innerHTML = result.data.map((s, i) => `<tr><td>${i + 1}</td><td>${escapeHTML(s.nim)}</td><td>${escapeHTML(s.nama)}</td><td>${escapeHTML(s.jurusan)}</td><td>${escapeHTML(s.email)}</td><td><button class="edit" data-action="edit" data-id="${s.id}">Edit</button><button class="delete" data-action="delete" data-id="${s.id}">Hapus</button></td></tr>`).join('');
  } catch (error) { table.innerHTML = `<tr><td colspan="6" class="empty">${escapeHTML(error.message)}. Periksa server dan database.</td></tr>`; document.getElementById('totalText').textContent = 'Data tidak tersedia'; notify(error.message, true); }
}
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function resetForm() { form.reset(); document.getElementById('studentId').value = ''; document.getElementById('formTitle').textContent = 'Tambah Mahasiswa'; document.getElementById('submitBtn').textContent = 'Simpan Mahasiswa'; document.getElementById('cancelBtn').classList.add('hidden'); }
form.addEventListener('submit', async event => {
  event.preventDefault();
  const id = document.getElementById('studentId').value;
  const payload = Object.fromEntries(fields.map(field => [field, document.getElementById(field).value.trim()]));
  try {
    const result = await request(id ? `${API_URL}/${id}` : API_URL, { method: id ? 'PUT' : 'POST', body: JSON.stringify(payload) });
    notify(result.message); resetForm(); await loadStudents();
  } catch (error) { notify(error.message, true); }
});
table.addEventListener('click', async event => {
  const button = event.target.closest('button[data-action]'); if (!button) return;
  const { action, id } = button.dataset;
  try {
    if (action === 'edit') {
      const result = await request(`${API_URL}/${id}`);
      fields.forEach(field => document.getElementById(field).value = result.data[field]);
      document.getElementById('studentId').value = result.data.id;
      document.getElementById('formTitle').textContent = 'Edit Data Mahasiswa';
      document.getElementById('submitBtn').textContent = 'Simpan Perubahan';
      document.getElementById('cancelBtn').classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'delete' && confirm('Yakin ingin menghapus data mahasiswa ini?')) {
      const result = await request(`${API_URL}/${id}`, { method: 'DELETE' }); notify(result.message); await loadStudents();
    }
  } catch (error) { notify(error.message, true); }
});
document.getElementById('cancelBtn').addEventListener('click', resetForm);
document.getElementById('refreshBtn').addEventListener('click', loadStudents);
loadStudents();
