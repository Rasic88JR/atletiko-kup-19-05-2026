const welcomeScreen = document.getElementById('welcome-screen');
const currentCupScreen = document.getElementById('current-cup-screen');
const ageDashboardScreen = document.getElementById('age-dashboard-screen');
const subPageScreen = document.getElementById('sub-page-screen');
const historyScreen = document.getElementById('history-screen');
const trophyRoomScreen = document.getElementById('trophy-room-screen');

const mainTitleYear = document.getElementById('main-title-year');
const currentYearPlaceholders = document.querySelectorAll('.current-year-placeholder');
const workingYearInput = document.getElementById('working-year-input');
const btnChangeWorkingYear = document.getElementById('btn-change-working-year');
const btnQuickArchive = document.getElementById('btn-quick-archive');

const ageSelect = document.getElementById('age-select');
const dashboardTitle = document.getElementById('dashboard-title');
const subPageTitle = document.getElementById('sub-page-title');

const btnCurrentCup = document.getElementById('nav-current-cup');
const btnHistory = document.getElementById('nav-history');
const btnTrophyRoom = document.getElementById('nav-trophy-room');

const btnBackHome1 = document.getElementById('back-to-home-1');
const btnBackHome2 = document.getElementById('back-to-home-2');
const btnBackHome3 = document.getElementById('back-to-home-3');
const btnBackToAgeSelect = document.getElementById('back-to-age-select');
const btnBackToDashboard = document.getElementById('back-to-dashboard');

const btnUnosEkipa = document.getElementById('btn-unos-ekipa');
const btnGrupnaFaza = document.getElementById('btn-grupna-faza');
const btnEliminacionaFaza = document.getElementById('btn-eliminaciona-faza');
const publicAllInOneContainer = document.getElementById('public-all-in-one-container');

// KONTEJNERI
const teamsManagerContainer = document.getElementById('teams-manager-container');
const groupsManagerContainer = document.getElementById('groups-manager-container');
const bracketContainer = document.getElementById('bracket-container');

// EKIPE
const teamNameInput = document.getElementById('team-name-input');
const teamCityInput = document.getElementById('team-city-input');
const teamLogoInput = document.getElementById('team-logo-input');
const btnSaveNewTeam = document.getElementById('btn-save-new-team');
const teamsTableBody = document.getElementById('teams-table-body');
const noTeamsPlaceholder = document.getElementById('no-teams-placeholder');

// GRUPE
const groupCountSelect = document.getElementById('group-count-select');
const teamsPerGroupInput = document.getElementById('teams-per-group-input');
const btnGenerateGroups = document.getElementById('btn-generate-groups');
const btnManualGroups = document.getElementById('btn-manual-groups');
const btnSaveGroupsStructure = document.getElementById('btn-save-groups-structure');
const groupsDisplayWrapper = document.getElementById('groups-display-wrapper');
const unassignedSection = document.getElementById('unassigned-section');
const unassignedTeamsList = document.getElementById('unassigned-teams-list');
const unassignedCount = document.getElementById('unassigned-count');
const groupMatchesManagementBox = document.getElementById('group-matches-management-box');
const matchesByGroupsContainer = document.getElementById('matches-by-groups-container');
const adminGroupTablesContainer = document.getElementById('admin-group-tables-container');
const btnResetMatches = document.getElementById('btn-reset-matches');
const btnSaveAllResults = document.getElementById('btn-save-all-results');

// ELIMINACIONA FAZA
const bracketAdminPanel = document.getElementById('bracket-admin-panel');
const bracketTypeSelect = document.getElementById('bracket-type-select');
const btnGenerateBracket = document.getElementById('btn-generate-bracket');
const btnResetBracket = document.getElementById('btn-reset-bracket');
const bracketMatchesWrapper = document.getElementById('bracket-matches-wrapper');

// MODALI
const editTeamModal = document.getElementById('edit-team-modal');
const editTeamNameInput = document.getElementById('edit-team-name-input');
const editTeamCityInput = document.getElementById('edit-team-city-input');
const editTeamLogoInput = document.getElementById('edit-team-logo-input');
const btnEditCancel = document.getElementById('btn-edit-cancel');
const btnEditConfirm = document.getElementById('btn-edit-confirm');

const historyItemsContainer = document.getElementById('history-items-container');
const adminTrashBinPanel = document.getElementById('admin-trash-bin-panel');
const trashItemsContainer = document.getElementById('trash-items-container');
const historyViewModal = document.getElementById('history-view-modal');
const historyModalTitle = document.getElementById('history-modal-title');
const historyModalContent = document.getElementById('history-modal-content');
const btnHistoryModalClose = document.getElementById('btn-history-modal-close');

const btnAdminLoginTrigger = document.getElementById('btn-admin-login-trigger');
const adminLockIcon = document.getElementById('admin-lock-icon');
const adminLockText = document.getElementById('admin-lock-text');
const loginModal = document.getElementById('login-modal');
const adminPasswordInput = document.getElementById('admin-password-input');
const btnModalCancel = document.getElementById('btn-modal-cancel');
const btnModalConfirm = document.getElementById('btn-modal-confirm');

// MRTVA TRKA MODAL
const groupPenaltyModal = document.getElementById('group-penalty-modal');
const gpGrupaNaziv = document.getElementById('gp-grupa-naziv');
const gpTim1Ime = document.getElementById('gp-tim1-ime');
const gpTim2Ime = document.getElementById('gp-tim2-ime');
const gpTim1Penali = document.getElementById('gp-tim1-penali');
const gpTim2Penali = document.getElementById('gp-tim2-penali');
const btnGpCancel = document.getElementById('btn-gp-cancel');
const btnGpConfirm = document.getElementById('btn-gp-confirm');
let trenutniMecZaGrupnePenale = null;

const DEFAULT_LOGO = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' fill='%23ffcc00' viewBox='0 0 16 16'><path d='M8 15S1 10.5 1 5.5 4 0 8 0s7 1.5 7 5.5S8 15 8 15z'/></svg>";

// BAZE PODATAKA
let tekuciKupGodina = localStorage.getItem('tekuciKupGodina') || new Date().getFullYear().toString();
if (!localStorage.getItem('sveEkipeBaza')) localStorage.setItem('sveEkipeBaza', JSON.stringify([]));

let istorijaKupovaBaza = JSON.parse(localStorage.getItem('istorijaKupovaBaza')) || [];
let kantaKupovaBaza = JSON.parse(localStorage.getItem('kantaKupovaBaza')) || [];
let sveEkipeBaza = JSON.parse(localStorage.getItem('sveEkipeBaza'));
let grupeBaza = JSON.parse(localStorage.getItem('grupeBaza')) || [];
let utakmiceGrupneBaza = JSON.parse(localStorage.getItem('utakmiceGrupneBaza')) || [];
let eliminacionaBaza = JSON.parse(localStorage.getItem('eliminacionaBaza')) || [];

let jeAdminPrijavljen = false; 
let trenutnoSelektovanoGodiste = "";
let idEkipeZaIzmenu = null;
let lokalniRasporedGrupa = []; 

function popuniGeneracije(selectElement, maksimalnaGodina) {
  selectElement.innerHTML = "";
  const defaultOpt = document.createElement('option');
  defaultOpt.value = ""; defaultOpt.disabled = true; defaultOpt.selected = true;
  defaultOpt.innerText = "-- Izaberi generaciju --";
  selectElement.appendChild(defaultOpt);

  const krajnjaGodina = parseInt(maksimalnaGodina);
  for (let god = 2010; god <= krajnjaGodina; god++) {
    const opt = document.createElement('option');
    opt.value = god.toString();
    opt.innerText = `${god}. godište`;
    selectElement.appendChild(opt);
  }
}

function osveziPrikazGodina() {
  mainTitleYear.innerText = tekuciKupGodina;
  currentYearPlaceholders.forEach(el => el.innerText = tekuciKupGodina);
  localStorage.setItem('tekuciKupGodina', tekuciKupGodina);
  popuniGeneracije(ageSelect, tekuciKupGodina);
}

btnChangeWorkingYear.addEventListener('click', () => {
  const god = workingYearInput.value.trim();
  if (god && !isNaN(god)) {
    tekuciKupGodina = god; osveziPrikazGodina();
    alert(`Aktivna radna sezona je uspešno prebačena na ${god}.`); workingYearInput.value = "";
  }
});

btnQuickArchive.addEventListener('click', () => {
  if(confirm(`Završavaš sezonu ${tekuciKupGodina}? Sve se prebacuje u istoriju!`)) {
    istorijaKupovaBaza.push({ godinaTurnira: tekuciKupGodina, ekipe: [...sveEkipeBaza], grupe: [...grupeBaza], mecevi: [...utakmiceGrupneBaza], eliminacije: [...eliminacionaBaza] });
    localStorage.setItem('istorijaKupovaBaza', JSON.stringify(istorijaKupovaBaza));
    
    sveEkipeBaza = []; grupeBaza = []; utakmiceGrupneBaza = []; eliminacionaBaza = [];
    localStorage.setItem('sveEkipeBaza', JSON.stringify([])); localStorage.setItem('grupeBaza', JSON.stringify([]));
    localStorage.setItem('utakmiceGrupneBaza', JSON.stringify([])); localStorage.setItem('eliminacionaBaza', JSON.stringify([]));
    
    tekuciKupGodina = (parseInt(tekuciKupGodina) + 1).toString(); osveziPrikazGodina();
    alert(`Sezona arhivirana! Otvoren je prazan turnir za ${tekuciKupGodina}.`); sakriSveEkrane(); welcomeScreen.classList.remove('hidden');
  }
});

function kompresujSliku(file, callback) {
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas'); const MAX_W = 100; const MAX_H = 100;
      let w = img.width; let h = img.height;
      if (w > h) { if (w > MAX_W) { h *= MAX_W / w; w = MAX_W; } } else { if (h > MAX_H) { w *= MAX_H / h; h = MAX_H; } }
      canvas.width = w; canvas.height = h; const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0, w, h);
      callback(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function sacuvajEkipeULocalStorage() { localStorage.setItem('sveEkipeBaza', JSON.stringify(sveEkipeBaza)); }
function sacuvajEliminacije() { localStorage.setItem('eliminacionaBaza', JSON.stringify(eliminacionaBaza)); }

function osveziDugmadPoStatusu() {
  const adminButtons = document.querySelectorAll('.admin-only');
  if (!jeAdminPrijavljen) {
    btnAdminLoginTrigger.classList.remove('unlocked-status'); adminLockIcon.innerText = "🔐"; adminLockText.innerText = "Admin Prijava";
    adminButtons.forEach(btn => btn.classList.add('hidden'));
  } else {
    btnAdminLoginTrigger.classList.add('unlocked-status'); adminLockIcon.innerText = "🔓"; adminLockText.innerText = "Odjavi se";
    adminButtons.forEach(btn => btn.classList.remove('hidden'));
    if (kantaKupovaBaza.length > 0) adminTrashBinPanel.classList.remove('hidden'); else adminTrashBinPanel.classList.add('hidden');
  }
}

function sakriSveEkrane() {
  welcomeScreen.classList.add('hidden'); currentCupScreen.classList.add('hidden');
  ageDashboardScreen.classList.add('hidden'); subPageScreen.classList.add('hidden');
  historyScreen.classList.add('hidden'); trophyRoomScreen.classList.add('hidden');
  teamsManagerContainer.classList.add('hidden'); groupsManagerContainer.classList.add('hidden');
  bracketContainer.classList.add('hidden');
}

function prikaziEkipeZaSelektovanoGodiste() {
  const filtriraneEkipe = sveEkipeBaza.filter(ekipa => ekipa.godiste === trenutnoSelektovanoGodiste);
  teamsTableBody.innerHTML = "";
  if (filtriraneEkipe.length === 0) { noTeamsPlaceholder.classList.remove('hidden'); } else {
    noTeamsPlaceholder.classList.add('hidden');
    filtriraneEkipe.forEach(ekipa => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="text-align:center;"><img src="${ekipa.logo || DEFAULT_LOGO}" class="team-logo-small"></td>
        <td><strong>${ekipa.ime}</strong></td><td>${ekipa.mesto}</td>
        <td style="text-align: center;"><button class="action-btn edit" onclick="otvoriModalZaIzmenu(${ekipa.id})">📝</button><button class="action-btn delete" onclick="obrisiEkipuIzBaze(${ekipa.id})">❌</button></td>
      `;
      teamsTableBody.appendChild(tr);
    });
  }
}

btnSaveNewTeam.addEventListener('click', () => {
  const ime = teamNameInput.value.trim(); const mesto = teamCityInput.value.trim(); const file = teamLogoInput.files[0];
  if (!ime || !mesto) { alert("Greška! Naziv i Mesto ne smeju biti prazni."); return; }
  const dodajTimUBazu = (logoBase64) => {
    sveEkipeBaza.push({ id: Date.now(), ime, mesto, logo: logoBase64, godiste: trenutnoSelektovanoGodiste }); sacuvajEkipeULocalStorage();
    teamNameInput.value = ""; teamCityInput.value = ""; teamLogoInput.value = ""; teamNameInput.focus(); prikaziEkipeZaSelektovanoGodiste();
  };
  if (file) kompresujSliku(file, dodajTimUBazu); else dodajTimUBazu(DEFAULT_LOGO);
});

window.obrisiEkipuIzBaze = function(id) {
  if (confirm("Brisanje ekipe briše i njene mečeve. Sigurni?")) {
    sveEkipeBaza = sveEkipeBaza.filter(e => e.id !== id); sacuvajEkipeULocalStorage();
    grupeBaza.forEach(g => { if(g.godiste === trenutnoSelektovanoGodiste) g.raspored = g.raspored.filter(r => r.ekipaId !== id); }); localStorage.setItem('grupeBaza', JSON.stringify(grupeBaza));
    utakmiceGrupneBaza = utakmiceGrupneBaza.filter(u => u.domacinId !== id && u.gostId !== id); localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza));
    prikaziEkipeZaSelektovanoGodiste();
  }
};

window.otvoriModalZaIzmenu = function(id) {
  const ekipa = sveEkipeBaza.find(e => e.id === id);
  if (ekipa) { idEkipeZaIzmenu = id; editTeamNameInput.value = ekipa.ime; editTeamCityInput.value = ekipa.mesto; editTeamLogoInput.value = ""; editTeamModal.classList.remove('hidden'); }
};

btnEditCancel.addEventListener('click', () => { editTeamModal.classList.add('hidden'); idEkipeZaIzmenu = null; });
btnEditConfirm.addEventListener('click', () => {
  const nI = editTeamNameInput.value.trim(); const nM = editTeamCityInput.value.trim(); const fajl = editTeamLogoInput.files[0];
  if (!nI || !nM) { alert("Polja prazna!"); return; }
  const idx = sveEkipeBaza.findIndex(e => e.id === idEkipeZaIzmenu);
  if (idx !== -1) {
    const snimiPromene = (lg) => { sveEkipeBaza[idx].ime = nI; sveEkipeBaza[idx].mesto = nM; if (lg) sveEkipeBaza[idx].logo = lg; sacuvajEkipeULocalStorage(); editTeamModal.classList.add('hidden'); idEkipeZaIzmenu = null; prikaziEkipeZaSelektovanoGodiste(); };
    if (fajl) kompresujSliku(fajl, snimiPromene); else snimiPromene(null);
  }
});

function dobijSortiranuTabeluZaGrupu(slovoGrupe) {
  const podaciZaGodiste = grupeBaza.find(g => g.godiste === trenutnoSelektovanoGodiste);
  const sveUtakmiceGodista = utakmiceGrupneBaza.filter(u => u.godiste === trenutnoSelektovanoGodiste);
  if(!podaciZaGodiste) return [];
  
  let statistikaTimova = {};
  const timoviUGrupi = podaciZaGodiste.raspored.filter(r => r.grupa === slovoGrupe);
  timoviUGrupi.forEach(t => {
    const oT = sveEkipeBaza.find(e => e.id === t.ekipaId);
    if (oT) statistikaTimova[t.ekipaId] = { id: t.ekipaId, ime: oT.ime, logo: oT.logo, odigrano: 0, pobede: 0, remiji: 0, porazi: 0, dati: 0, primljeni: 0, bodovi: 0 };
  });

  const utakmiceGrupe = sveUtakmiceGodista.filter(u => u.grupa === slovoGrupe);
  utakmiceGrupe.forEach(u => {
    if (u.odigrano && u.domacinId && u.gostId && statistikaTimova[u.domacinId] && statistikaTimova[u.gostId]) {
      const d = statistikaTimova[u.domacinId]; const g = statistikaTimova[u.gostId];
      d.odigrano++; g.odigrano++; d.dati += u.goloviDomacin; d.primljeni += u.goloviGost; g.dati += u.goloviGost; g.primljeni += u.goloviDomacin;
      if (u.goloviDomacin > u.goloviGost) { d.pobede++; d.bodovi += 3; g.porazi++; } else if (u.goloviDomacin < u.goloviGost) { g.pobede++; g.bodovi += 3; d.porazi++; } else { d.remiji++; g.remiji++; d.bodovi += 1; g.bodovi += 1; }
    }
  });

  return Object.values(statistikaTimova).sort((a, b) => {
    // 1. Bodovi
    if (b.bodovi !== a.bodovi) return b.bodovi - a.bodovi;
    
    // H2H Kalkulacija i Grupni Penali (ako postoje)
    const h2h = utakmiceGrupe.filter(u => u.odigrano && ((u.domacinId == a.id && u.gostId == b.id) || (u.domacinId == b.id && u.gostId == a.id)));
    let bA = 0; let bB = 0; let dA = 0; let pA = 0; let dB = 0; let pB = 0;
    let penA = 0; let penB = 0;
    
    h2h.forEach(m => {
      if (m.domacinId == a.id) { 
        dA+=m.goloviDomacin; pA+=m.goloviGost; dB+=m.goloviGost; pB+=m.goloviDomacin; 
        if(m.goloviDomacin>m.goloviGost) bA+=3; else if(m.goloviDomacin<m.goloviGost) bB+=3; else{bA++; bB++;} 
        if(m.penaliDomacin !== null && m.penaliGost !== null && m.penaliDomacin !== undefined) {
          penA += m.penaliDomacin; penB += m.penaliGost;
        }
      }
      else { 
        dB+=m.goloviDomacin; pB+=m.goloviGost; dA+=m.goloviGost; pA+=m.goloviDomacin; 
        if(m.goloviDomacin>m.goloviGost) bB+=3; else if(m.goloviDomacin<m.goloviGost) bA+=3; else{bA++; bB++;} 
        if(m.penaliDomacin !== null && m.penaliGost !== null && m.penaliDomacin !== undefined) {
          penB += m.penaliDomacin; penA += m.penaliGost;
        }
      }
    });
    
    // 2. Međusobni bodovi
    if (bB !== bA) return bB - bA;
    // 3. Međusobna gol razlika
    if ((dB - pB) !== (dA - pA)) return (dB - pB) - (dA - pA);
    // 4. Međusobni dati golovi
    if (dB !== dA) return dB - dA;
    // 5. Ukupna gol razlika
    if ((b.dati - b.primljeni) !== (a.dati - a.primljeni)) return (b.dati - b.primljeni) - (a.dati - a.primljeni);
    // 6. Ukupni dati golovi
    if (b.dati !== a.dati) return b.dati - a.dati; 
    // 7. Rezultat penala međusobnog duela (Mrtva trka)
    if (penB !== penA) return penB - penA;
    
    return 0; // Kompletno nerešeno ako još nisu odigrani penali
  });
}

function osveziTabeleUAdminu(grupeSet) {
  if (!adminGroupTablesContainer) return;
  adminGroupTablesContainer.innerHTML = "";
  
  if (grupeSet.length === 0) return;

  let html = `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 15px; margin-bottom: 20px;">`;
  
  grupeSet.forEach(slovoGrupe => {
    let sortiranaTabela = dobijSortiranuTabeluZaGrupu(slovoGrupe);
    let tabelaHTML = `<div class="table-wrapper"><h3 style="margin-bottom:5px;">📊 TABELA GRUPE ${slovoGrupe}</h3><table class="standings-table"><thead><tr><th style="width:30px;">#</th><th>Ekipa</th><th>OU</th><th>P</th><th>N</th><th>I</th><th>GR</th><th>Bod</th></tr></thead><tbody>`;

    sortiranaTabela.forEach((t, index) => {
      const src = t.logo || DEFAULT_LOGO; const gr = t.dati - t.primljeni; const formatiranaGr = gr > 0 ? `+${gr}` : gr;
      tabelaHTML += `<tr><td><strong>${index + 1}.</strong></td><td style="display:flex; align-items:center; gap:8px;"><img src="${src}" class="team-logo-mini"> <strong>${t.ime}</strong></td><td>${t.odigrano}</td><td>${t.pobede}</td><td>${t.remiji}</td><td>${t.porazi}</td><td style="color:${gr >= 0 ? '#00ff66' : '#ff4444'}">${formatiranaGr}</td><td style="color:#ffcc00; font-weight:bold;">${t.bodovi}</td></tr>`;
    });
    tabelaHTML += `</tbody></table></div>`;
    html += tabelaHTML;
  });
  
  html += `</div>`;
  adminGroupTablesContainer.innerHTML = html;
}

function generisiJavneTabeleIRezultate(kontejner) {
  kontejner.innerHTML = "";
  const podaciZaGodiste = grupeBaza.find(g => g.godiste === trenutnoSelektovanoGodiste);
  const sveUtakmiceGodista = utakmiceGrupneBaza.filter(u => u.godiste === trenutnoSelektovanoGodiste);
  if (!podaciZaGodiste || sveUtakmiceGodista.length === 0) { kontejner.innerHTML = `<p class="empty-table-text">Nema podataka o grupama i mečevima za ovu generaciju.</p>`; return; }

  const grupeSet = [...new Set(podaciZaGodiste.raspored.map(r => r.grupa))].filter(g => g !== "NERASPOREĐENO").sort();

  grupeSet.forEach(slovoGrupe => {
    let sortiranaTabela = dobijSortiranuTabeluZaGrupu(slovoGrupe);
    const grupaSekcija = document.createElement('div'); grupaSekcija.style.marginBottom = "35px";
    let tabelaHTML = `<div class="table-wrapper" style="margin-bottom:20px;"><h3 style="margin-bottom:5px;">📊 TABELA GRUPE ${slovoGrupe}</h3><table class="standings-table"><thead><tr><th style="width:30px;">#</th><th>Ekipa</th><th>OU</th><th>P</th><th>N</th><th>I</th><th>GR</th><th>Bod</th></tr></thead><tbody>`;

    sortiranaTabela.forEach((t, index) => {
      const src = t.logo || DEFAULT_LOGO; const gr = t.dati - t.primljeni; const formatiranaGr = gr > 0 ? `+${gr}` : gr;
      tabelaHTML += `<tr><td><strong>${index + 1}.</strong></td><td style="display:flex; align-items:center; gap:8px;"><img src="${src}" class="team-logo-mini"> <strong>${t.ime}</strong></td><td>${t.odigrano}</td><td>${t.pobede}</td><td>${t.remiji}</td><td>${t.porazi}</td><td style="color:${gr >= 0 ? '#00ff66' : '#ff4444'}">${formatiranaGr}</td><td style="color:#ffcc00; font-weight:bold;">${t.bodovi}</td></tr>`;
    });
    tabelaHTML += `</tbody></table></div>`;

    let utakmiceHTML = `<h4 style="color:#ffcc00; margin: 20px 0 10px 0;">🗓️ RASPORED UTAKMICA GRUPE ${slovoGrupe}</h4>`;
    const utakmiceGrupe = sveUtakmiceGodista.filter(u => u.grupa === slovoGrupe).sort((a,b) => a.kolo - b.kolo);
    
    // Grupišemo ih po kolu za javni prikaz
    const kolaSet = [...new Set(utakmiceGrupe.map(u => u.kolo))].sort((a,b) => a - b);

    kolaSet.forEach(k => {
      const meceviKola = utakmiceGrupe.filter(u => u.kolo === k);
      utakmiceHTML += `<div style="background:rgba(0,0,0,0.3); padding:10px; border-radius:6px; margin-bottom:12px; border:1px solid #333;"><div style="font-size:12px; color:#aaa; font-weight:bold; margin-bottom:8px;">KOLO ${k}</div>`;
      meceviKola.forEach(u => {
        const dTim = sveEkipeBaza.find(e=>e.id==u.domacinId); const gTim = sveEkipeBaza.find(e=>e.id==u.gostId);
        const rezPrikaz = u.odigrano ? `${u.goloviDomacin} : ${u.goloviGost}` : "- : -";
        const dIme = dTim ? dTim.ime : "?"; const gIme = gTim ? gTim.ime : "?";
        const dLogo = dTim ? dTim.logo : DEFAULT_LOGO; const gLogo = gTim ? gTim.logo : DEFAULT_LOGO;
        const vText = u.vreme ? `🕒 ${u.vreme}` : "🕒 -"; const tText = u.teren ? `🏟️ ${u.teren}` : "🏟️ -";
        
        let penHTML = "";
        if (u.odigrano && u.goloviDomacin === u.goloviGost && u.penaliDomacin !== null && u.penaliGost !== null && u.penaliDomacin !== undefined) {
          penHTML = `<div style="font-size:11px; color:#ff4444; margin-top:-2px; font-weight:bold;">pen: ${u.penaliDomacin}-${u.penaliGost}</div>`;
        }

        utakmiceHTML += `
          <div class="public-match-card">
            <div class="public-match-info"><div>${vText}</div><div>${tText}</div></div>
            <div class="public-match-teams">
              <div class="public-team-name-right">${dIme} <img src="${dLogo}" class="team-logo-mini" style="margin-left:5px; margin-right:0;"></div>
              <div style="display:flex; flex-direction:column; align-items:center;">
                <div class="public-match-score">${rezPrikaz}</div>
                ${penHTML}
              </div>
              <div class="public-team-name-left"><img src="${gLogo}" class="team-logo-mini"> ${gIme}</div>
            </div>
          </div>`;
      });
      utakmiceHTML += `</div>`;
    });
    grupaSekcija.innerHTML = tabelaHTML + utakmiceHTML; kontejner.appendChild(grupaSekcija);
  });
}

// --- UPRAVLJANJE GRUPAMA (ADMIN STRANA) ---
function prikaziGrupnuFazuMenadzer() {
  groupsDisplayWrapper.innerHTML = "";
  matchesByGroupsContainer.innerHTML = "";
  unassignedTeamsList.innerHTML = "";
  if(adminGroupTablesContainer) adminGroupTablesContainer.innerHTML = "";

  const filtriraneEkipe = sveEkipeBaza.filter(ekipa => ekipa.godiste === trenutnoSelektovanoGodiste);
  const postojecaStruktura = grupeBaza.find(g => g.godiste === trenutnoSelektovanoGodiste);

  if (postojecaStruktura && postojecaStruktura.raspored && postojecaStruktura.raspored.length > 0) {
    const sveGrupeSet = new Set(postojecaStruktura.raspored.filter(r=>r.grupa!=="NERASPOREĐENO").map(r=>r.grupa));
    if(sveGrupeSet.size > 0) groupCountSelect.value = sveGrupeSet.size.toString();

    lokalniRasporedGrupa = JSON.parse(JSON.stringify(postojecaStruktura.raspored));
    filtriraneEkipe.forEach(e => {
      if (!lokalniRasporedGrupa.some(r => r.ekipaId === e.id)) {
        lokalniRasporedGrupa.push({ ekipaId: e.id, grupa: "NERASPOREĐENO" });
      }
    });
  } else {
    lokalniRasporedGrupa = filtriraneEkipe.map(e => ({ ekipaId: e.id, grupa: "NERASPOREĐENO" }));
  }

  iscrtajStrukturuGrupaNaEkranu();
  osveziPrikazMecevaUAdminu();
}

function iscrtajStrukturuGrupaNaEkranu() {
  groupsDisplayWrapper.innerHTML = "";
  unassignedTeamsList.innerHTML = "";

  const brGrupa = parseInt(groupCountSelect.value);
  const slova = ["A", "B", "C", "D"].slice(0, brGrupa);

  slova.forEach(slovo => {
    const gBox = document.createElement('div');
    gBox.className = "group-panel-card";
    gBox.innerHTML = `<h4>GRUPA ${slovo}</h4><div id="box-group-${slovo}" class="group-teams-list-box"></div>`;
    groupsDisplayWrapper.appendChild(gBox);
  });

  let nerasporedjeniBrojac = 0;

  lokalniRasporedGrupa.forEach(item => {
    const ekipa = sveEkipeBaza.find(e => e.id === item.ekipaId);
    if (!ekipa) return;

    const div = document.createElement('div');
    div.className = item.grupa === "NERASPOREĐENO" || !slova.includes(item.grupa) ? "unassigned-team-item" : "group-team-row-item";
    div.innerHTML = `<span><img src="${ekipa.logo || DEFAULT_LOGO}" class="team-logo-mini"> <strong>${ekipa.ime}</strong> (${ekipa.mesto})</span>`;

    const sel = document.createElement('select');
    sel.className = "group-selector-inline";
    
    let optN = document.createElement('option'); optN.value = "NERASPOREĐENO"; optN.innerText = "Izbaci";
    if (item.grupa === "NERASPOREĐENO") optN.selected = true;
    sel.appendChild(optN);

    slova.forEach(s => {
      let opt = document.createElement('option'); opt.value = s; opt.innerText = `Grupa ${s}`;
      if (item.grupa === s) opt.selected = true;
      sel.appendChild(opt);
    });

    sel.addEventListener('change', (e) => {
      item.grupa = e.target.value;
      iscrtajStrukturuGrupaNaEkranu();
    });

    div.appendChild(sel);

    if (item.grupa === "NERASPOREĐENO" || !slova.includes(item.grupa)) {
      unassignedTeamsList.appendChild(div);
      nerasporedjeniBrojac++;
    } else {
      const kontejnerGrupe = document.getElementById(`box-group-${item.grupa}`);
      if (kontejnerGrupe) kontejnerGrupe.appendChild(div);
    }
  });

  unassignedCount.innerText = nerasporedjeniBrojac;
  if (nerasporedjeniBrojac > 0) unassignedSection.classList.remove('hidden');
  else unassignedSection.classList.add('hidden');
}

btnGenerateGroups.addEventListener('click', () => {
  const brGrupa = parseInt(groupCountSelect.value);
  const slova = ["A", "B", "C", "D"].slice(0, brGrupa);
  let filtriraneEkipe = sveEkipeBaza.filter(ekipa => ekipa.godiste === trenutnoSelektovanoGodiste);
  if (filtriraneEkipe.length === 0) { alert("Nema unetih ekipa!"); return; }

  filtriraneEkipe.sort(() => Math.random() - 0.5);
  lokalniRasporedGrupa = [];
  let gIdx = 0;
  filtriraneEkipe.forEach(ekipa => {
    lokalniRasporedGrupa.push({ ekipaId: ekipa.id, grupa: slova[gIdx] });
    gIdx = (gIdx + 1) % brGrupa;
  });
  iscrtajStrukturuGrupaNaEkranu();
});

btnManualGroups.addEventListener('click', () => {
  const filtriraneEkipe = sveEkipeBaza.filter(ekipa => ekipa.godiste === trenutnoSelektovanoGodiste);
  lokalniRasporedGrupa = filtriraneEkipe.map(e => ({ ekipaId: e.id, grupa: "NERASPOREĐENO" }));
  iscrtajStrukturuGrupaNaEkranu();
});

btnSaveGroupsStructure.addEventListener('click', () => {
  const idx = grupeBaza.findIndex(g => g.godiste === trenutnoSelektovanoGodiste);
  if (idx !== -1) { grupeBaza[idx].raspored = lokalniRasporedGrupa; } 
  else { grupeBaza.push({ godiste: trenutnoSelektovanoGodiste, raspored: lokalniRasporedGrupa }); }
  localStorage.setItem('grupeBaza', JSON.stringify(grupeBaza));

  generisiMeceveGrupneFaze();
  alert("Raspored grupa sačuvan! Tabela i mečevi su formirani.");
  osveziPrikazMecevaUAdminu();
});

function generisiMeceveGrupneFaze() {
  const rasporedZaGodiste = grupeBaza.find(g => g.godiste === trenutnoSelektovanoGodiste);
  if (!rasporedZaGodiste) return;

  const rasp = rasporedZaGodiste.raspored.filter(r => r.grupa !== "NERASPOREĐENO");
  const grupeSet = [...new Set(rasp.map(r => r.grupa))].sort();
  let postojeciMecevi = utakmiceGrupneBaza.filter(u => u.godiste === trenutnoSelektovanoGodiste);
  utakmiceGrupneBaza = utakmiceGrupneBaza.filter(u => u.godiste !== trenutnoSelektovanoGodiste);

  let noviMeceviSve = [];

  grupeSet.forEach(gSlovo => {
    const timoviIds = rasp.filter(r => r.grupa === gSlovo).map(r => r.ekipaId);
    if (timoviIds.length < 2) return;

    let parovi = [];
    for (let i = 0; i < timoviIds.length; i++) {
      for (let j = i + 1; j < timoviIds.length; j++) {
        parovi.push({ d: timoviIds[i], g: timoviIds[j] });
      }
    }

    let koloBrojac = 1;
    parovi.forEach((p, index) => {
      if (index > 0 && index % (timoviIds.length/2) === 0) koloBrojac++;
      const stariMec = postojeciMecevi.find(u => u.grupa === gSlovo && ((u.domacinId === p.d && u.gostId === p.g) || (u.domacinId === p.g && u.gostId === p.d)));
      if (stariMec) {
        noviMeceviSve.push(stariMec);
      } else {
        noviMeceviSve.push({ id: Date.now() + Math.random(), godiste: trenutnoSelektovanoGodiste, grupa: gSlovo, kolo: koloBrojac, domacinId: p.d, gostId: p.g, goloviDomacin: null, goloviGost: null, odigrano: false, vreme: "", teren: "" });
      }
    });
  });

  utakmiceGrupneBaza = [...utakmiceGrupneBaza, ...noviMeceviSve];
  localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza));
}

// Funkcija za pretragu SVIH mečeva koji zahtevaju penale zbog mrtve trke
function dobijMeceveKojiZahtevajuPenale() {
  let meceviZaPenale = [];
  const rasporedZaGodiste = grupeBaza.find(g => g.godiste === trenutnoSelektovanoGodiste);
  if (!rasporedZaGodiste) return meceviZaPenale;
  const rasp = rasporedZaGodiste.raspored.filter(r => r.grupa !== "NERASPOREĐENO");
  const grupeSet = [...new Set(rasp.map(r => r.grupa))].sort();

  for (let gSlovo of grupeSet) {
    const utakmiceGrupe = utakmiceGrupneBaza.filter(u => u.godiste === trenutnoSelektovanoGodiste && u.grupa === gSlovo);
    const sveOdigrane = utakmiceGrupe.length > 0 && utakmiceGrupe.every(u => u.odigrano);

    if (sveOdigrane) {
      const tabela = dobijSortiranuTabeluZaGrupu(gSlovo);
      for (let i = 0; i < tabela.length - 1; i++) {
        let a = tabela[i]; let b = tabela[i+1];
        if (a.bodovi === b.bodovi && (a.dati - a.primljeni) === (b.dati - b.primljeni) && a.dati === b.dati) {
          const h2h = utakmiceGrupe.find(u => (u.domacinId == a.id && u.gostId == b.id) || (u.domacinId == b.id && u.gostId == a.id));
          if (h2h && h2h.goloviDomacin === h2h.goloviGost) {
             meceviZaPenale.push(h2h.id);
          }
        }
      }
    }
  }
  return meceviZaPenale;
}

window.dodajPrazanMec = function(gSlovo) {
  utakmiceGrupneBaza.push({ id: Date.now() + Math.random(), godiste: trenutnoSelektovanoGodiste, grupa: gSlovo, kolo: 1, domacinId: null, gostId: null, goloviDomacin: null, goloviGost: null, odigrano: false, vreme: "", teren: "" });
  localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza));
  osveziPrikazMecevaUAdminu();
};

window.obrisiMec = function(id) {
  if(confirm("Da li ste sigurni da želite da obrišete ovaj meč iz rasporeda?")) {
    utakmiceGrupneBaza = utakmiceGrupneBaza.filter(u => u.id !== id);
    localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza));
    osveziPrikazMecevaUAdminu();
  }
};

function osveziPrikazMecevaUAdminu() {
  matchesByGroupsContainer.innerHTML = "";
  const mecevi = utakmiceGrupneBaza.filter(u => u.godiste === trenutnoSelektovanoGodiste);
  const rasporedZaGodiste = grupeBaza.find(g => g.godiste === trenutnoSelektovanoGodiste);

  if (!rasporedZaGodiste) { 
    groupMatchesManagementBox.classList.add('hidden'); 
    if(adminGroupTablesContainer) adminGroupTablesContainer.innerHTML = "";
    return; 
  }
  
  const rasp = rasporedZaGodiste.raspored.filter(r => r.grupa !== "NERASPOREĐENO");
  const grupeSet = [...new Set(rasp.map(r => r.grupa))].sort();

  if (grupeSet.length === 0) { 
    groupMatchesManagementBox.classList.add('hidden'); 
    if(adminGroupTablesContainer) adminGroupTablesContainer.innerHTML = "";
    return; 
  }
  
  groupMatchesManagementBox.classList.remove('hidden');
  osveziTabeleUAdminu(grupeSet);

  const meceviZaPenaleIds = dobijMeceveKojiZahtevajuPenale();

  grupeSet.forEach(gSlovo => {
    const gDiv = document.createElement('div'); gDiv.style.marginBottom = "30px";
    gDiv.innerHTML = `
      <h4 style="color:#ffcc00; margin-bottom:10px; border-bottom:1px solid #ffcc00; padding-bottom:6px; display:flex; justify-content:space-between; align-items:center;">
        <span>Utakmice Grupe ${gSlovo}</span>
        <button class="action-btn" onclick="dodajPrazanMec('${gSlovo}')" style="font-size:12px; border:1px solid #00ff66; color:#00ff66; border-radius:4px;">➕ Dodaj meč</button>
      </h4>`;

    const timoviOveGrupe = rasp.filter(r => r.grupa === gSlovo).map(r => sveEkipeBaza.find(e => e.id === r.ekipaId)).filter(Boolean);
    const meceviGrupe = mecevi.filter(u => u.grupa === gSlovo).sort((a, b) => a.kolo - b.kolo);
    
    meceviGrupe.forEach(m => {
      const row = document.createElement('div');
      row.style.cssText = "display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.05); padding:10px; border-radius:6px; margin-bottom:8px; flex-wrap:wrap; gap:8px;";
      
      let selectDHTML = `<select id="d-${m.id}" style="width:100%; max-width:130px; font-size:12px; padding:4px; background:#000; border:1px solid #ffcc00; color:#fff; border-radius:4px; outline:none;">`;
      let selectGHTML = `<select id="g-${m.id}" style="width:100%; max-width:130px; font-size:12px; padding:4px; background:#000; border:1px solid #ffcc00; color:#fff; border-radius:4px; outline:none;">`;
      selectDHTML += `<option value="">-- Domaćin --</option>`;
      selectGHTML += `<option value="">-- Gost --</option>`;

      timoviOveGrupe.forEach(t => {
        selectDHTML += `<option value="${t.id}" ${t.id === m.domacinId ? 'selected' : ''}>${t.ime}</option>`;
        selectGHTML += `<option value="${t.id}" ${t.id === m.gostId ? 'selected' : ''}>${t.ime}</option>`;
      });
      selectDHTML += `</select>`;
      selectGHTML += `</select>`;

      const vVal = m.vreme || ""; const tVal = m.teren || "";
      const gdVal = m.goloviDomacin !== null ? m.goloviDomacin : ""; const ggVal = m.goloviGost !== null ? m.goloviGost : "";
      const kVal = m.kolo || 1;
      
      let penaliPoljaHTML = "";
      if (meceviZaPenaleIds.includes(m.id)) {
        const pdVal = m.penaliDomacin !== null && m.penaliDomacin !== undefined ? m.penaliDomacin : "";
        const pgVal = m.penaliGost !== null && m.penaliGost !== undefined ? m.penaliGost : "";
        penaliPoljaHTML = `
            <div style="width:100%; display:flex; justify-content:center; align-items:center; gap:8px; margin-top:5px; padding-top:8px; border-top:1px dashed #ff4444;">
              <span style="font-size:11px; color:#ff4444; font-weight:bold; text-transform:uppercase;">Penali (Mrtva trka):</span>
              <input type="number" id="pen-d-${m.id}" value="${pdVal}" min="0" style="width:35px; text-align:center; padding:3px; background:#000; border:1px solid #ff4444; color:#fff; border-radius:3px; font-weight:bold;">
              <span style="color:#ff4444; font-weight:bold;">:</span>
              <input type="number" id="pen-g-${m.id}" value="${pgVal}" min="0" style="width:35px; text-align:center; padding:3px; background:#000; border:1px solid #ff4444; color:#fff; border-radius:3px; font-weight:bold;">
            </div>
        `;
      }

      row.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:4px; width:45px;">
          <span style="font-size:10px; color:#aaa; text-align:center;">Kolo</span>
          <input type="number" id="kolo-${m.id}" value="${kVal}" min="1" style="font-size:12px; padding:4px; background:#000; border:1px solid #aaa; color:#fff; border-radius:4px; text-align:center;">
        </div>
        
        <div style="display:flex; flex-direction:column; gap:4px; width:75px;">
          <input type="text" id="vreme-${m.id}" value="${vVal}" placeholder="10:00" style="font-size:12px; padding:4px; background:#000; border:1px solid #555; color:#ffcc00; border-radius:4px; text-align:center;">
          <input type="text" id="teren-${m.id}" value="${tVal}" placeholder="Teren 1" style="font-size:12px; padding:4px; background:#000; border:1px solid #555; color:#aaa; border-radius:4px; text-align:center;">
        </div>
        
        <div style="flex:1; text-align:right;">${selectDHTML}</div>
        
        <div style="display:flex; align-items:center; gap:5px; position:relative;">
          <input type="number" id="gd-${m.id}" value="${gdVal}" min="0" style="width:35px; text-align:center; padding:5px; background:#000; border:1px solid #ffcc00; color:#fff; font-weight:bold; border-radius:4px;">
          <span style="font-weight:bold;">:</span>
          <input type="number" id="gg-${m.id}" value="${ggVal}" min="0" style="width:35px; text-align:center; padding:5px; background:#000; border:1px solid #ffcc00; color:#fff; font-weight:bold; border-radius:4px;">
        </div>
        
        <div style="flex:1; text-align:left;">${selectGHTML}</div>
        
        <button onclick="obrisiMec(${m.id})" style="background:none; border:none; cursor:pointer; color:#ff4444; font-size:18px; margin-left:5px;" title="Obriši meč">❌</button>
        ${penaliPoljaHTML}
      `;
      gDiv.appendChild(row);
    });
    matchesByGroupsContainer.appendChild(gDiv);
  });
}

function proveriGrupnePenale() {
  const nereseniPenaliIds = dobijMeceveKojiZahtevajuPenale().filter(id => {
    const m = utakmiceGrupneBaza.find(u => u.id === id);
    return m && (m.penaliDomacin === null || m.penaliGost === null || m.penaliDomacin === undefined);
  });

  if (nereseniPenaliIds.length > 0) {
    const prviNeresenMec = utakmiceGrupneBaza.find(m => m.id === nereseniPenaliIds[0]);
    otvoriModalZaGrupnePenale(prviNeresenMec, prviNeresenMec.grupa);
  }
}

function otvoriModalZaGrupnePenale(mec, gSlovo) {
  trenutniMecZaGrupnePenale = mec;
  const dTim = sveEkipeBaza.find(e => e.id == mec.domacinId);
  const gTim = sveEkipeBaza.find(e => e.id == mec.gostId);
  
  gpGrupaNaziv.innerText = gSlovo;
  gpTim1Ime.innerText = dTim ? dTim.ime : "Domaćin";
  gpTim2Ime.innerText = gTim ? gTim.ime : "Gost";
  
  gpTim1Penali.value = "";
  gpTim2Penali.value = "";
  
  groupPenaltyModal.classList.remove('hidden');
}

btnGpCancel.addEventListener('click', () => {
  groupPenaltyModal.classList.add('hidden');
  trenutniMecZaGrupnePenale = null;
  // Kada admin klikne "Odustani", ponovo renderujemo tabelu i mečeve
  // kako bi se crvena sekcija za penale fizički prikazala direktno ispod tog meča
  osveziPrikazMecevaUAdminu();
});

btnGpConfirm.addEventListener('click', () => {
  if (!trenutniMecZaGrupnePenale) return;
  
  const val1 = gpTim1Penali.value.trim();
  const val2 = gpTim2Penali.value.trim();
  
  if (val1 === "" || val2 === "") {
    alert("Morate uneti rezultat penala za obe ekipe!"); return;
  }
  if (val1 === val2) {
    alert("Penali ne mogu biti nerešeni!"); return;
  }

  const mecIdx = utakmiceGrupneBaza.findIndex(u => u.id === trenutniMecZaGrupnePenale.id);
  if (mecIdx !== -1) {
    utakmiceGrupneBaza[mecIdx].penaliDomacin = parseInt(val1);
    utakmiceGrupneBaza[mecIdx].penaliGost = parseInt(val2);
    localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza));
  }
  
  groupPenaltyModal.classList.add('hidden');
  trenutniMecZaGrupnePenale = null;
  
  osveziPrikazMecevaUAdminu();
  proveriGrupnePenale(); 
});


btnSaveAllResults.addEventListener('click', () => {
  const mecevi = utakmiceGrupneBaza.filter(u => u.godiste === trenutnoSelektovanoGodiste);
  mecevi.forEach(m => {
    const dInp = document.getElementById(`d-${m.id}`);
    const gInp = document.getElementById(`g-${m.id}`);
    const koloInp = document.getElementById(`kolo-${m.id}`);
    const gdInp = document.getElementById(`gd-${m.id}`);
    const ggInp = document.getElementById(`gg-${m.id}`);
    const vrInp = document.getElementById(`vreme-${m.id}`);
    const terInp = document.getElementById(`teren-${m.id}`);
    const pdInp = document.getElementById(`pen-d-${m.id}`);
    const pgInp = document.getElementById(`pen-g-${m.id}`);

    if (gdInp && ggInp) { 
      m.domacinId = (dInp && dInp.value) ? parseInt(dInp.value) : null;
      m.gostId = (gInp && gInp.value) ? parseInt(gInp.value) : null;
      m.kolo = (koloInp && koloInp.value) ? parseInt(koloInp.value) : 1;

      if (gdInp.value !== "" && ggInp.value !== "") {
        m.goloviDomacin = parseInt(gdInp.value);
        m.goloviGost = parseInt(ggInp.value);
        m.odigrano = true;
      } else {
        m.goloviDomacin = null; m.goloviGost = null; m.odigrano = false;
      }
      m.vreme = vrInp ? vrInp.value.trim() : "";
      m.teren = terInp ? terInp.value.trim() : "";

      // Ako su se pojavila ugrađena polja za penale, pročitaj i njih
      if (pdInp && pgInp) {
        if (pdInp.value !== "" && pgInp.value !== "") {
          m.penaliDomacin = parseInt(pdInp.value);
          m.penaliGost = parseInt(pgInp.value);
        } else {
          m.penaliDomacin = null;
          m.penaliGost = null;
        }
      }
    }
  });

  localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza));
  osveziPrikazMecevaUAdminu(); 
  alert("Svi podaci grupne faze su uspešno sačuvani!");
  
  proveriGrupnePenale();
});

btnResetMatches.addEventListener('click', () => {
  if (confirm("Da li sigurno želiš da obrišeš rezultate ove grupne faze?")) {
    utakmiceGrupneBaza = utakmiceGrupneBaza.filter(u => u.godiste !== trenutnoSelektovanoGodiste);
    localStorage.setItem('utakmiceGrupneBaza', JSON.stringify(utakmiceGrupneBaza));
    generisiMeceveGrupneFaze(); osveziPrikazMecevaUAdminu();
  }
});


// --- ELIMINACIONA FAZA ---
function prikaziEliminacionuFazu(kontejnerTarget = bracketMatchesWrapper) {
  kontejnerTarget.innerHTML = "";
  const faza = eliminacionaBaza.find(e => e.godiste === trenutnoSelektovanoGodiste);
  
  if (!faza || faza.mecevi.length === 0) {
    kontejnerTarget.innerHTML = `<p class="empty-table-text">Eliminaciona faza još uvek nije generisana.</p>`;
    return;
  }

  faza.mecevi.forEach(m => {
    const card = document.createElement('div'); card.className = "bracket-match-card";
    const dLog = m.domacinLogo || DEFAULT_LOGO; const gLog = m.gostLogo || DEFAULT_LOGO;
    const dIme = m.domacinIme || "TBD"; const gIme = m.gostIme || "TBD";
    const dG = m.goloviDomacin !== null ? m.goloviDomacin : ""; const gG = m.goloviGost !== null ? m.goloviGost : "";
    
    let penaliHTML = "";
    if (jeAdminPrijavljen) {
      penaliHTML = `
        <div class="penalty-box" style="display: ${(m.odigrano && m.goloviDomacin === m.goloviGost) ? 'block' : 'none'};">
          <span style="font-weight:bold; color:#ff4444;">PENALI:</span>
          <input type="number" min="0" id="pen-d-${m.id}" value="${m.penaliDomacin!==null?m.penaliDomacin:''}" style="width:30px; text-align:center; padding:2px; background:#000; border:1px solid #ff4444; color:#fff; border-radius:4px; margin-left:10px;">
          :
          <input type="number" min="0" id="pen-g-${m.id}" value="${m.penaliGost!==null?m.penaliGost:''}" style="width:30px; text-align:center; padding:2px; background:#000; border:1px solid #ff4444; color:#fff; border-radius:4px;">
        </div>
      `;
    } else if (m.odigrano && m.goloviDomacin === m.goloviGost) {
      penaliHTML = `<div style="text-align:center; color:#ff4444; font-size:12px; margin-top:5px; font-weight:bold;">Penali: ${m.penaliDomacin} : ${m.penaliGost}</div>`;
    }

    if (jeAdminPrijavljen) {
      card.innerHTML = `
        <div class="bracket-match-title">${m.naslov} <span style="color:#aaa; font-size:12px;">(${m.opis})</span></div>
        <div style="display:flex; justify-content:center; gap:10px; margin-bottom:10px;">
          <input type="text" id="el-vreme-${m.id}" value="${m.vreme||''}" placeholder="12:00" style="width:60px; text-align:center; font-size:11px; padding:3px; background:#000; border:1px solid #555; color:#ffcc00; border-radius:3px;">
          <input type="text" id="el-teren-${m.id}" value="${m.teren||''}" placeholder="Teren 1" style="width:80px; text-align:center; font-size:11px; padding:3px; background:#000; border:1px solid #555; color:#aaa; border-radius:3px;">
        </div>
        <div class="bracket-match-teams">
          <div class="bracket-team-name right">${dIme} <img src="${dLog}" class="team-logo-mini" style="margin-left:5px; margin-right:0;"></div>
          <div style="display:flex; justify-content:center; align-items:center; gap:5px;">
            <input type="number" min="0" id="el-gd-${m.id}" value="${dG}" ${!m.domacinId ? 'disabled' : ''} style="width:35px; text-align:center; padding:4px; background:#000; border:1px solid #ffcc00; color:#fff; font-weight:bold; border-radius:4px;">
            <span style="color:#ffcc00; font-weight:bold;">:</span>
            <input type="number" min="0" id="el-gg-${m.id}" value="${gG}" ${!m.gostId ? 'disabled' : ''} style="width:35px; text-align:center; padding:4px; background:#000; border:1px solid #ffcc00; color:#fff; font-weight:bold; border-radius:4px;">
          </div>
          <div class="bracket-team-name left"><img src="${gLog}" class="team-logo-mini"> ${gIme}</div>
        </div>
        ${penaliHTML}
      `;
    } else {
      const vText = m.vreme ? m.vreme : "--:--"; const tText = m.teren ? m.teren : "-";
      card.innerHTML = `
        <div class="bracket-match-title">${m.naslov} <span style="color:#aaa; font-size:12px;">(${m.opis})</span></div>
        <div style="text-align:center; font-size:11px; color:#aaa; margin-bottom:8px;">🕒 ${vText} &nbsp;|&nbsp; 🏟️ ${tText}</div>
        <div class="bracket-match-teams">
          <div class="bracket-team-name right">${dIme} <img src="${dLog}" class="team-logo-mini" style="margin-left:5px; margin-right:0;"></div>
          <div class="public-match-score" style="margin:0;">${m.odigrano ? `${dG} : ${gG}` : '- : -'}</div>
          <div class="bracket-team-name left"><img src="${gLog}" class="team-logo-mini"> ${gIme}</div>
        </div>
        ${penaliHTML}
      `;
    }
    kontejnerTarget.appendChild(card);
  });

  if (jeAdminPrijavljen && kontejnerTarget === bracketMatchesWrapper) {
    const btnSave = document.createElement('button');
    btnSave.className = "save-btn-modal"; btnSave.innerText = "💾 Sačuvaj rezultate i ažuriraj žreb";
    btnSave.style.width = "100%"; btnSave.style.padding = "14px"; btnSave.style.marginTop = "15px";
    btnSave.onclick = sacuvajEliminacioneRezultate;
    kontejnerTarget.appendChild(btnSave);
  }
}

btnGenerateBracket.addEventListener('click', () => {
  // PROVERA ZA MRTVU TRKU PRE GENERISANJA
  const nereseniPenaliIds = dobijMeceveKojiZahtevajuPenale().filter(id => {
    const u = utakmiceGrupneBaza.find(m => m.id === id);
    return u && (u.penaliDomacin === null || u.penaliGost === null || u.penaliDomacin === undefined);
  });

  if (nereseniPenaliIds.length > 0) {
    alert("🛑 Generisanje žreba je ZABRANJENO!\nPostoji nerešena 'mrtva trka' u grupnoj fazi. Morate uneti rezultat penala za izjednačene ekipe pre nego što formirate eliminacionu fazu.");
    return;
  }

  const tip = bracketTypeSelect.value;
  const tabA = dobijSortiranuTabeluZaGrupu("A"); const tabB = dobijSortiranuTabeluZaGrupu("B");
  
  if(tabA.length < 2 || tabB.length < 2) { alert("Grupe A i B moraju imati minimum po 2 odigrane ekipe!"); return; }

  let mecevi = [];
  if (tip === "SF") {
    mecevi.push({ id:"sf1", faza:"SF1", naslov:"Polufinale 1", opis:"A1 - B2", domacinId:tabA[0].id, domacinIme:tabA[0].ime, domacinLogo:tabA[0].logo, gostId:tabB[1].id, gostIme:tabB[1].ime, gostLogo:tabB[1].logo, goloviDomacin:null, goloviGost:null, penaliDomacin:null, penaliGost:null, odigrano:false, vreme:"", teren:"" });
    mecevi.push({ id:"sf2", faza:"SF2", naslov:"Polufinale 2", opis:"B1 - A2", domacinId:tabB[0].id, domacinIme:tabB[0].ime, domacinLogo:tabB[0].logo, gostId:tabA[1].id, gostIme:tabA[1].ime, gostLogo:tabA[1].logo, goloviDomacin:null, goloviGost:null, penaliDomacin:null, penaliGost:null, odigrano:false, vreme:"", teren:"" });
  } else {
    // Četvrtfinale: A1-B2, A2-B1, C1-D2, C2-D1
    const tabC = dobijSortiranuTabeluZaGrupu("C"); const tabD = dobijSortiranuTabeluZaGrupu("D");
    if(tabC.length < 2 || tabD.length < 2) { alert("Za Četvrtfinale su potrebne i grupe C i D sa po minimum 2 ekipe!"); return; }
    
    mecevi.push({ id:"qf1", faza:"QF1", naslov:"Četvrtfinale 1", opis:"A1 - B2", domacinId:tabA[0].id, domacinIme:tabA[0].ime, domacinLogo:tabA[0].logo, gostId:tabB[1].id, gostIme:tabB[1].ime, gostLogo:tabB[1].logo, goloviDomacin:null, goloviGost:null, penaliDomacin:null, penaliGost:null, odigrano:false, vreme:"", teren:"" });
    mecevi.push({ id:"qf2", faza:"QF2", naslov:"Četvrtfinale 2", opis:"A2 - B1", domacinId:tabA[1].id, domacinIme:tabA[1].ime, domacinLogo:tabA[1].logo, gostId:tabB[0].id, gostIme:tabB[0].ime, gostLogo:tabB[0].logo, goloviDomacin:null, goloviGost:null, penaliDomacin:null, penaliGost:null, odigrano:false, vreme:"", teren:"" });
    mecevi.push({ id:"qf3", faza:"QF3", naslov:"Četvrtfinale 3", opis:"C1 - D2", domacinId:tabC[0].id, domacinIme:tabC[0].ime, domacinLogo:tabC[0].logo, gostId:tabD[1].id, gostIme:tabD[1].ime, gostLogo:tabD[1].logo, goloviDomacin:null, goloviGost:null, penaliDomacin:null, penaliGost:null, odigrano:false, vreme:"", teren:"" });
    mecevi.push({ id:"qf4", faza:"QF4", naslov:"Četvrtfinale 4", opis:"C2 - D1", domacinId:tabC[1].id, domacinIme:tabC[1].ime, domacinLogo:tabC[1].logo, gostId:tabD[0].id, gostIme:tabD[0].ime, gostLogo:tabD[0].logo, goloviDomacin:null, goloviGost:null, penaliDomacin:null, penaliGost:null, odigrano:false, vreme:"", teren:"" });
    
    mecevi.push({ id:"sf1", faza:"SF1", naslov:"Polufinale 1", opis:"Pob. QF1 - Pob. QF3", domacinId:null, domacinIme:"?", domacinLogo:null, gostId:null, gostIme:"?", gostLogo:null, goloviDomacin:null, goloviGost:null, penaliDomacin:null, penaliGost:null, odigrano:false, vreme:"", teren:"" });
    mecevi.push({ id:"sf2", faza:"SF2", naslov:"Polufinale 2", opis:"Pob. QF2 - Pob. QF4", domacinId:null, domacinIme:"?", domacinLogo:null, gostId:null, gostIme:"?", gostLogo:null, goloviDomacin:null, goloviGost:null, penaliDomacin:null, penaliGost:null, odigrano:false, vreme:"", teren:"" });
  }

  mecevi.push({ id:"3p", faza:"3P", naslov:"Utakmica za 3. mesto", opis:"Poraženi iz polufinala", domacinId:null, domacinIme:"?", domacinLogo:null, gostId:null, gostIme:"?", gostLogo:null, goloviDomacin:null, goloviGost:null, penaliDomacin:null, penaliGost:null, odigrano:false, vreme:"", teren:"" });
  mecevi.push({ id:"f", faza:"F", naslov:"🏆 FINALE", opis:"Pobednici polufinala", domacinId:null, domacinIme:"?", domacinLogo:null, gostId:null, gostIme:"?", gostLogo:null, goloviDomacin:null, goloviGost:null, penaliDomacin:null, penaliGost:null, odigrano:false, vreme:"", teren:"" });

  eliminacionaBaza = eliminacionaBaza.filter(e => e.godiste !== trenutnoSelektovanoGodiste);
  eliminacionaBaza.push({ godiste: trenutnoSelektovanoGodiste, mecevi: mecevi });
  sacuvajEliminacije(); alert("Eliminaciona faza je uspešno generisana!"); prikaziEliminacionuFazu();
});

btnResetBracket.addEventListener('click', () => {
  if (confirm("Da li sigurno želite da obrišete celokupnu eliminacionu fazu za ovu generaciju?")) {
    eliminacionaBaza = eliminacionaBaza.filter(e => e.godiste !== trenutnoSelektovanoGodiste);
    sacuvajEliminacije(); prikaziEliminacionuFazu(); osveziPodijum();
  }
});

function sacuvajEliminacioneRezultate() {
  const fazaIdx = eliminacionaBaza.findIndex(e => e.godiste === trenutnoSelektovanoGodiste);
  if (fazaIdx === -1) return;
  const mecevi = eliminacionaBaza[fazaIdx].mecevi;

  mecevi.forEach(mec => {
    const gdInp = document.getElementById(`el-gd-${mec.id}`);
    const ggInp = document.getElementById(`el-gg-${mec.id}`);
    const vrInp = document.getElementById(`el-vreme-${mec.id}`);
    const terInp = document.getElementById(`el-teren-${mec.id}`);
    const pdInp = document.getElementById(`pen-d-${mec.id}`);
    const pgInp = document.getElementById(`pen-g-${mec.id}`);

    if (gdInp && ggInp) {
      if(gdInp.value !== "" && ggInp.value !== "") {
        mec.goloviDomacin = parseInt(gdInp.value); mec.goloviGost = parseInt(ggInp.value); mec.odigrano = true;
      } else { 
        mec.goloviDomacin = null; mec.goloviGost = null; mec.odigrano = false; 
      }
      if(vrInp) mec.vreme = vrInp.value;
      if(terInp) mec.teren = terInp.value;
      
      if (mec.odigrano && mec.goloviDomacin === mec.goloviGost) {
        if(pdInp && pgInp && pdInp.value !== "" && pgInp.value !== "") {
          mec.penaliDomacin = parseInt(pdInp.value); mec.penaliGost = parseInt(pgInp.value);
        } else { mec.penaliDomacin = null; mec.penaliGost = null; }
      } else { mec.penaliDomacin = null; mec.penaliGost = null; }
    }
  });

  // AUTO-NAPREDOVANJE
  const getPobGub = (m) => {
    if(!m.odigrano) return {p:null, g:null};
    if(m.goloviDomacin > m.goloviGost) return {p: {id:m.domacinId, ime:m.domacinIme, logo:m.domacinLogo}, g: {id:m.gostId, ime:m.gostIme, logo:m.gostLogo}};
    if(m.goloviDomacin < m.goloviGost) return {p: {id:m.gostId, ime:m.gostIme, logo:m.gostLogo}, g: {id:m.domacinId, ime:m.domacinIme, logo:m.domacinLogo}};
    if(m.penaliDomacin !== null && m.penaliGost !== null) {
      if(m.penaliDomacin > m.penaliGost) return {p: {id:m.domacinId, ime:m.domacinIme, logo:m.domacinLogo}, g: {id:m.gostId, ime:m.gostIme, logo:m.gostLogo}};
      if(m.penaliDomacin < m.penaliGost) return {p: {id:m.gostId, ime:m.gostIme, logo:m.gostLogo}, g: {id:m.domacinId, ime:m.domacinIme, logo:m.domacinLogo}};
    }
    return {p:null, g:null}; 
  };

  const mecSF1 = mecevi.find(m => m.id === "sf1"); const mecSF2 = mecevi.find(m => m.id === "sf2");
  const mecF = mecevi.find(m => m.id === "f"); const mec3P = mecevi.find(m => m.id === "3p");
  const mecQF1 = mecevi.find(m => m.id === "qf1");

  if(mecQF1) { 
    const rQF1 = getPobGub(mecQF1); const rQF2 = getPobGub(mecevi.find(m=>m.id==="qf2"));
    const rQF3 = getPobGub(mecevi.find(m=>m.id==="qf3")); const rQF4 = getPobGub(mecevi.find(m=>m.id==="qf4"));
    if(rQF1.p) { mecSF1.domacinId = rQF1.p.id; mecSF1.domacinIme = rQF1.p.ime; mecSF1.domacinLogo = rQF1.p.logo; }
    if(rQF3.p) { mecSF1.gostId = rQF3.p.id; mecSF1.gostIme = rQF3.p.ime; mecSF1.gostLogo = rQF3.p.logo; }
    if(rQF2.p) { mecSF2.domacinId = rQF2.p.id; mecSF2.domacinIme = rQF2.p.ime; mecSF2.domacinLogo = rQF2.p.logo; }
    if(rQF4.p) { mecSF2.gostId = rQF4.p.id; mecSF2.gostIme = rQF4.p.ime; mecSF2.gostLogo = rQF4.p.logo; }
  }

  if(mecSF1 && mecSF2) {
    const rSF1 = getPobGub(mecSF1); const rSF2 = getPobGub(mecSF2);
    if(rSF1.p) { mecF.domacinId = rSF1.p.id; mecF.domacinIme = rSF1.p.ime; mecF.domacinLogo = rSF1.p.logo; mec3P.domacinId = rSF1.g.id; mec3P.domacinIme = rSF1.g.ime; mec3P.domacinLogo = rSF1.g.logo; }
    if(rSF2.p) { mecF.gostId = rSF2.p.id; mecF.gostIme = rSF2.p.ime; mecF.gostLogo = rSF2.p.logo; mec3P.gostId = rSF2.g.id; mec3P.gostIme = rSF2.g.ime; mec3P.gostLogo = rSF2.g.logo; }
  }

  sacuvajEliminacije(); alert("Rezultati sačuvani i žreb ažuriran!"); prikaziEliminacionuFazu(); osveziPodijum();
}

function osveziPodijum() {
  const lblGold = document.getElementById('podium-gold'); const imgGold = document.getElementById('podium-logo-gold');
  const lblSilver = document.getElementById('podium-silver'); const imgSilver = document.getElementById('podium-logo-silver');
  const lblBronze = document.getElementById('podium-bronze'); const imgBronze = document.getElementById('podium-logo-bronze');
  
  lblGold.innerText = "--"; imgGold.classList.add('hidden');
  lblSilver.innerText = "--"; imgSilver.classList.add('hidden');
  lblBronze.innerText = "--"; imgBronze.classList.add('hidden');

  const faza = eliminacionaBaza.find(e => e.godiste === trenutnoSelektovanoGodiste);
  if (!faza) return;

  const getPobGubStr = (m) => {
    if(!m.odigrano) return {p:null, g:null};
    if(m.goloviDomacin > m.goloviGost) return {p: m.domacinIme, pL: m.domacinLogo, g: m.gostIme, gL: m.gostLogo};
    if(m.goloviDomacin < m.goloviGost) return {p: m.gostIme, pL: m.gostLogo, g: m.domacinIme, gL: m.domacinLogo};
    if(m.penaliDomacin > m.penaliGost) return {p: m.domacinIme, pL: m.domacinLogo, g: m.gostIme, gL: m.gostLogo};
    if(m.penaliDomacin < m.penaliGost) return {p: m.gostIme, pL: m.gostLogo, g: m.domacinIme, gL: m.domacinLogo};
    return {p:null, g:null};
  };

  const mecF = faza.mecevi.find(m => m.id === "f");
  if (mecF && mecF.odigrano) {
    const res = getPobGubStr(mecF);
    if(res.p) {
      lblGold.innerText = res.p; imgGold.src = res.pL || DEFAULT_LOGO; imgGold.classList.remove('hidden');
      lblSilver.innerText = res.g; imgSilver.src = res.gL || DEFAULT_LOGO; imgSilver.classList.remove('hidden');
    }
  }

  const mec3P = faza.mecevi.find(m => m.id === "3p");
  if (mec3P && mec3P.odigrano) {
    const res = getPobGubStr(mec3P);
    if(res.p) { lblBronze.innerText = res.p; imgBronze.src = res.pL || DEFAULT_LOGO; imgBronze.classList.remove('hidden'); }
  }
}

// --- ARHIVA ---
function osveziEkranIstorijeIKante() {
  historyItemsContainer.innerHTML = "";
  if (istorijaKupovaBaza.length === 0) { historyItemsContainer.innerHTML = `<p class="empty-table-text" style="text-align:left;">Nema arhiviranih turnira.</p>`; } 
  else {
    istorijaKupovaBaza.sort((a,b) => b.godinaTurnira - a.godinaTurnira).forEach(stariKup => {
      const div = document.createElement('div'); div.className = "history-card";
      const adminGumb = jeAdminPrijavljen ? `<button class="back-btn" style="border-color:#ff4444; color:#ff4444;" onclick="baciKupUKantu(${stariKup.godinaTurnira})">🗑️ Obriši</button>` : "";
      div.innerHTML = `<div><h4>🏆 Atletiko Kup ${stariKup.godinaTurnira}.</h4><p>Prijavljenih ekipa: ${stariKup.ekipe.length}</p></div><div class="history-actions">${adminGumb}</div>`;
      historyItemsContainer.appendChild(div);
    });
  }
  trashItemsContainer.innerHTML = "";
  if (kantaKupovaBaza.length === 0) { adminTrashBinPanel.classList.add('hidden'); }
  else if (jeAdminPrijavljen) {
    adminTrashBinPanel.classList.remove('hidden');
    kantaKupovaBaza.forEach(obrisaniKup => {
      const div = document.createElement('div'); div.className = "history-card"; div.style.borderColor = "#ff9900";
      div.innerHTML = `<div><h4 style="color:#ff9900;">🗑️ Kup ${obrisaniKup.godinaTurnira}. (U kanti)</h4></div><div class="history-actions"><button class="back-btn" style="border-color:#00ff66; color:#00ff66;" onclick="vratiKupIzKante(${obrisaniKup.godinaTurnira})">↩️ Vrati</button><button class="back-btn" style="background:#ff4444; color:#fff; border-color:#ff4444;" onclick="trajnoObrisiIzKante(${obrisaniKup.godinaTurnira})">❌ Uništi</button></div>`;
      trashItemsContainer.appendChild(div);
    });
  }
}

window.baciKupUKantu = function(godina) {
  if (confirm("Premestiti turnir u kantu?")) {
    const kupZaSmece = istorijaKupovaBaza.find(k => k.godinaTurnira == godina);
    if (kupZaSmece) { kantaKupovaBaza.push(kupZaSmece); localStorage.setItem('kantaKupovaBaza', JSON.stringify(kantaKupovaBaza)); istorijaKupovaBaza = istorijaKupovaBaza.filter(k => k.godinaTurnira != godina); localStorage.setItem('istorijaKupovaBaza', JSON.stringify(istorijaKupovaBaza)); osveziEkranIstorijeIKante(); }
  }
};
window.vratiKupIzKante = function(godina) {
  const k = kantaKupovaBaza.find(k => k.godinaTurnira == godina);
  if (k) { istorijaKupovaBaza.push(k); localStorage.setItem('istorijaKupovaBaza', JSON.stringify(istorijaKupovaBaza)); kantaKupovaBaza = kantaKupovaBaza.filter(kx => kx.godinaTurnira != godina); localStorage.setItem('kantaKupovaBaza', JSON.stringify(kantaKupovaBaza)); osveziEkranIstorijeIKante(); }
};
window.trajnoObrisiIzKante = function(godina) {
  if (confirm("Zauvek brišete turnir?")) { kantaKupovaBaza = kantaKupovaBaza.filter(k => k.godinaTurnira != godina); localStorage.setItem('kantaKupovaBaza', JSON.stringify(kantaKupovaBaza)); osveziEkranIstorijeIKante(); }
};

// --- RUTIRANJE ---
btnCurrentCup.addEventListener('click', () => { sakriSveEkrane(); osveziPrikazGodina(); currentCupScreen.classList.remove('hidden'); ageSelect.value = ""; });
btnHistory.addEventListener('click', () => { sakriSveEkrane(); osveziEkranIstorijeIKante(); historyScreen.classList.remove('hidden'); });
btnTrophyRoom.addEventListener('click', () => { sakriSveEkrane(); trophyRoomScreen.classList.remove('hidden'); });
const vratiNaPocetnu = () => { sakriSveEkrane(); welcomeScreen.classList.remove('hidden'); };
btnBackHome1.addEventListener('click', vratiNaPocetnu); btnBackHome2.addEventListener('click', vratiNaPocetnu); btnBackHome3.addEventListener('click', vratiNaPocetnu);

// KADA SE ODABERE GODISTE
ageSelect.addEventListener('change', (e) => {
  trenutnoSelektovanoGodiste = e.target.value;
  if (trenutnoSelektovanoGodiste) { 
    sakriSveEkrane(); 
    dashboardTitle.innerText = `Kup - Generacija ${trenutnoSelektovanoGodiste}.`; 
    ageDashboardScreen.classList.remove('hidden'); 
    osveziDugmadPoStatusu(); 
    osveziPodijum(); 

    if (!jeAdminPrijavljen) {
      document.querySelector('.dashboard-grid').classList.add('hidden');
      publicAllInOneContainer.classList.remove('hidden');
      publicAllInOneContainer.innerHTML = "";
      
      const wrapTabel = document.createElement('div');
      generisiJavneTabeleIRezultate(wrapTabel);
      publicAllInOneContainer.appendChild(wrapTabel);

      const wrapElim = document.createElement('div');
      prikaziEliminacionuFazu(wrapElim);
      publicAllInOneContainer.appendChild(wrapElim);
    } else {
      document.querySelector('.dashboard-grid').classList.remove('hidden');
      publicAllInOneContainer.classList.add('hidden');
    }
  }
});

btnBackToAgeSelect.addEventListener('click', () => { sakriSveEkrane(); currentCupScreen.classList.remove('hidden'); ageSelect.value = ""; });

btnAdminLoginTrigger.addEventListener('click', () => {
  if (jeAdminPrijavljen) { jeAdminPrijavljen = false; osveziDugmadPoStatusu(); alert("Odjavljeni ste."); vratiNaPocetnu(); } else { adminPasswordInput.value = ""; loginModal.classList.remove('hidden'); adminPasswordInput.focus(); }
});
btnModalCancel.addEventListener('click', () => { loginModal.classList.add('hidden'); });
btnModalConfirm.addEventListener('click', () => {
  if (adminPasswordInput.value === "atletiko2026") { jeAdminPrijavljen = true; loginModal.classList.add('hidden'); osveziDugmadPoStatusu(); } else { alert("Netačna lozinka!"); }
});
adminPasswordInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') btnModalConfirm.click(); });

function otvoriPodStranicu(nazivSekcije, jeAdminSekcija) {
  if (jeAdminSekcija && !jeAdminPrijavljen) { alert("Pristup odbijen!"); return; }
  sakriSveEkrane(); subPageTitle.innerText = `${nazivSekcije} (${trenutnoSelektovanoGodiste}. godište)`; subPageScreen.classList.remove('hidden');
  
  if (nazivSekcije === "Unos Ekipa") { teamsManagerContainer.classList.remove('hidden'); prikaziEkipeZaSelektovanoGodiste(); }
  else if (nazivSekcije === "Grupna Faza / Unos") { groupsManagerContainer.classList.remove('hidden'); prikaziGrupnuFazuMenadzer(); }
  else if (nazivSekcije === "Eliminaciona Faza") { bracketContainer.classList.remove('hidden'); prikaziEliminacionuFazu(); }
}

btnUnosEkipa.addEventListener('click', () => otvoriPodStranicu("Unos Ekipa", true));
btnGrupnaFaza.addEventListener('click', () => otvoriPodStranicu("Grupna Faza / Unos", true));
btnEliminacionaFaza.addEventListener('click', () => otvoriPodStranicu("Eliminaciona Faza", true));
btnBackToDashboard.addEventListener('click', () => { 
  sakriSveEkrane(); 
  ageDashboardScreen.classList.remove('hidden'); 
  osveziPodijum(); 
});

osveziPrikazGodina(); osveziDugmadPoStatusu();