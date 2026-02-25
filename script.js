// Máscara de telefone
document.getElementById('telefone').addEventListener('input', function (e) {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 10)     v = `(${v.slice(0,2)}) ${v.slice(2,3)} ${v.slice(3,7)}-${v.slice(7)}`;
  else if (v.length > 6) v = `(${v.slice(0,2)}) ${v.slice(2,6)}-${v.slice(6)}`;
  else if (v.length > 2) v = `(${v.slice(0,2)}) ${v.slice(2)}`;
  else if (v.length > 0) v = `(${v}`;
  e.target.value = v;
});

// Toggle CPF / CNPJ
let docType = 'cpf';

function switchDoc(type) {
  docType = type;
  const inp = document.getElementById('docInput');
  document.getElementById('btnCpf').classList.toggle('active', type === 'cpf');
  document.getElementById('btnCnpj').classList.toggle('active', type === 'cnpj');
  inp.value = '';
  inp.placeholder = type === 'cpf' ? '000.000.000-00' : '00.000.000/0001-00';
  inp.maxLength = type === 'cpf' ? 14 : 18;
}

document.getElementById('docInput').addEventListener('input', function (e) {
  let v = e.target.value.replace(/\D/g, '');
  if (docType === 'cpf') {
    v = v.slice(0, 11);
    if (v.length > 9)      v = `${v.slice(0,3)}.${v.slice(3,6)}.${v.slice(6,9)}-${v.slice(9)}`;
    else if (v.length > 6) v = `${v.slice(0,3)}.${v.slice(3,6)}.${v.slice(6)}`;
    else if (v.length > 3) v = `${v.slice(0,3)}.${v.slice(3)}`;
  } else {
    v = v.slice(0, 14);
    if (v.length > 12)     v = `${v.slice(0,2)}.${v.slice(2,5)}.${v.slice(5,8)}/${v.slice(8,12)}-${v.slice(12)}`;
    else if (v.length > 8) v = `${v.slice(0,2)}.${v.slice(2,5)}.${v.slice(5,8)}/${v.slice(8)}`;
    else if (v.length > 5) v = `${v.slice(0,2)}.${v.slice(2,5)}.${v.slice(5)}`;
    else if (v.length > 2) v = `${v.slice(0,2)}.${v.slice(2)}`;
  }
  e.target.value = v;
});

// Upload / drag-and-drop
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('arquivo');
const fileInfo  = document.getElementById('fileInfo');

fileInput.addEventListener('change', showFile);

dropZone.addEventListener('dragover', e => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));

dropZone.addEventListener('drop', e => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  fileInput.files = e.dataTransfer.files;
  showFile();
});

function showFile() {
  const f = fileInput.files[0];
  fileInfo.textContent = f ? `${f.name} (${(f.size / 1024).toFixed(1)} KB)` : '';
}

// Submit
document.getElementById('mainForm').addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;

  this.querySelectorAll('[required]').forEach(f => {
    if (!f.value.trim()) { f.classList.add('is-invalid'); valid = false; }
    else f.classList.remove('is-invalid');
  });

  if (!valid) return;

  const btn = this.querySelector('.btn-submit');
  btn.textContent = 'Enviando…';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Enviar';
    btn.disabled = false;
    this.reset();
    fileInfo.textContent = '';
    const t = document.getElementById('toast');
    t.style.display = 'block';
    setTimeout(() => t.style.display = 'none', 3000);
  }, 1200);
});