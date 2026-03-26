// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
  showStep(1);
});

function showStep(n){
  const s1 = document.getElementById('step1');
  const s2 = document.getElementById('step2');
  const s3 = document.getElementById('step3');
  if(!s1 || !s2 || !s3) return;
  s1.classList.toggle('hidden', n !== 1);
  s2.classList.toggle('hidden', n !== 2);
  s3.classList.toggle('hidden', n !== 3);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function mulai(){
  const nama = document.getElementById('nama')?.value.trim();
  if(!nama){
    alert('Silakan masukkan nama terlebih dahulu.');
    return;
  }
  showStep(2);
}

function hitung(){
  const nama = document.getElementById('nama')?.value.trim() || 'Anonim';
  const form = document.getElementById('formBDI');
  if(!form){
    alert('Form kuesioner tidak ditemukan.');
    return;
  }

  let skor = 0;
  for(let i = 1; i <= 21; i++){
    const sel = form.querySelector(`input[name="q${i}"]:checked`);
    if(!sel){
      alert('Silakan jawab semua pertanyaan. Pertanyaan ke-' + i + ' belum diisi.');
      const missing = form.querySelector(`input[name="q${i}"]`);
      if(missing) missing.scrollIntoView({behavior:'smooth', block:'center'});
      return;
    }
    skor += parseInt(sel.value, 10) || 0;
  }

  document.getElementById('hasilNama').textContent = 'Nama: ' + nama;
  document.getElementById('hasilSkor').textContent = 'Skor: ' + skor;

  let kategori = '', cls = '', icon = '';
  if(skor <= 13){
    kategori = 'Tidak Depresi (Skor rendah)';
    cls = 'success';
    icon = `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 10l3 3 7-7" stroke="#065f46" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  } else if(skor <= 19){
    kategori = 'Depresi Ringan';
    cls = 'warning';
    icon = `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 5v5" stroke="#92400e" stroke-width="1.6" stroke-linecap="round"/><path d="M10 13h.01" stroke="#92400e" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  } else if(skor <= 28){
    kategori = 'Depresi Sedang';
    cls = 'danger';
    icon = `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4l12 12" stroke="#7f1d1d" stroke-width="1.6" stroke-linecap="round"/><path d="M16 4L4 16" stroke="#7f1d1d" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  } else {
    kategori = 'Depresi Berat';
    cls = 'critical';
    icon = `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 3v6" stroke="#3730a3" stroke-width="1.6" stroke-linecap="round"/><path d="M10 13h.01" stroke="#3730a3" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  }

  const badge = document.getElementById('kategoriBadge');
  if(badge){
    badge.className = 'badge ' + cls;
    badge.innerHTML = icon + `<span style="font-weight:700">${kategori}</span>`;
  }

  showStep(3);
}

function downloadHasil(){
  const nama = document.getElementById('nama')?.value.trim() || 'Anonim';
  const skorText = document.getElementById('hasilSkor')?.textContent || '';
  const kategoriText = document.getElementById('kategoriBadge')?.textContent || '';
  const content = `Hasil Kuesioner BDI\nNama: ${nama}\n${skorText}\nKategori: ${kategoriText}\n\n(Alat skrining — bukan pengganti diagnosis profesional.)`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const safeName = nama.replace(/[^a-z0-9_\-\.]/gi, '_').replace(/_+/g,'_') || 'anon';
  a.download = `hasil_bdi_${safeName}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function kembali(){
  showStep(2);
}
// ...existing code...