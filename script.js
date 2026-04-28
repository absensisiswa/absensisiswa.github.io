// ============================================================
// EDUTRACK Script v2.0 — localStorage persistence, auto-kategori QR, Admin Panel
// ============================================================

// ============================================================
// DATA VERSI — naikkan angka ini setiap kali data DEFAULT diubah
// supaya localStorage lama otomatis direset
// ============================================================
const DATA_VERSION = 9;

// ========= WEB DEV — nama HARUS sama persis dengan DEFAULT_ALL_SISWA =========
const DEFAULT_SISWA_WEBDEV = [
  { nama: 'Fadil Firmansyah',    kelas: 'XII' },
  { nama: 'Muh. Fadel Jr.',      kelas: 'XII' },
  { nama: 'Rosmawati',           kelas: 'XII' },
  { nama: 'Suniati',             kelas: 'XII' },
  { nama: 'Fitri Milzaena',      kelas: 'XII' },
  { nama: 'Zaskya Kirani Putri', kelas: 'XII' },
  { nama: 'Rina',                kelas: 'XII' },
  { nama: 'Sri Ayu Anna',        kelas: 'XII' }
];

// ========= ROBOTIK — nama HARUS sama persis dengan DEFAULT_ALL_SISWA =========
const DEFAULT_SISWA_ROBOTIK = [
  { nama: 'NurKasih',           kelas: 'XI-A' },
  { nama: 'AnaTasya',           kelas: 'XI-A' },
  { nama: 'Nur Faizah',         kelas: 'XI-A' },
  { nama: 'Alya Nurah',         kelas: 'XI-A' },
  { nama: 'Muh. Takdir',        kelas: 'XI-A' },
  { nama: 'Muh. Takdir Gappa',  kelas: 'XI-A' },
  { nama: 'Muh. Hidayat Ahmad', kelas: 'XI-A' },
  { nama: 'Ammar Akbar K.',     kelas: 'XI-A' },
  { nama: 'Nurul Annisa.',      kelas: 'XI-A' },
  { nama: 'Adira Putri.',       kelas: 'XI-A' },
  { nama: 'VeraWati.',          kelas: 'XI-A' },
  { nama: 'NurFaizah.',         kelas: 'XI-A' }
];

// ========= MASTER DATA SISWA (sumber kebenaran untuk QR absensi) ==========
// NISN dipakai sebagai ID di QR code — pastikan unik & benar
const DEFAULT_ALL_SISWA = [
  // ========= ROBOTIK =========
  { nama: 'NurKasih',           nisn: '0071234501', kelas: 'XI-A',  jk: 'P', ekskul: 'robotik' },
  { nama: 'AnaTasya',           nisn: '0071234502', kelas: 'XI-A',  jk: 'P', ekskul: 'robotik' },
  { nama: 'Nur Faizah',         nisn: '0071234503', kelas: 'XI-A',  jk: 'P', ekskul: 'robotik' },
  { nama: 'Alya Nurah',         nisn: '0071234504', kelas: 'XI-A',  jk: 'P', ekskul: 'robotik' },
  { nama: 'Muh. Hidayat Ahmad', nisn: '0071234507', kelas: 'XI-A',  jk: 'L', ekskul: 'robotik' },
  { nama: 'Ammar Akbar K.',     nisn: '0071234508', kelas: 'XI-A',  jk: 'L', ekskul: 'robotik' },
  { nama: 'Nurul Annisa.',      nisn: '0071234509', kelas: 'XI-A',  jk: 'L', ekskul: 'robotik' },
  { nama: 'Adira Putri.',       nisn: '0071234510', kelas: 'XI-A',  jk: 'L', ekskul: 'robotik' },
  { nama: 'VeraWati.',          nisn: '0071234511', kelas: 'XI-A',  jk: 'L', ekskul: 'robotik' },
  { nama: 'NurFaizah.',         nisn: '0071234512', kelas: 'XI-A',  jk: 'L', ekskul: 'robotik' },
  // ========= WEB DEV =========
  { nama: 'Fadil Firmansyah',   nisn: '0071234513', kelas: 'XII',   jk: 'L', ekskul: 'webdev' },
  { nama: 'Muh. Fadel Jr.',     nisn: '0071234514', kelas: 'XII',   jk: 'L', ekskul: 'webdev' },
  { nama: 'Rosmawati',          nisn: '0071234515', kelas: 'XII',   jk: 'P', ekskul: 'webdev' },
  { nama: 'Suniati',            nisn: '0071234516', kelas: 'XII',   jk: 'P', ekskul: 'webdev' },
  { nama: 'Fitri Milzaena',     nisn: '0071234517', kelas: 'XII',   jk: 'P', ekskul: 'webdev' },
  { nama: 'Zaskya Kirani Putri',nisn: '0071234518', kelas: 'XII',   jk: 'P', ekskul: 'webdev' },
  { nama: 'Rina',               nisn: '0071234519', kelas: 'XII',   jk: 'P', ekskul: 'webdev' },
  { nama: 'Sri Ayu Anna',       nisn: '0071234521', kelas: 'XII',   jk: 'P', ekskul: 'webdev' },
];

// ============================================================
// STORAGE MANAGER
// ============================================================
const Store = {
  KEYS: {
    allSiswa:'edu_all_siswa', siswaWebDev:'edu_siswa_webdev',
    siswaRobotik:'edu_siswa_robotik', wdAttend:'edu_wd_attend',
    rbAttend:'edu_rb_attend', wdNilai:'edu_wd_nilai',
    rbNilai:'edu_rb_nilai', qrStudents:'edu_qr_students'
  },
  get(key){ try{return JSON.parse(localStorage.getItem(key));}catch(e){return null;} },
  set(key,val){ try{localStorage.setItem(key,JSON.stringify(val));}catch(e){} },
  init(){
    // Cek versi — tapi TIDAK hapus data yang sudah ada (absensi & nama siswa tetap aman)
    const savedVer = parseInt(localStorage.getItem('edu_data_version')||'0');
    if(savedVer < DATA_VERSION){
      console.log('[EduTrack] Update v'+savedVer+' -> v'+DATA_VERSION+' (data absensi & siswa TETAP aman)');
      localStorage.setItem('edu_data_version', String(DATA_VERSION));
    }
    if(!this.get(this.KEYS.allSiswa))    this.set(this.KEYS.allSiswa, DEFAULT_ALL_SISWA);
    if(!this.get(this.KEYS.siswaWebDev)) this.set(this.KEYS.siswaWebDev, DEFAULT_SISWA_WEBDEV);
    if(!this.get(this.KEYS.siswaRobotik))this.set(this.KEYS.siswaRobotik, DEFAULT_SISWA_ROBOTIK);
    if(!this.get(this.KEYS.wdAttend)){
      const wd=DEFAULT_SISWA_WEBDEV.map(()=>['H','H','H','H','H','H','H','H']);
      wd[1][6]='A';wd[1][7]='A';wd[1][5]='A'; this.set(this.KEYS.wdAttend,wd);
    }
    if(!this.get(this.KEYS.rbAttend)){
      const rb=DEFAULT_SISWA_ROBOTIK.map(()=>['H','H','H','H','H','H','H','H']);
      rb[7][5]='A';rb[7][6]='A';rb[7][7]='A'; this.set(this.KEYS.rbAttend,rb);
    }
    if(!this.get(this.KEYS.wdNilai)) this.set(this.KEYS.wdNilai,[
      {logika:4.5,uiux:1,project:5.1},{logika:8.5,uiux:1,project:9},
      {logika:8.6,uiux:8,project:9.6},{logika:5.5,uiux:0,project:4.5},
      {logika:7.5,uiux:1,project:6.5},{logika:7.6,uiux:0,project:6.7},
      {logika:4.4,uiux:2,project:4.5},{logika:8,uiux:3,project:8.5}
    ]);
    if(!this.get(this.KEYS.rbNilai)) this.set(this.KEYS.rbNilai,[
      {hardware:88,mikro:85,debug:90},{hardware:80,mikro:76,debug:74},
      {hardware:84,mikro:88,debug:80},{hardware:80,mikro:78,debug:85},
      {hardware:75,mikro:80,debug:78},{hardware:70,mikro:68,debug:72},
      {hardware:78,mikro:72,debug:75},{hardware:60,mikro:58,debug:55},
      {hardware:85,mikro:80,debug:88},{hardware:82,mikro:85,debug:84},
      {hardware:88,mikro:82,debug:86},{hardware:80,mikro:88,debug:82},
      {hardware:86,mikro:84,debug:85},{hardware:84,mikro:86,debug:84},
      {hardware:85,mikro:82,debug:88},{hardware:88,mikro:85,debug:82}
    ]);
    this.rebuildQrStudents();
  },
  rebuildQrStudents(){
    const all=this.get(this.KEYS.allSiswa)||[];
    const qs={};
    all.forEach(s=>{ if(s.nisn) qs[s.nisn]={name:s.nama,kelas:s.kelas,gender:s.jk,ekskul:s.ekskul}; });
    this.set(this.KEYS.qrStudents,qs);
    return qs;
  }
};

Store.init();

let allSiswa     = Store.get(Store.KEYS.allSiswa);
let siswaWebDev  = Store.get(Store.KEYS.siswaWebDev);
let siswaRobotik = Store.get(Store.KEYS.siswaRobotik);
let wdAttend     = Store.get(Store.KEYS.wdAttend);
let rbAttend     = Store.get(Store.KEYS.rbAttend);
let wdNilai      = Store.get(Store.KEYS.wdNilai);
let rbNilai      = Store.get(Store.KEYS.rbNilai);

function initials(n){ return n.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase(); }
function scoreColor(v){ return v>=80?'high':v>=65?'mid':'low'; }

function saveAllData(){
  Store.set(Store.KEYS.allSiswa,allSiswa);
  Store.set(Store.KEYS.siswaWebDev,siswaWebDev);
  Store.set(Store.KEYS.siswaRobotik,siswaRobotik);
  Store.set(Store.KEYS.wdAttend,wdAttend);
  Store.set(Store.KEYS.rbAttend,rbAttend);
  Store.set(Store.KEYS.wdNilai,wdNilai);
  Store.set(Store.KEYS.rbNilai,rbNilai);
  Store.rebuildQrStudents();
}

// ===== NAVIGATION =====
function showPage(id,el){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(i=>i.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  if(el) el.classList.add('active');
  // Re-render leaderboard setiap halaman nilai dibuka
  if(id==='webdev-nilai'){
    renderNilaiCards(siswaWebDev,wdNilai,'grid-webdev-nilai',{logika:'Logika',uiux:'UI/UX',project:'Project Akhir'});
    renderLeaderboard(siswaWebDev,wdNilai,'leaderboard-webdev',{logika:'Logika',uiux:'UI/UX',project:'Project Akhir'});
  }
  if(id==='robotik-nilai'){
    renderNilaiCards(siswaRobotik,rbNilai,'grid-robotik-nilai',{hardware:'Perakitan HW',mikro:'Pemrogram. Mikro',debug:'Troubleshooting'});
    renderLeaderboard(siswaRobotik,rbNilai,'leaderboard-robotik',{hardware:'Perakitan HW',mikro:'Pemrogram. Mikro',debug:'Troubleshooting'});
  }
}
function toggleSub(subId,el){
  const sub=document.getElementById(subId);
  const open=sub.style.display!=='none';
  sub.style.display=open?'none':'block';
  if(!open) el.classList.add('active'); else el.classList.remove('active');
}

// ===== NOTIF =====
function toggleNotif(){ document.getElementById('notif-panel').classList.toggle('open'); }
document.addEventListener('click',function(e){
  if(!document.getElementById('notif-btn').contains(e.target))
    document.getElementById('notif-panel').classList.remove('open');
});

document.getElementById('today-date').textContent=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});

// ===== MINI CHART =====
const chartDays=['Sen','Sel','Rab','Kam','Jum'],chartData=[142,138,145,141,142];
const maxD=Math.max(...chartData);
const mc=document.getElementById('mini-chart-dash'),ml=document.getElementById('mini-chart-labels');
if(mc&&ml){chartDays.forEach((d,i)=>{
  const pct=Math.round((chartData[i]/maxD)*100);
  const bar=document.createElement('div');bar.className='mini-bar';bar.style.height=pct+'%';bar.style.flex='1';bar.title=d+': '+chartData[i]+' hadir';mc.appendChild(bar);
  const lbl=document.createElement('div');lbl.className='mini-bar-label';lbl.style.flex='1';lbl.textContent=d;ml.appendChild(lbl);
});}

// ===== TABEL SISWA =====
function renderSiswa(filter){
  const tbody=document.getElementById('tbody-siswa');if(!tbody)return;
  const data=filter?allSiswa.filter(s=>s.kelas===filter):allSiswa;
  tbody.innerHTML='';
  data.forEach((s,i)=>{
    let ex='';
    if(s.ekskul==='webdev') ex='<span class="ekskul-tag tag-webdev">Web Dev</span>';
    else if(s.ekskul==='robotik') ex='<span class="ekskul-tag tag-robotik">Robotik</span>';
    else ex='<span class="ekskul-tag tag-none">—</span>';
    tbody.innerHTML+=`<tr>
      <td style="color:var(--text-muted)">${i+1}</td>
      <td><div class="photo-placeholder">${initials(s.nama)}</div></td>
      <td style="font-weight:500">${s.nama}</td>
      <td style="font-family:monospace;font-size:11px;color:var(--text-muted)">${s.nisn}</td>
      <td><span class="badge badge-gray">${s.kelas}</span></td>
      <td style="color:var(--text-secondary)">${s.jk==='L'?'Laki-laki':'Perempuan'}</td>
      <td>${ex}</td>
      <td><div style="display:flex;gap:6px">
        <button class="btn btn-ghost" style="padding:4px 8px;font-size:11px" onclick="openAdminModal('${s.nisn}')">✏️ Edit</button>
        <button style="padding:4px 8px;font-size:11px;background:rgba(255,77,109,0.15);color:var(--danger);border:1px solid rgba(255,77,109,0.3);border-radius:6px;cursor:pointer" onclick="deleteSiswa('${s.nisn}')">🗑</button>
      </div></td></tr>`;
  });
  const c=document.getElementById('siswa-count');if(c) c.textContent='Menampilkan '+data.length+' siswa';
}
function filterSiswa(val){renderSiswa(val);}

function deleteSiswa(nisn){
  const s=allSiswa.find(x=>x.nisn===nisn);if(!s)return;
  if(!confirm('Hapus data siswa "'+s.nama+'"?')) return;
  allSiswa=allSiswa.filter(x=>x.nisn!==nisn);
  saveAllData(); renderSiswa();
  showToastGlobal('🗑 '+s.nama+' berhasil dihapus.','error');
}

// ===== ABSENSI =====
function statusEl(s){
  if(s==='H') return '<div class="chk hadir"><span class="hadir-icon">✓</span></div>';
  if(s==='A') return '<div class="chk alpha"><span class="alpha-icon">✕</span></div>';
  return '<div class="chk sakit"><span class="sakit-icon">S</span></div>';
}

function renderAbsensiTable(arr,names,tbodyId){
  const tbody=document.getElementById(tbodyId);if(!tbody)return;
  tbody.innerHTML='';
  arr.forEach((row,si)=>{
    if(!names[si]) return;
    const total=row.filter(s=>'H'===s).length;
    let tds='';
    row.forEach((s,pi)=>{ tds+=`<td class="check-cell" onclick="clickAttend('${tbodyId}',${si},${pi})">${statusEl(s)}</td>`; });
    const warn=row.filter(s=>s==='A').length>=3?' ⚠️':'';
    tbody.innerHTML+=`<tr>
      <td style="font-weight:500;font-size:12px;min-width:140px">
        <span ondblclick="editNamaSiswa('${tbodyId}',${si},this)" title="Double-klik untuk edit nama" style="cursor:pointer">${names[si]}${warn}</span>
      </td>
      ${tds}
      <td style="text-align:center"><span class="total-hadir">${total}/8</span></td>
      <td style="text-align:center">
        <div style="display:flex;gap:4px;justify-content:center">
          <button onclick="editNamaSiswa('${tbodyId}',${si},this.closest('tr').querySelector('span'))" title="Edit nama" style="padding:2px 6px;font-size:10px;background:rgba(0,247,255,0.1);color:var(--aqua);border:1px solid rgba(0,247,255,0.3);border-radius:4px;cursor:pointer">✏️</button>
          <button onclick="hapusSiswaAbsensi('${tbodyId}',${si})" title="Hapus siswa" style="padding:2px 6px;font-size:10px;background:rgba(255,77,109,0.1);color:var(--danger);border:1px solid rgba(255,77,109,0.3);border-radius:4px;cursor:pointer">🗑</button>
        </div>
      </td>
    </tr>`;
  });
}

function editNamaSiswa(tbodyId, si, el) {
  const isWd = tbodyId === 'tbody-webdev';
  const siswaArr = isWd ? siswaWebDev : siswaRobotik;
  if (!siswaArr[si]) return;
  const currentName = siswaArr[si].nama;
  const input = document.createElement('input');
  input.type = 'text'; input.value = currentName;
  input.style.cssText = 'width:120px;background:var(--bg-secondary);border:1px solid var(--aqua);color:var(--text-primary);border-radius:4px;font-size:12px;padding:2px 6px;font-family:inherit';
  el.replaceWith(input); input.focus(); input.select();
  function commit() {
    const newName = input.value.trim() || currentName;
    siswaArr[si].nama = newName;
    // Sync ke allSiswa juga
    const ekskul = isWd ? 'webdev' : 'robotik';
    const match = allSiswa.find(s => s.ekskul === ekskul && s.nama === currentName);
    if (match) match.nama = newName;
    saveAllData();
    renderAbsensiTable(isWd?wdAttend:rbAttend, siswaArr.map(s=>s.nama), tbodyId);
    showToastGlobal('✅ Nama berhasil diubah ke "' + newName + '"', 'success');
  }
  input.addEventListener('blur', commit);
  input.addEventListener('keydown', e => { if(e.key==='Enter') input.blur(); if(e.key==='Escape'){input.value=currentName;input.blur();} });
}

function hapusSiswaAbsensi(tbodyId, si) {
  const isWd = tbodyId === 'tbody-webdev';
  const siswaArr = isWd ? siswaWebDev : siswaRobotik;
  const attendArr = isWd ? wdAttend : rbAttend;
  const nilaiArr = isWd ? wdNilai : rbNilai;
  if (!siswaArr[si]) return;
  if (!confirm('Hapus "' + siswaArr[si].nama + '" dari daftar ' + (isWd?'Web Developer':'Robotik') + '?')) return;
  const nama = siswaArr[si].nama;
  siswaArr.splice(si, 1);
  attendArr.splice(si, 1);
  if (nilaiArr[si] !== undefined) nilaiArr.splice(si, 1);
  if (isWd) { wdAttend = attendArr; wdNilai = nilaiArr; siswaWebDev = siswaArr; }
  else { rbAttend = attendArr; rbNilai = nilaiArr; siswaRobotik = siswaArr; }
  saveAllData();
  renderAbsensiTable(isWd?wdAttend:rbAttend, siswaArr.map(s=>s.nama), tbodyId);
  showToastGlobal('🗑 ' + nama + ' dihapus dari daftar.', 'error');
}

function tambahSiswaAbsensi(tbodyId) {
  const isWd = tbodyId === 'tbody-webdev';
  const siswaArr = isWd ? siswaWebDev : siswaRobotik;
  const attendArr = isWd ? wdAttend : rbAttend;
  const nilaiArr = isWd ? wdNilai : rbNilai;
  const nama = prompt('Nama siswa baru:');
  if (!nama || !nama.trim()) return;
  const kelas = prompt('Kelas (misal: XI-A, XII):') || 'XII';
  const nisn = 'MANUAL_' + Date.now();
  siswaArr.push({ nama: nama.trim(), kelas });
  attendArr.push(['H','H','H','H','H','H','H','H']);
  if (isWd) nilaiArr.push({logika:75,uiux:75,project:75});
  else nilaiArr.push({hardware:75,mikro:75,debug:75});
  allSiswa.push({ nama: nama.trim(), nisn, kelas, jk: 'L', ekskul: isWd ? 'webdev' : 'robotik' });
  if (isWd) { wdAttend = attendArr; wdNilai = nilaiArr; siswaWebDev = siswaArr; }
  else { rbAttend = attendArr; rbNilai = nilaiArr; siswaRobotik = siswaArr; }
  saveAllData();
  renderAbsensiTable(isWd?wdAttend:rbAttend, siswaArr.map(s=>s.nama), tbodyId);
  showToastGlobal('✅ ' + nama.trim() + ' berhasil ditambahkan!', 'success');
}

function clickAttend(tbodyId,si,pi){
  const isWd=tbodyId==='tbody-webdev';
  const arr=isWd?wdAttend:rbAttend;
  const cycle={'H':'A','A':'S','S':'H'};
  arr[si][pi]=cycle[arr[si][pi]];
  Store.set(isWd?Store.KEYS.wdAttend:Store.KEYS.rbAttend,arr);
  renderAbsensiTable(arr,(isWd?siswaWebDev:siswaRobotik).map(s=>s.nama),tbodyId);
}

// ===== NILAI CARDS (editable) =====
function renderNilaiCards(siswa,nilai,containerId,labels){
  const container=document.getElementById(containerId);if(!container)return;
  container.innerHTML='';
  siswa.forEach((s,i)=>{
    if(!nilai[i]) return;
    const n=nilai[i],keys=Object.keys(n);
    const avg=Math.round(keys.reduce((a,k)=>a+n[k],0)/keys.length);
    let scoresHtml=keys.map(k=>{
      const pct=n[k];
      const isWd=containerId==='grid-webdev-nilai';
      return `<div class="score-row"><span class="score-label">${labels[k]||k}</span>
        <span class="score-val ${scoreColor(pct)}" style="cursor:pointer" title="Klik untuk edit"
          onclick="editNilai('${containerId}',${i},'${k}',this)">${pct}</span></div>
        <div class="score-bar-wrap"><div class="score-bar" style="width:${pct}%;background:${pct>=80?'var(--aqua)':pct>=65?'var(--warning)':'var(--danger)'}"></div></div>`;
    }).join('');
    const isTop=avg===Math.max(...nilai.map(n2=>{const ks=Object.keys(n2);return Math.round(ks.reduce((a,k)=>a+n2[k],0)/ks.length);}));
    container.innerHTML+=`<div class="student-card${isTop?' student-card-top':''}">
      <div class="student-card-head"><div class="student-avatar">${initials(s.nama)}</div>
      <div><div class="student-name">${s.nama}</div><div style="font-size:10px;color:var(--text-muted);margin-top:2px">${s.kelas}</div></div></div>
      ${scoresHtml}
      <div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:10px;color:var(--text-muted)">Rata-rata</span>
        <span class="score-val ${scoreColor(avg)}" style="font-size:15px;font-family:'Rajdhani',sans-serif;font-weight:700">${avg}</span>
      </div></div>`;
  });
}

function editNilai(containerId, siswaIdx, key, el) {
  const isWd = containerId === 'grid-webdev-nilai';
  const nilaiArr = isWd ? wdNilai : rbNilai;
  const current = nilaiArr[siswaIdx][key];
  const input = document.createElement('input');
  input.type = 'number'; input.min = 0; input.max = 100;
  input.value = current;
  input.style.cssText = 'width:44px;background:var(--bg-secondary);border:1px solid var(--aqua);color:var(--aqua);border-radius:4px;font-size:13px;font-weight:700;text-align:center;padding:1px 4px;font-family:Rajdhani,sans-serif';
  el.replaceWith(input);
  input.focus(); input.select();
  function commit() {
    let val = parseInt(input.value);
    if (isNaN(val)) val = current;
    val = Math.max(0, Math.min(100, val));
    nilaiArr[siswaIdx][key] = val;
    if (isWd) { wdNilai = nilaiArr; Store.set(Store.KEYS.wdNilai, wdNilai); }
    else { rbNilai = nilaiArr; Store.set(Store.KEYS.rbNilai, rbNilai); }
    const labels = isWd ? {logika:'Logika',uiux:'UI/UX',project:'Project Akhir'} : {hardware:'Perakitan HW',mikro:'Pemrogram. Mikro',debug:'Troubleshooting'};
    renderNilaiCards(isWd?siswaWebDev:siswaRobotik, nilaiArr, containerId, labels);
    renderLeaderboard(isWd?siswaWebDev:siswaRobotik, nilaiArr,
      isWd?'leaderboard-webdev':'leaderboard-robotik', labels);
    showToastGlobal('✅ Nilai berhasil diperbarui!','success');
  }
  input.addEventListener('blur', commit);
  input.addEventListener('keydown', e => { if(e.key==='Enter') input.blur(); if(e.key==='Escape'){input.blur();} });
}

// ===== LEADERBOARD PERINGKAT NILAI (PODIUM STYLE) =====
function renderLeaderboard(siswa, nilai, containerId, labels) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const ranked = siswa.map((s, i) => {
    if (!nilai[i]) return null;
    const n = nilai[i], keys = Object.keys(n);
    const avg = Math.round(keys.reduce((a, k) => a + n[k], 0) / keys.length);
    return { nama: s.nama, kelas: s.kelas, nilai: n, avg, keys };
  }).filter(Boolean);
  ranked.sort((a, b) => b.avg - a.avg);

  const GOLD   = { col:'#FFD700', glow:'rgba(255,215,0,0.35)',   bg:'rgba(255,215,0,0.10)',   h:'130px', label:'1', crown:'👑' };
  const SILVER = { col:'#C0C0C0', glow:'rgba(192,192,192,0.25)', bg:'rgba(192,192,192,0.08)', h:'100px', label:'2', crown:'🥈' };
  const BRONZE = { col:'#CD7F32', glow:'rgba(205,127,50,0.25)',  bg:'rgba(205,127,50,0.08)',  h:'80px',  label:'3', crown:'🥉' };

  function podiumCard(s, rank, medal) {
    if (!s) return '<div class="lb-podium-slot"></div>';
    const detailCols = s.keys.map(k =>
      `<div class="lb-detail-item"><span class="lb-detail-label">${labels[k]||k}</span><span style="font-size:11px;font-weight:700;color:${medal.col}">${s.nilai[k]}</span></div>`
    ).join('');
    return `
    <div class="lb-podium-card" style="--medal-col:${medal.col};--medal-glow:${medal.glow};--medal-bg:${medal.bg};--podium-h:${medal.h}">
      <div class="lb-podium-crown">${medal.crown}</div>
      <div class="lb-podium-avatar" style="border-color:${medal.col};box-shadow:0 0 16px ${medal.glow}">
        ${initials(s.nama)}
      </div>
      <div class="lb-podium-name">${s.nama}</div>
      <div class="lb-podium-avg" style="color:${medal.col}">${s.avg}</div>
      <div class="lb-podium-details">${detailCols}</div>
      <div class="lb-podium-base" style="height:${medal.h};background:linear-gradient(180deg,${medal.bg},rgba(0,0,0,0.25));border-color:${medal.col}40">
        <span class="lb-podium-num" style="color:${medal.col}">${medal.label}</span>
      </div>
    </div>`;
  }

  // podium order: 2nd left, 1st center, 3rd right
  const top3Html = `
  <div class="lb-podium-stage">
    ${podiumCard(ranked[1], 1, SILVER)}
    ${podiumCard(ranked[0], 0, GOLD)}
    ${podiumCard(ranked[2], 2, BRONZE)}
  </div>`;

  // Rows for rank 4+
  let rowsHtml = '';
  ranked.slice(3).forEach((s, i) => {
    const rank = i + 4;
    const barColor = s.avg >= 80 ? 'var(--aqua)' : s.avg >= 65 ? 'var(--warning)' : 'var(--danger)';
    const avgColor = s.avg >= 80 ? 'var(--aqua)' : s.avg >= 65 ? 'var(--warning)' : 'var(--danger)';
    const detailCols = s.keys.map(k =>
      `<div class="lb-detail-item"><span class="lb-detail-label">${labels[k]||k}</span><span style="font-size:11px;font-weight:700;color:var(--text-secondary)">${s.nilai[k]}</span></div>`
    ).join('');
    rowsHtml += `
    <div class="leaderboard-row">
      <div class="lb-rank-badge" style="color:var(--text-muted)">${rank}</div>
      <div class="lb-avatar">${initials(s.nama)}</div>
      <div class="lb-info">
        <div class="lb-name">${s.nama}</div>
        <div class="lb-detail-cols">${detailCols}</div>
        <div class="lb-bar-wrap"><div class="lb-bar" style="width:${s.avg}%;background:${barColor}"></div></div>
      </div>
      <div class="lb-avg-col">
        <span style="font-size:18px;font-family:'Rajdhani',sans-serif;font-weight:700;color:${avgColor}">${s.avg}</span>
        <span style="font-size:9px;color:var(--text-muted);display:block;text-align:center">rata-rata</span>
      </div>
    </div>`;
  });

  container.innerHTML = top3Html + (rowsHtml ? `<div class="lb-rest-list">${rowsHtml}</div>` : '');
}

// ===== GLOBAL SEARCH =====
function globalSearch(q){
  if(!q){renderSiswa();return;}
  showPage('siswa',null);
  const match=allSiswa.filter(s=>s.nama.toLowerCase().includes(q.toLowerCase())||s.nisn.toLowerCase().includes(q.toLowerCase()));
  const tbody=document.getElementById('tbody-siswa');if(!tbody)return;
  tbody.innerHTML='';
  match.forEach((s,i)=>{
    let ex='';
    if(s.ekskul==='webdev') ex='<span class="ekskul-tag tag-webdev">Web Dev</span>';
    else if(s.ekskul==='robotik') ex='<span class="ekskul-tag tag-robotik">Robotik</span>';
    else ex='<span class="ekskul-tag tag-none">—</span>';
    tbody.innerHTML+=`<tr>
      <td style="color:var(--text-muted)">${i+1}</td>
      <td><div class="photo-placeholder">${initials(s.nama)}</div></td>
      <td style="font-weight:500">${s.nama}</td>
      <td style="font-family:monospace;font-size:11px;color:var(--text-muted)">${s.nisn}</td>
      <td><span class="badge badge-gray">${s.kelas}</span></td>
      <td style="color:var(--text-secondary)">${s.jk==='L'?'Laki-laki':'Perempuan'}</td>
      <td>${ex}</td>
      <td><div style="display:flex;gap:6px">
        <button class="btn btn-ghost" style="padding:4px 8px;font-size:11px" onclick="openAdminModal('${s.nisn}')">✏️ Edit</button>
        <button style="padding:4px 8px;font-size:11px;background:rgba(255,77,109,0.15);color:var(--danger);border:1px solid rgba(255,77,109,0.3);border-radius:6px;cursor:pointer" onclick="deleteSiswa('${s.nisn}')">🗑</button>
      </div></td></tr>`;
  });
  const c=document.getElementById('siswa-count');if(c) c.textContent=match.length+' hasil pencarian';
}

// ===== TOAST =====
let _toastTimer;
function showToastGlobal(msg,type='success'){
  let el=document.getElementById('global-toast');
  if(!el){
    el=document.createElement('div');el.id='global-toast';
    el.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--bg-card);border:1px solid var(--border);border-radius:10px;padding:12px 20px;font-size:13px;color:var(--text-primary);z-index:9999;box-shadow:0 8px 30px rgba(0,0,0,0.5);transition:opacity 0.3s;opacity:0;pointer-events:none;max-width:440px;text-align:center;';
    document.body.appendChild(el);
  }
  el.textContent=msg;
  el.style.borderColor=type==='success'?'var(--aqua-border)':type==='error'?'rgba(255,77,109,0.4)':'rgba(255,169,64,0.4)';
  el.style.opacity='1';
  clearTimeout(_toastTimer);
  _toastTimer=setTimeout(()=>{el.style.opacity='0';},3500);
}

// ============================================================
// ADMIN PANEL MODAL
// ============================================================
function openAdminModal(nisn=''){
  document.getElementById('admin-modal').style.display='flex';
  if(nisn){
    const s=allSiswa.find(x=>x.nisn===nisn);
    if(s){
      document.getElementById('modal-title').textContent='Edit Data Siswa';
      document.getElementById('admin-id').value=s.nisn;
      document.getElementById('admin-nama').value=s.nama;
      document.getElementById('admin-nisn').value=s.nisn;
      document.getElementById('admin-kelas').value=s.kelas;
      document.getElementById('admin-jk').value=s.jk;
      document.getElementById('admin-ekskul').value=s.ekskul;
    }
  } else {
    document.getElementById('modal-title').textContent='Tambah Siswa Baru';
    ['admin-id','admin-nama','admin-nisn'].forEach(id=>document.getElementById(id).value='');
    document.getElementById('admin-kelas').value='X-A';
    document.getElementById('admin-jk').value='L';
    document.getElementById('admin-ekskul').value='none';
  }
}
function closeAdminModal(){ document.getElementById('admin-modal').style.display='none'; }

document.getElementById('admin-modal').addEventListener('click',function(e){
  if(e.target===this) closeAdminModal();
});

function saveAdminSiswa(){
  const oldNisn=document.getElementById('admin-id').value;
  const nama=document.getElementById('admin-nama').value.trim();
  const nisn=document.getElementById('admin-nisn').value.trim();
  const kelas=document.getElementById('admin-kelas').value;
  const jk=document.getElementById('admin-jk').value;
  const ekskul=document.getElementById('admin-ekskul').value;

  if(!nama||!nisn){ showToastGlobal('⚠️ Nama dan NISN tidak boleh kosong!','warning'); return; }

  const dup=allSiswa.find(s=>s.nisn===nisn&&s.nisn!==oldNisn);
  if(dup){ showToastGlobal('⚠️ NISN "'+nisn+'" sudah dipakai oleh '+dup.nama+'!','error'); return; }

  if(oldNisn){
    const idx=allSiswa.findIndex(s=>s.nisn===oldNisn);
    if(idx!==-1) allSiswa[idx]={nama,nisn,kelas,jk,ekskul};
    showToastGlobal('✅ Data '+nama+' berhasil diperbarui!','success');
  } else {
    allSiswa.push({nama,nisn,kelas,jk,ekskul});
    if(ekskul==='webdev'){
      siswaWebDev.push({nama,kelas});
      wdNilai.push({logika:75,uiux:75,project:75});
      wdAttend.push(['H','H','H','H','H','H','H','H']);
    } else if(ekskul==='robotik'){
      siswaRobotik.push({nama,kelas});
      rbNilai.push({hardware:75,mikro:75,debug:75});
      rbAttend.push(['H','H','H','H','H','H','H','H']);
    }
    showToastGlobal('✅ Siswa '+nama+' berhasil ditambahkan!','success');
  }

  saveAllData();
  closeAdminModal();
  renderSiswa();
  renderAbsensiTable(wdAttend,siswaWebDev.map(s=>s.nama),'tbody-webdev');
  renderAbsensiTable(rbAttend,siswaRobotik.map(s=>s.nama),'tbody-robotik');
  renderNilaiCards(siswaWebDev,wdNilai,'grid-webdev-nilai',{logika:'Logika',uiux:'UI/UX',project:'Project Akhir'});
  renderNilaiCards(siswaRobotik,rbNilai,'grid-robotik-nilai',{hardware:'Perakitan HW',mikro:'Pemrogram. Mikro',debug:'Troubleshooting'});
  renderLeaderboard(siswaWebDev,wdNilai,'leaderboard-webdev',{logika:'Logika',uiux:'UI/UX',project:'Project Akhir'});
  renderLeaderboard(siswaRobotik,rbNilai,'leaderboard-robotik',{hardware:'Perakitan HW',mikro:'Pemrogram. Mikro',debug:'Troubleshooting'});
}

// ============================================================
// QR SCANNER MODULE
// ============================================================
(function(){
  if(!window.AbortSignal||!AbortSignal.timeout){
    AbortSignal.timeout=function(ms){const c=new AbortController();setTimeout(()=>c.abort(),ms);return c.signal;};
  }
  const QR_SERVER='http://localhost:5000',QR_BATAS='15:00';
  const QR_TODAY=new Date().toLocaleDateString('id-ID');
  const QR_ATTEND_KEY='qr_absensi_v2';

  function getQrStudents(){ return Store.get(Store.KEYS.qrStudents)||{}; }

  let qrAttendance=[],currentQrTab='robotik',qrServerOnline=false;
  let qrLastScan={nis:'',time:0},qrScanner=null,qrInitDone=false;
  let qrClockInterval=null,qrSyncInterval=null;

  function qrLoadLocal(){
    try{const s=JSON.parse(localStorage.getItem(QR_ATTEND_KEY)||'{}');if(s.date===QR_TODAY)return s.records||[];}catch(e){}
    return [];
  }
  function qrSaveLocal(){ localStorage.setItem(QR_ATTEND_KEY,JSON.stringify({date:QR_TODAY,records:qrAttendance})); }

  qrAttendance=qrLoadLocal();

  function qrStartClock(){
    if(qrClockInterval)return;
    function tick(){const now=new Date(),p=n=>String(n).padStart(2,'0'),el=document.getElementById('qr-live-clock');if(el)el.textContent=p(now.getHours())+':'+p(now.getMinutes())+':'+p(now.getSeconds())+' WIB';}
    tick();qrClockInterval=setInterval(tick,1000);
  }

  function qrSetServer(online,msg,sub){
    qrServerOnline=online;
    const dot=document.getElementById('qr-s-dot'),text=document.getElementById('qr-s-text'),subEl=document.getElementById('qr-s-sub');
    if(!dot)return;
    dot.className='s-dot'+(online?'':' offline');text.className='s-text'+(online?'':' offline');
    text.textContent=msg;subEl.textContent=sub;
  }

  async function qrCheckServer(){
    try{const res=await fetch(QR_SERVER+'/stats',{signal:AbortSignal.timeout(2000)});
      if(res.ok){qrSetServer(true,'🗂 Excel Terhubung — data tersimpan otomatis','absensi_realtime.xlsx');await qrSyncFromServer();return true;}
    }catch(e){}
    qrSetServer(false,'💾 Mode Offline — data tersimpan di browser','Data aman. Server opsional untuk export Excel.');
    return false;
  }

  async function qrSyncFromServer(){
    try{const res=await fetch(QR_SERVER+'/records',{signal:AbortSignal.timeout(3000)});if(!res.ok)return;
      const data=await res.json();const qs=getQrStudents();
      if(Array.isArray(data.records)){
        qrAttendance=data.records.map(r=>({
          nis:String(r.nis),name:r.nama||(qs[String(r.nis)]?.name)||'Unknown',
          kelas:r.kelas||'-',gender:r.gender||'-',time:r.jam||'--:--',
          status:(r.status||'hadir').toLowerCase(),ekskul:qs[String(r.nis)]?.ekskul||r.ekskul||'none'
        }));qrSaveLocal();qrRenderTable();
      }
    }catch(e){}
  }

  function qrGetTime(){const now=new Date();return String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');}
  function qrIsLate(t){return t>QR_BATAS;}

  let qrToastTimer;
  function qrShowToast(msg,type='success'){
    const el=document.getElementById('qr-toast');if(!el)return;
    el.textContent=msg;el.className='qr-toast '+type;
    clearTimeout(qrToastTimer);qrToastTimer=setTimeout(()=>{el.className='qr-toast';},5000);
  }

  // PROSES NIS — auto-pisah ke tab berdasarkan ekskul
  async function qrProcessNIS(nis){
    const qs=getQrStudents();
    // Debug: tampilkan NISN yang dicari dan daftar yang tersedia
    if(!qs[nis]){
      const total=Object.keys(qs).length;
      const hint=total>0?` (${total} siswa terdaftar: ${Object.keys(qs).slice(0,3).join(', ')}...)`:'';
      qrShowToast('❌ NISN "'+nis+'" tidak ditemukan!'+hint,'error');
      console.warn('[QR] NISN tidak ditemukan:',nis,'| Tersedia:',Object.keys(qs));
      return;
    }
    const already=qrAttendance.find(a=>a.nis===nis);
    if(already){qrShowToast('⚠️ '+qs[nis].name+' sudah absen pukul '+already.time,'warning');return;}

    const time=qrGetTime(),status=qrIsLate(time)?'terlambat':'hadir';
    const emoji=status==='hadir'?'✅':'⚠️';
    const siswaData=qs[nis];
    const ekskul=siswaData.ekskul||'none';
    const kategoriLabel=ekskul==='webdev'?'Web Developer':ekskul==='robotik'?'Robotik':'-';

    if(qrServerOnline){
      try{
        const res=await fetch(QR_SERVER+'/absen',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nis}),signal:AbortSignal.timeout(4000)});
        const d=await res.json();
        if(!d.ok){if(d.duplicate){qrShowToast('⚠️ '+d.msg,'warning');return;}qrShowToast('❌ '+d.msg,'error');return;}
        qrAttendance.unshift({nis,name:d.name,kelas:d.kelas,gender:d.gender||'-',time:d.jam,status:d.status.toLowerCase(),ekskul});
        qrSaveLocal();qrAutoSwitchTab(ekskul);qrRenderTable();
        qrShowToast(emoji+' '+d.name+' ['+kategoriLabel+'] pukul '+d.jam+' ✅ Tersimpan ke Excel!',status==='hadir'?'success':'warning');
        return;
      }catch(e){qrSetServer(false,'⚠️ Server terputus — Mode Offline','Data tersimpan di browser');}
    }

    // Offline fallback
    qrAttendance.unshift({nis,name:siswaData.name,kelas:siswaData.kelas,gender:siswaData.gender,time,status,ekskul});
    qrSaveLocal();
    qrAutoSwitchTab(ekskul);
    qrRenderTable();
    qrShowToast(emoji+' '+siswaData.name+' ['+kategoriLabel+'] pukul '+time+' ['+status.toUpperCase()+']',status==='hadir'?'success':'warning');
  }

  function qrAutoSwitchTab(ekskul){
    if(ekskul==='robotik'||ekskul==='webdev'){
      currentQrTab=ekskul;
      document.getElementById('btn-tab-robotik').classList.remove('active');
      document.getElementById('btn-tab-webdev').classList.remove('active');
      document.getElementById('btn-tab-'+ekskul).classList.add('active');
    }
  }

  window.qrSwitchTab=function(tab){
    currentQrTab=tab;
    document.getElementById('btn-tab-robotik').classList.remove('active');
    document.getElementById('btn-tab-webdev').classList.remove('active');
    document.getElementById('btn-tab-'+tab).classList.add('active');
    qrRenderTable();
  };

  window.qrRenderTable=function(){
    const q=(document.getElementById('qr-search')||{}).value||'';
    let filtered=qrAttendance.filter(a=>a.name.toLowerCase().includes(q.toLowerCase())||a.nis.includes(q));
    filtered=filtered.filter(a=>a.ekskul===currentQrTab);
    const tbody=document.getElementById('qr-tbody'),noData=document.getElementById('qr-no-data');
    if(!tbody)return;
    if(filtered.length===0){tbody.innerHTML='';noData.style.display='block';}
    else{
      noData.style.display='none';
      tbody.innerHTML=filtered.map((a,i)=>{
        const sc=a.status==='hadir'?'<span class="badge badge-aqua">● HADIR</span>':'<span class="badge badge-amber">◐ TERLAMBAT</span>';
        return '<tr class="qr-new-row"><td style="color:var(--text-muted);font-size:11px">'+(i+1)+'</td>'
          +'<td><span class="nis-tag">'+a.nis+'</span></td>'
          +'<td style="font-weight:500;font-size:13px">'+a.name+'</td>'
          +'<td><span class="badge badge-gray">'+(a.kelas||'-')+'</span></td>'
          +'<td style="font-family:monospace;color:var(--aqua);font-weight:700;font-size:12px">'+a.time+'</td>'
          +'<td>'+sc+'</td></tr>';
      }).join('');
    }
    const hadir=filtered.filter(a=>a.status==='hadir').length,telat=filtered.filter(a=>a.status==='terlambat').length;
    const h=document.getElementById('qr-count-hadir'),t=document.getElementById('qr-count-terlambat');
    if(h)h.textContent=hadir+' Hadir';if(t)t.textContent=telat+' Terlambat';
    // Badge count di tab button
    const rbTotal=qrAttendance.filter(a=>a.ekskul==='robotik').length;
    const wdTotal=qrAttendance.filter(a=>a.ekskul==='webdev').length;
    const btnRb=document.getElementById('btn-tab-robotik'),btnWd=document.getElementById('btn-tab-webdev');
    const badge=n=>n>0?` <span style="background:var(--aqua);color:#000;border-radius:10px;padding:1px 6px;font-size:10px;margin-left:4px;font-weight:700">${n}</span>`:'';
    if(btnRb)btnRb.innerHTML='Robotik'+badge(rbTotal);
    if(btnWd)btnWd.innerHTML='Web Developer'+badge(wdTotal);
  };

  window.qrSubmitManual=function(){
    const inp=document.getElementById('qr-manual-nis');if(!inp)return;
    const nis=inp.value.trim();if(!nis)return;
    qrProcessNIS(nis);inp.value='';
  };

  document.addEventListener('keydown',function(e){
    if(document.getElementById('page-qr-scanner')&&
       document.getElementById('page-qr-scanner').classList.contains('active')&&
       document.activeElement===document.getElementById('qr-manual-nis')&&e.key==='Enter')
      qrSubmitManual();
  });

  window.qrDownloadExcel=function(){
    if(qrServerOnline){window.open(QR_SERVER+'/download','_blank');return;}
    qrShowToast('⚠️ Server offline. Gunakan Export CSV.','warning');
  };

  window.qrExportCSV=function(){
    if(!qrAttendance.length){qrShowToast('⚠️ Tidak ada data untuk diexport!','warning');return;}
    const header=['No','NIS','Nama Siswa','Kelas','Gender','Jam Masuk','Status','Kategori','Tanggal'];
    const rows=qrAttendance.map((a,i)=>[i+1,a.nis,'"'+a.name+'"',a.kelas,a.gender||'-',a.time,a.status.toUpperCase(),
      a.ekskul==='webdev'?'Web Developer':a.ekskul==='robotik'?'Robotik':'-',QR_TODAY]);
    const csv=[header,...rows].map(r=>r.join(',')).join('\n');
    const blob=new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8;'});
    const url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download='absensi_qr_semua_'+new Date().toISOString().slice(0,10)+'.csv';
    link.click();URL.revokeObjectURL(url);
    qrShowToast('✅ CSV berhasil diexport!','success');
  };

  window.qrClearData=async function(){
    if(!confirm('Yakin hapus semua data kehadiran hari ini?'))return;
    if(qrServerOnline){try{await fetch(QR_SERVER+'/reset',{method:'POST',signal:AbortSignal.timeout(3000)});}catch(e){}}
    qrAttendance=[];qrSaveLocal();qrRenderTable();
    qrShowToast('🗑 Data kehadiran telah dihapus.','error');
  };

  function updateNisHint(){
    const hintEl=document.querySelector('.qr-hint');if(!hintEl)return;
    const qs=getQrStudents();const entries=Object.entries(qs);
    const listHtml=entries.map(([nis,s])=>`<span style="display:inline-block;margin:2px 0;color:var(--text-secondary)"><span style="color:var(--aqua);font-family:monospace;font-size:11px">${nis}</span> — ${s.name} <span class="ekskul-tag ${s.ekskul==='webdev'?'tag-webdev':s.ekskul==='robotik'?'tag-robotik':'tag-none'}" style="font-size:9px;padding:1px 5px">${s.ekskul==='webdev'?'WD':s.ekskul==='robotik'?'RB':'-'}</span></span><br>`).join('');
    const resetBtn=`<button onclick="window.qrResetStudentData()" style="margin-top:8px;padding:4px 10px;font-size:10px;background:rgba(255,169,64,0.15);color:var(--warning);border:1px solid rgba(255,169,64,0.3);border-radius:6px;cursor:pointer">🔄 Reset Data Siswa (jika NISN tidak terdeteksi)</button>`;
    hintEl.innerHTML='<strong>📋 Daftar NISN Terdaftar ('+entries.length+' siswa):</strong><br>'+listHtml+`<span style="color:var(--text-muted);font-size:10px;display:block;margin-top:6px">💡 Scan QR atau ketik NISN di atas. Batas waktu terlambat: ${QR_BATAS}.</span>`+resetBtn;
  }

  window.qrResetStudentData=function(){
    if(!confirm('Reset data siswa ke data default?\n\nIni akan menghapus perubahan manual di daftar siswa, tapi data absensi hari ini tetap aman.'))return;
    localStorage.removeItem(Store.KEYS.qrStudents);
    localStorage.removeItem(Store.KEYS.allSiswa);
    localStorage.setItem('edu_data_version', String(DATA_VERSION));
    Store.set(Store.KEYS.allSiswa, DEFAULT_ALL_SISWA);
    Store.rebuildQrStudents();
    updateNisHint();
    qrShowToast('✅ Data siswa berhasil direset! Coba scan ulang.','success');
  };

  window.initQRScanner=function(){
    qrStartClock();qrAttendance=qrLoadLocal();qrRenderTable();updateNisHint();
    if(!qrSyncInterval){
      qrCheckServer();
      qrSyncInterval=setInterval(async()=>{if(qrServerOnline)await qrSyncFromServer();else await qrCheckServer();},8000);
    }
    if(qrInitDone)return;qrInitDone=true;
    const camStatus=document.getElementById('qr-cam-status');
    if(typeof Html5Qrcode==='undefined'){if(camStatus)camStatus.textContent='⚠️ Library scanner tidak tersedia';return;}
    qrScanner=new Html5Qrcode('qr-reader');
    const cfg={fps:10,qrbox:{width:220,height:220}};
    function onScan(text){
      let nis=text.trim();
      if(nis.startsWith('ABSEN_MASUK|')){const parts={};nis.split('|').forEach(p=>{const idx=p.indexOf(':');if(idx!==-1)parts[p.slice(0,idx)]=p.slice(idx+1);});nis=parts['NIS']||nis;}
      const now=Date.now();if(nis===qrLastScan.nis&&now-qrLastScan.time<3000)return;
      qrLastScan={nis,time:now};qrProcessNIS(nis);
    }
    qrScanner.start({facingMode:'environment'},cfg,onScan,()=>{})
      .then(()=>{if(camStatus)camStatus.textContent='🟢 Kamera aktif';})
      .catch(()=>qrScanner.start({facingMode:'user'},cfg,onScan,()=>{})
        .then(()=>{if(camStatus)camStatus.textContent='🟢 Kamera aktif (depan)';})
        .catch(()=>{if(camStatus)camStatus.textContent='⚠️ Kamera tidak dapat diakses. Gunakan input manual.';qrShowToast('⚠️ Kamera tidak dapat diakses. Gunakan input manual NIS.','warning');}));
  };

  window.qrRenderTable();
})();

// ============================================================
// EXPORT FUNCTIONS
// ============================================================
window.exportNilai=function(ekskul){
  const isWd=ekskul==='webdev';
  const dataNilai=isWd?wdNilai:rbNilai,siswaList=isWd?siswaWebDev:siswaRobotik;
  const labels=isWd?{logika:'Logika',uiux:'UI/UX',project:'Project Akhir'}:{hardware:'Perakitan HW',mikro:'Pemrogram. Mikro',debug:'Troubleshooting'};
  const title=(isWd?'Nilai_Web_Developer':'Nilai_Robotik');
  const header=['Nama Siswa',...Object.values(labels),'Rata-rata'];
  const rows=siswaList.map((s,i)=>{const n=dataNilai[i];if(!n)return null;const keys=Object.keys(n);const avg=Math.round(keys.reduce((a,k)=>a+n[k],0)/keys.length);return[`"${s.nama}"`,...keys.map(k=>n[k]),avg];}).filter(Boolean);
  const csv=[header.join(','),...rows.map(r=>r.join(','))].join('\n');
  const blob=new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8;'});
  const url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download=title+'_'+new Date().toISOString().slice(0,10)+'.csv';link.click();URL.revokeObjectURL(url);
  showToastGlobal('✅ Nilai berhasil diexport!','success');
};

window.exportLaporan=function(){
  const header=['NISN','Nama Siswa','Kelas','Jenis Kelamin','Ekstrakulikuler'];
  const rows=allSiswa.map(s=>[`"${s.nisn}"`,`"${s.nama}"`,`"${s.kelas}"`,s.jk==='L'?'Laki-laki':'Perempuan',s.ekskul==='webdev'?'Web Developer':s.ekskul==='robotik'?'Robotik':'Tidak Ada']);
  const csv=[header.join(','),...rows.map(r=>r.join(','))].join('\n');
  const blob=new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8;'});
  const url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download='Laporan_Siswa_'+new Date().toISOString().slice(0,10)+'.csv';link.click();URL.revokeObjectURL(url);
  showToastGlobal('✅ Laporan berhasil diexport!','success');
};

// ===== SCHEDULED ALERTS =====
const scheduledEvents=[{date:"2026-04-24",title:"Rapat Guru Ekstrakulikuler"},{date:"2026-04-25",title:"Lomba Robotik Regional"},{date:"2026-04-26",title:"Workshop Web Dev"}];
function checkScheduledAlerts(){
  const todayStr=new Date().toISOString().slice(0,10);
  scheduledEvents.filter(e=>e.date===todayStr).forEach(e=>{
    const notifPanel=document.getElementById('notif-panel'),notifBadge=document.querySelector('.notif-badge');
    const entry=document.createElement('div');entry.className='notif-entry';
    entry.innerHTML=`<div class="notif-entry-text" style="color:var(--aqua)">📅 Hari ini: ${e.title}</div><div class="notif-entry-time">Jadwal Acara</div>`;
    if(notifPanel&&notifPanel.children[1])notifPanel.insertBefore(entry,notifPanel.children[1]);
    setTimeout(()=>showToastGlobal('📅 Acara Hari Ini: '+e.title,'success'),800);
    if(notifBadge)notifBadge.textContent=parseInt(notifBadge.textContent)+1;
  });
}

// ===== INIT =====
renderSiswa();
renderAbsensiTable(wdAttend,siswaWebDev.map(s=>s.nama),'tbody-webdev');
renderAbsensiTable(rbAttend,siswaRobotik.map(s=>s.nama),'tbody-robotik');
renderNilaiCards(siswaWebDev,wdNilai,'grid-webdev-nilai',{logika:'Logika',uiux:'UI/UX',project:'Project Akhir'});
renderNilaiCards(siswaRobotik,rbNilai,'grid-robotik-nilai',{hardware:'Perakitan HW',mikro:'Pemrogram. Mikro',debug:'Troubleshooting'});
checkScheduledAlerts();

// ═══════════════════════════════════════════════
// PROYEK SISWA — Dashboard Manajemen Proyek
// ═══════════════════════════════════════════════

(function() {

const WEB_KEY = 'edutrack_proyek_web_v3';
const ROB_KEY = 'edutrack_proyek_rob_v3';
const DAY_ID  = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const MON_ID  = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const FILE_ICONS = { html:'🌐',css:'🎨',js:'⚡',ts:'💎',jsx:'⚛️',tsx:'⚛️',zip:'📦',json:'📋',vue:'💚',py:'🐍',php:'🐘' };

let webEntries = [];
let robEntries = [];
let robNewImg  = null;
let pryEditTarget = null;
let pryEditNewImg  = null;
let pryEditNewFile = null;

function load() {
  try { webEntries = JSON.parse(localStorage.getItem(WEB_KEY)) || []; } catch { webEntries = []; }
  try { robEntries = JSON.parse(localStorage.getItem(ROB_KEY)) || []; } catch { robEntries = []; }
}
function persist(t) {
  if (t==='web') localStorage.setItem(WEB_KEY, JSON.stringify(webEntries));
  else           localStorage.setItem(ROB_KEY, JSON.stringify(robEntries));
}

function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function fmtSz(b){ return b<1024?b+' B':b<1048576?(b/1024).toFixed(1)+' KB':(b/1048576).toFixed(1)+' MB'; }
function fileIcon(n){ const e=(n||'').split('.').pop().toLowerCase(); return FILE_ICONS[e]||'📄'; }

function webOpen(d){ return d===3||d===6; }
function robOpen(d){ return d===4; }

// ── Init (called when page is shown) ──
window.proyekInitPage = function() {
  load();
  const now = new Date();
  const dow = now.getDay();
  const dayName = DAY_ID[dow];
  const dateStr = `${dayName}, ${now.getDate()} ${MON_ID[now.getMonth()]} ${now.getFullYear()}`;

  const el = id => document.getElementById(id);

  el('pry-today-label').textContent = 'Hari ini: ' + dateStr;

  // Day badge
  const badge = el('pry-day-badge');
  if (webOpen(dow) && robOpen(dow)) { badge.textContent = dayName+' — Semua Aktif'; badge.style.color='var(--aqua)'; badge.style.borderColor='var(--aqua-border)'; }
  else if (webOpen(dow))            { badge.textContent = dayName+' — Web Dev'; badge.style.color='var(--aqua)'; badge.style.borderColor='var(--aqua-border)'; }
  else if (robOpen(dow))            { badge.textContent = dayName+' — Robotik'; badge.style.color='var(--warning)'; badge.style.borderColor='rgba(255,169,64,.4)'; }
  else                               { badge.textContent = dayName+' — Libur Input'; badge.style.color='var(--text-muted)'; }

  // Schedule banner
  const schBanner = el('pry-schedule-banner');
  const wO = webOpen(dow), rO = robOpen(dow);
  el('pry-sch-icon').textContent = (wO||rO) ? '🟢' : '🔒';
  if (wO||rO) {
    el('pry-sch-title').textContent = 'Hari Aktif — '+dayName;
    el('pry-sch-desc').textContent  = 'Upload tersedia untuk kategori:';
    schBanner.style.borderColor = wO&&rO ? 'var(--aqua-border)' : wO ? 'var(--aqua-border)' : 'rgba(255,169,64,.4)';
    schBanner.style.background  = 'var(--bg-card)';
  } else {
    el('pry-sch-title').textContent = 'Libur Input — '+dayName;
    el('pry-sch-desc').textContent  = 'Tidak ada sesi upload hari ini';
    schBanner.style.borderColor = 'var(--border)';
  }
  el('pry-sch-pills').innerHTML =
    `<span style="font-size:11px;padding:2px 9px;border-radius:20px;border:1px solid;${wO?'background:var(--aqua-glow);color:var(--aqua);border-color:var(--aqua-border)':'background:var(--bg-secondary);color:var(--text-muted);border-color:var(--border)'}">
      ${wO?'✓':'✕'} Web Dev (Rabu & Sabtu)</span>
    <span style="font-size:11px;padding:2px 9px;border-radius:20px;border:1px solid;${rO?'background:rgba(255,169,64,.12);color:var(--warning);border-color:rgba(255,169,64,.4)':'background:var(--bg-secondary);color:var(--text-muted);border-color:var(--border)'}">
      ${rO?'✓':'✕'} Robotik (Kamis)</span>`;

  // Lock upload zones
  applyPryLock('web', !wO, dayName);
  applyPryLock('rob', !rO, dayName);

  renderAll();
};

window.proyekInitTab = function(tab) {
  proyekInitPage();
  pryTab(tab);
};

function applyPryLock(type, locked, dayName) {
  const lock  = document.getElementById('pry-'+type+'-lock');
  const dz    = document.getElementById('pry-'+type+'-dropzone');
  const dayEl = document.getElementById('pry-'+type+'-lock-day');
  const savB  = document.getElementById('pry-rob-save-btn');
  if (lock) lock.style.display = locked ? 'flex' : 'none';
  if (dayEl) dayEl.textContent = dayName;
  if (dz) {
    if (locked) dz.classList.add('pry-locked');
    else dz.classList.remove('pry-locked');
  }
  if (type==='rob' && savB) savB.disabled = locked;
}

// ── Tabs ──
window.pryTab = function(tab) {
  document.getElementById('pry-sec-web').style.display = tab==='web' ? '' : 'none';
  document.getElementById('pry-sec-rob').style.display = tab==='rob' ? '' : 'none';
  document.getElementById('pry-tab-web').className = tab==='web' ? 'btn btn-primary' : 'btn btn-ghost';
  document.getElementById('pry-tab-rob').className = tab==='rob' ? 'btn btn-primary' : 'btn btn-ghost';
  const cntW = document.getElementById('pry-cnt-web');
  const cntR = document.getElementById('pry-cnt-rob');
  cntW.style.background = tab==='web' ? 'rgba(0,229,195,.15)' : 'rgba(255,255,255,.06)';
  cntW.style.color       = tab==='web' ? 'var(--aqua)' : 'var(--text-secondary)';
  cntR.style.background = tab==='rob' ? 'rgba(255,169,64,.15)' : 'rgba(255,255,255,.06)';
  cntR.style.color       = tab==='rob' ? 'var(--warning)' : 'var(--text-secondary)';
};

// ── Web: handle files ──
window.pryHandleWebFiles = function(files) {
  if (!files || !files.length) return;
  const student = document.getElementById('pry-web-student').value.trim();
  const note    = document.getElementById('pry-web-note').value.trim();
  Array.from(files).forEach(f => {
    const reader = new FileReader();
    reader.onload = ev => {
      webEntries.unshift({ id: Date.now()+Math.random(), ts: Date.now(), name:f.name, size:f.size, dataUrl:ev.target.result, student, note });
      persist('web');
      renderWebArchive();
      updateCounts();
      pryToast('✓ '+f.name+' berhasil diupload');
    };
    reader.readAsDataURL(f);
  });
  document.getElementById('pry-web-input').value='';
};

// ── Rob: handle image ──
window.pryHandleRobImg = function(file) {
  if (!file) return;
  if (!file.type.match(/image\/(jpeg|png)/)) { pryToast('⚠️ Hanya JPG/PNG','err'); return; }
  const r = new FileReader();
  r.onload = ev => {
    robNewImg = ev.target.result;
    document.getElementById('pry-rob-thumb').src = robNewImg;
    document.getElementById('pry-rob-img-prev').style.display='';
  };
  r.readAsDataURL(file);
};

window.pryClearRobImg = function() {
  robNewImg = null;
  document.getElementById('pry-rob-img-input').value='';
  document.getElementById('pry-rob-img-prev').style.display='none';
};

// ── Rob: save entry ──
window.prySaveRob = function() {
  const student = document.getElementById('pry-rob-student').value.trim();
  const title   = document.getElementById('pry-rob-title').value.trim();
  const note    = document.getElementById('pry-rob-note').value.trim();
  if (!student && !title && !note && !robNewImg) { pryToast('⚠️ Isi minimal satu field','err'); return; }
  robEntries.unshift({ id:Date.now()+Math.random(), ts:Date.now(), student, title, note, imgData:robNewImg });
  persist('rob');
  renderRobArchive();
  updateCounts();
  ['pry-rob-student','pry-rob-title','pry-rob-note'].forEach(i=>{ const el=document.getElementById(i); if(el)el.value=''; });
  pryClearRobImg();
  pryToast('✓ Entri Robotik berhasil disimpan');
};

// ── Render ──
function renderAll() { renderWebArchive(); renderRobArchive(); updateCounts(); }

function groupByDate(arr) {
  const m={};
  arr.forEach(e => {
    const d=new Date(e.ts);
    const k=`${DAY_ID[d.getDay()]}, ${d.getDate()} ${MON_ID[d.getMonth()]} ${d.getFullYear()}`;
    if(!m[k]) m[k]=[];
    m[k].push(e);
  });
  return m;
}

function renderWebArchive() {
  const c = document.getElementById('pry-web-archive');
  if (!c) return;
  if (!webEntries.length) { c.innerHTML='<div style="text-align:center;padding:40px 20px;color:var(--text-muted);"><div style="font-size:36px;margin-bottom:12px;">🗂️</div><div style="font-family:\'Rajdhani\',sans-serif;font-size:15px;font-weight:600;margin-bottom:4px;">Belum ada file</div><div style="font-size:12px;">Upload file proyek untuk mulai mengarsipkan</div></div>'; return; }
  const g = groupByDate(webEntries);
  c.innerHTML='';
  Object.entries(g).forEach(([label,items]) => {
    const grp=document.createElement('div'); grp.className='pry-date-group';
    grp.innerHTML=`<div class="pry-date-label">${esc(label)}</div>`;
    items.forEach(e => grp.appendChild(buildWebCard(e)));
    c.appendChild(grp);
  });
}

function buildWebCard(e) {
  const el=document.createElement('div'); el.className='pry-entry pry-web'; el.id='pry-we-'+e.id;
  const t=new Date(e.ts).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
  el.innerHTML=`
    <div>
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
        <span style="font-size:18px;">${fileIcon(e.name)}</span>
        <div class="pry-entry-name">${esc(e.name)}</div>
      </div>
      <div class="pry-entry-meta">
        ${e.student?`<span>👤 ${esc(e.student)}</span>`:''}
        <span>📏 ${fmtSz(e.size)}</span>
        <span>🕐 ${t}</span>
      </div>
      ${e.note?`<div class="pry-entry-note">${esc(e.note)}</div>`:''}
    </div>
    <div class="pry-entry-actions">
      <button class="pry-action-btn dl" onclick="pryDlWeb('${e.id}')">⬇ Unduh</button>
      <button class="pry-action-btn ed" onclick="pryOpenEdit('web','${e.id}')">✏ Edit</button>
      <button class="pry-action-btn del" onclick="pryDel('web','${e.id}')">🗑</button>
    </div>`;
  return el;
}

function renderRobArchive() {
  const c = document.getElementById('pry-rob-archive');
  if (!c) return;
  if (!robEntries.length) { c.innerHTML='<div style="text-align:center;padding:40px 20px;color:var(--text-muted);"><div style="font-size:36px;margin-bottom:12px;">🤖</div><div style="font-family:\'Rajdhani\',sans-serif;font-size:15px;font-weight:600;margin-bottom:4px;">Belum ada entri</div><div style="font-size:12px;">Upload proyek Robotik untuk mulai mengarsipkan</div></div>'; return; }
  const g = groupByDate(robEntries);
  c.innerHTML='';
  Object.entries(g).forEach(([label,items]) => {
    const grp=document.createElement('div'); grp.className='pry-date-group';
    grp.innerHTML=`<div class="pry-date-label">${esc(label)}</div>`;
    items.forEach(e => grp.appendChild(buildRobCard(e)));
    c.appendChild(grp);
  });
}

function buildRobCard(e) {
  const el=document.createElement('div'); el.className='pry-entry pry-rob'; el.id='pry-re-'+e.id;
  const t=new Date(e.ts).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
  el.innerHTML=`
    <div>
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
        <span style="font-size:18px;">🤖</span>
        <div class="pry-entry-name">${esc(e.title||'Proyek Robotik')}</div>
      </div>
      <div class="pry-entry-meta">
        ${e.student?`<span>👤 ${esc(e.student)}</span>`:''}
        <span>🕐 ${t}</span>
      </div>
      ${e.note?`<div class="pry-entry-note">${esc(e.note)}</div>`:''}
      ${e.imgData?`<img class="pry-entry-img" src="${e.imgData}" onclick="pryLightbox('${e.id}')">` :''}
    </div>
    <div class="pry-entry-actions">
      ${e.imgData?`<button class="pry-action-btn dl" onclick="pryDlRobImg('${e.id}')">⬇ Foto</button>`:''}
      <button class="pry-action-btn ed" onclick="pryOpenEdit('rob','${e.id}')">✏ Edit</button>
      <button class="pry-action-btn del" onclick="pryDel('rob','${e.id}')">🗑</button>
    </div>`;
  return el;
}

function updateCounts() {
  const cw=document.getElementById('pry-cnt-web'), cr=document.getElementById('pry-cnt-rob');
  if(cw) cw.textContent=webEntries.length;
  if(cr) cr.textContent=robEntries.length;
}

// ── Download ──
window.pryDlWeb = function(id) {
  const e=webEntries.find(x=>String(x.id)===String(id));
  if(!e||!e.dataUrl){pryToast('⚠️ File tidak ditemukan','err');return;}
  const a=document.createElement('a'); a.href=e.dataUrl; a.download=e.name; a.click();
};
window.pryDlRobImg = function(id) {
  const e=robEntries.find(x=>String(x.id)===String(id));
  if(!e||!e.imgData){pryToast('⚠️ Foto tidak ditemukan','err');return;}
  const a=document.createElement('a'); a.href=e.imgData; a.download=(e.title||'foto-robotik')+'.jpg'; a.click();
};

// ── Delete ──
window.pryDel = function(type,id) {
  if(!confirm('Hapus entri ini?')) return;
  if(type==='web'){webEntries=webEntries.filter(x=>String(x.id)!==String(id));persist('web');renderWebArchive();}
  else{robEntries=robEntries.filter(x=>String(x.id)!==String(id));persist('rob');renderRobArchive();}
  updateCounts();
  pryToast('🗑 Entri dihapus');
};
window.pryClearAll = function(type) {
  if(!confirm('Hapus semua data '+(type==='web'?'Web Developer':'Robotik')+'?')) return;
  if(type==='web'){webEntries=[];persist('web');renderWebArchive();}
  else{robEntries=[];persist('rob');renderRobArchive();}
  updateCounts();
  pryToast('🗑 Semua data dihapus');
};

// ── Lightbox ──
window.pryLightbox = function(id) {
  const e=robEntries.find(x=>String(x.id)===String(id));
  if(!e||!e.imgData) return;
  document.getElementById('pry-lightbox-img').src=e.imgData;
  document.getElementById('pry-lightbox').classList.add('pry-open');
  document.getElementById('pry-lightbox').style.display='grid';
};
window.pryCloseLightbox = function() {
  document.getElementById('pry-lightbox').classList.remove('pry-open');
  document.getElementById('pry-lightbox').style.display='none';
};

// ── Edit Modal ──
window.pryOpenEdit = function(type, id) {
  const entry=(type==='web'?webEntries:robEntries).find(x=>String(x.id)===String(id));
  if(!entry) return;
  pryEditTarget={type,id};
  pryEditNewImg=null; pryEditNewFile=null;

  document.getElementById('pry-edit-title').textContent = type==='web' ? 'Edit File Web Developer' : 'Edit Entri Robotik';
  const body=document.getElementById('pry-edit-body');

  if(type==='web') {
    body.innerHTML=`
      <div style="margin-bottom:14px;">
        <label style="display:block;font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px;">Nama Siswa</label>
        <input type="text" id="pry-e-student" class="form-input" value="${esc(entry.student||'')}">
      </div>
      <div style="margin-bottom:14px;">
        <label style="display:block;font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px;">Catatan</label>
        <input type="text" id="pry-e-note" class="form-input" value="${esc(entry.note||'')}">
      </div>
      <div>
        <label style="display:block;font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px;">Ganti File (opsional)</label>
        <div onclick="document.getElementById('pry-e-file-input').click()" style="border:2px dashed var(--border);border-radius:8px;padding:14px;text-align:center;cursor:pointer;font-size:12px;color:var(--text-secondary);transition:.2s;" onmouseover="this.style.borderColor='var(--aqua)'" onmouseout="this.style.borderColor='var(--border)'">
          📂 Klik untuk ganti file (${esc(entry.name)})
          <input type="file" id="pry-e-file-input" accept=".html,.css,.js,.zip,.ts,.json,.jsx,.tsx,.vue,.py,.php" style="display:none" onchange="pryEditFileChange(this.files[0])">
        </div>
        <div id="pry-e-file-prev" style="font-size:11px;color:var(--aqua);margin-top:6px;"></div>
      </div>`;
  } else {
    body.innerHTML=`
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">
        <div>
          <label style="display:block;font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px;">Nama Siswa</label>
          <input type="text" id="pry-e-student" class="form-input" value="${esc(entry.student||'')}">
        </div>
        <div>
          <label style="display:block;font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px;">Judul Proyek</label>
          <input type="text" id="pry-e-title" class="form-input" value="${esc(entry.title||'')}">
        </div>
      </div>
      <div style="margin-bottom:14px;">
        <label style="display:block;font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px;">Catatan</label>
        <textarea id="pry-e-note" class="form-input" rows="3" style="resize:none;">${esc(entry.note||'')}</textarea>
      </div>
      <div>
        <label style="display:block;font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px;">Ganti Foto (opsional)</label>
        <div onclick="document.getElementById('pry-e-img-input').click()" style="border:2px dashed var(--border);border-radius:8px;padding:14px;text-align:center;cursor:pointer;font-size:12px;color:var(--text-secondary);transition:.2s;" onmouseover="this.style.borderColor='var(--aqua)'" onmouseout="this.style.borderColor='var(--border)'">
          📸 ${entry.imgData?'Klik untuk ganti foto':'Tambahkan foto'}
          <input type="file" id="pry-e-img-input" accept=".jpg,.jpeg,.png,image/jpeg,image/png" style="display:none" onchange="pryEditImgChange(this.files[0])">
        </div>
        <div id="pry-e-img-prev" style="margin-top:8px;">${entry.imgData?`<img src="${entry.imgData}" style="max-height:90px;border-radius:6px;border:1px solid var(--border);">`:''}
        </div>
      </div>`;
  }

  const modal=document.getElementById('pry-edit-modal');
  modal.classList.add('pry-open'); modal.style.display='grid';
};

window.pryEditFileChange = function(file) {
  if(!file) return;
  const r=new FileReader();
  r.onload=ev=>{ pryEditNewFile={name:file.name,size:file.size,dataUrl:ev.target.result}; const p=document.getElementById('pry-e-file-prev'); if(p)p.textContent='✓ File baru: '+file.name; };
  r.readAsDataURL(file);
};
window.pryEditImgChange = function(file) {
  if(!file) return;
  const r=new FileReader();
  r.onload=ev=>{ pryEditNewImg=ev.target.result; const p=document.getElementById('pry-e-img-prev'); if(p)p.innerHTML=`<img src="${pryEditNewImg}" style="max-height:90px;border-radius:6px;border:1px solid var(--border);">`; };
  r.readAsDataURL(file);
};

window.prySaveEdit = function() {
  if(!pryEditTarget) return;
  const {type,id}=pryEditTarget;
  if(type==='web') {
    const e=webEntries.find(x=>String(x.id)===String(id)); if(!e) return;
    e.student=document.getElementById('pry-e-student').value.trim();
    e.note=document.getElementById('pry-e-note').value.trim();
    if(pryEditNewFile){e.name=pryEditNewFile.name;e.size=pryEditNewFile.size;e.dataUrl=pryEditNewFile.dataUrl;}
    persist('web'); renderWebArchive();
  } else {
    const e=robEntries.find(x=>String(x.id)===String(id)); if(!e) return;
    e.student=document.getElementById('pry-e-student').value.trim();
    e.title=document.getElementById('pry-e-title').value.trim();
    e.note=document.getElementById('pry-e-note').value.trim();
    if(pryEditNewImg) e.imgData=pryEditNewImg;
    persist('rob'); renderRobArchive();
  }
  pryCloseEdit();
  pryToast('✓ Perubahan berhasil disimpan');
};
window.pryCloseEdit = function() {
  const m=document.getElementById('pry-edit-modal'); m.classList.remove('pry-open'); m.style.display='none';
  pryEditTarget=null; pryEditNewImg=null; pryEditNewFile=null;
};
document.addEventListener('click', function(ev){
  const modal=document.getElementById('pry-edit-modal');
  if(modal && ev.target===modal) pryCloseEdit();
});

// ── Toast ──
function pryToast(msg, type) {
  const c=document.getElementById('pry-toasts'); if(!c) return;
  const t=document.createElement('div'); t.className='pry-toast'; t.textContent=msg;
  if(type==='err') t.style.borderColor='rgba(255,77,109,.4)';
  else t.style.borderColor='var(--aqua-border)';
  c.appendChild(t);
  setTimeout(()=>{ t.style.animation='pry-toast-out .25s ease forwards'; setTimeout(()=>t.remove(),250); },3000);
}

// ── Hook into showPage ──
const _origShowPage = window.showPage;
window.showPage = function(page, el) {
  if(typeof _origShowPage==='function') _origShowPage(page, el);
  if(page==='proyek-siswa') window.proyekInitPage && window.proyekInitPage();
};

})();
