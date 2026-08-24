/* ==========================================================================
   HEALTHGRID ENTERPRISE STATE & LOGIC ENGINE
   ========================================================================== */

// --- MULTI-PATIENT DATABASE ---
const patientsData = {
  sarahJenkins: {
    id: 'HG-8904-2026',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    dob: '11/14/1994',
    age: 32,
    gender: 'Female',
    bloodType: 'O+ POSITIVE',
    allergies: 'Penicillin (Anaphylactic), Latex Sensitivity',
    ice: 'Mark Jenkins (Spouse) • +91 98765 43210',
    healthScore: 98.4,
    recordsCount: 84,
    vitals: { hr: 72, bp: '118/78', glucose: 92, hrv: 62 },
    highRiskAlerts: [
      '<strong class="text-danger">Severe Allergy:</strong> Penicillin (Anaphylactic Reaction logged 2012)',
      '<strong>Moderate Risk:</strong> Mild Latex Sensitivity',
      '<strong>Genetic Flag:</strong> Elevated Risk Factor for Familial Hypercholesterolemia'
    ],
    milestones: [
      '<strong>2018:</strong> Laparoscopic Appendectomy (Fortis Healthcare)',
      '<strong>2006:</strong> Tonsillectomy (Apollo Children\'s Hospital)',
      '<strong>1994:</strong> Full Term Birth (Birth weight 3.4kg, APGAR 9/10)'
    ],
    timeline: [
      {
        id: 'rec-001',
        year: 2026,
        date: 'Aug 14, 2026',
        category: 'Lab Report',
        title: 'Comprehensive Cardiovascular Risk & Lipid Panel',
        facility: 'Fortis Heart Institute, New Delhi',
        doctor: 'Dr. Alexander Wright, MD',
        desc: 'Total Cholesterol: 185 mg/dL, HDL: 58 mg/dL, LDL: 104 mg/dL. ECG shows normal sinus rhythm without ischemia.',
        tags: ['Cardiology', 'LOINC-24357', 'Verified Signature']
      },
      {
        id: 'rec-002',
        year: 2024,
        date: 'Nov 02, 2024',
        category: 'Prescription',
        title: 'Atorvastatin 20mg Daily Prescription Logged',
        facility: 'Apollo Pharmacy #4920',
        doctor: 'Dr. Alexander Wright, MD',
        desc: 'Initiated primary prevention statin therapy following familial hypercholesterolemia screening.',
        tags: ['RxNorm-6472', 'E-Prescription', 'Active']
      },
      {
        id: 'rec-003',
        year: 2021,
        date: 'Mar 15, 2021',
        category: 'Immunization',
        title: 'Covishield mRNA Booster & Seasonal Influenza Vaccination',
        facility: 'Max Healthcare Immunization Center',
        doctor: 'Dr. Elena Rostova, MD',
        desc: 'Administered in left deltoid. No acute adverse reactions observed.',
        tags: ['CoWIN Registry', 'CVX-208', 'Immunization']
      },
      {
        id: 'rec-004',
        year: 2018,
        date: 'Jun 22, 2018',
        category: 'Surgery',
        title: 'Laparoscopic Appendectomy Procedure',
        facility: 'Fortis Hospital, Gurgaon',
        doctor: 'Dr. Marcus Vance, FACS',
        desc: 'Uncomplicated laparoscopic removal of acute non-perforated appendicitis.',
        tags: ['CPT-44970', 'Inpatient Surgery', 'Discharged']
      },
      {
        id: 'rec-005',
        year: 1994,
        date: 'Nov 14, 1994',
        category: 'Pediatric',
        title: 'Full Term Birth Record & Neonatal Screening',
        facility: 'AIIMS Maternity Wing, New Delhi',
        doctor: 'Dr. Patricia Hayes, MD',
        desc: 'Spontaneous vaginal delivery. Birth weight: 3.4kg, APGAR Scores: 9 (1 min), 10 (5 min).',
        tags: ['Birth Certificate', 'APGAR 10/10', 'Lifetime Origin']
      }
    ],
    reminders: [
      { id: 'rem-1', title: 'Atorvastatin 20mg - Evening Dose', category: 'Medication', time: '20:00', freq: 'Daily', completed: false },
      { id: 'rem-2', title: 'Hydration Target (2.5 Liters)', category: 'Lifestyle', time: '14:00', freq: 'Daily', completed: true }
    ],
    prescriptions: [
      { id: 'rx-101', name: 'Atorvastatin 20mg Oral Tablet', dosage: '1 Tablet Daily at bedtime', doctor: 'Dr. Alexander Wright, MD', refills: 3, pharmacy: 'Apollo Pharmacy', rxNo: 'RX-998234' }
    ]
  },

  davidMiller: {
    id: 'HG-4019-2026',
    name: 'David Miller',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    dob: '04/22/1968',
    age: 58,
    gender: 'Male',
    bloodType: 'A+ POSITIVE',
    allergies: 'Sulfa Drugs (Hypersensitivity), Codeine',
    ice: 'Rachel Miller (Daughter) • +91 94123 45678',
    healthScore: 86.2,
    recordsCount: 112,
    vitals: { hr: 84, bp: '142/90', glucose: 135, hrv: 42 },
    highRiskAlerts: [
      '<strong class="text-danger">Stage 2 Hypertension:</strong> Requires dual therapy compliance monitoring',
      '<strong class="text-danger">Type 2 Diabetes Mellitus:</strong> HbA1c 7.4% (Last test June 2026)',
      '<strong>Sulfa Drug Allergy:</strong> Urticaria & rash logged 2015'
    ],
    milestones: [
      '<strong>2022:</strong> Colonoscopy Screening - Benign Polyps Removed',
      '<strong>2015:</strong> Right Knee Meniscectomy',
      '<strong>1968:</strong> Born in St. Stephen\'s Hospital'
    ],
    timeline: [
      {
        id: 'rec-201',
        year: 2026,
        date: 'Jun 18, 2026',
        category: 'Lab Report',
        title: 'HbA1c & Fasting Metabolic Panel',
        facility: 'SRL Diagnostics Center',
        doctor: 'Dr. Alexander Wright, MD',
        desc: 'HbA1c: 7.4%, Fasting Glucose: 135 mg/dL, eGFR: 88 mL/min.',
        tags: ['Endocrinology', 'LOINC-4548-4', 'Diabetes']
      }
    ],
    reminders: [
      { id: 'rem-21', title: 'Metformin 850mg with Breakfast', category: 'Medication', time: '08:00', freq: 'Daily', completed: true }
    ],
    prescriptions: [
      { id: 'rx-201', name: 'Lisinopril 20mg Oral Tablet', dosage: '1 Tablet Daily in morning', doctor: 'Dr. Alexander Wright, MD', refills: 6, pharmacy: 'MedPlus Pharmacy', rxNo: 'RX-771029' }
    ]
  },

  arjunSharma: {
    id: 'HG-9108-2026',
    name: 'Arjun Sharma',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    dob: '08/19/1990',
    age: 36,
    gender: 'Male',
    bloodType: 'B+ POSITIVE',
    allergies: 'Dust Mites, Shellfish',
    ice: 'Priya Sharma (Wife) • +91 98112 34567',
    healthScore: 95.8,
    recordsCount: 64,
    vitals: { hr: 68, bp: '120/80', glucose: 95, hrv: 68 },
    highRiskAlerts: [
      '<strong>Mild Seasonal Allergic Rhinitis</strong>',
      '<strong>Optimal Cardiac Parameters Logged</strong>'
    ],
    milestones: [
      '<strong>2021:</strong> Covaxin Dose 1 & Dose 2 Certified',
      '<strong>1990:</strong> Born in Sir Ganga Ram Hospital, Delhi'
    ],
    timeline: [
      {
        id: 'rec-501',
        year: 2026,
        date: 'May 12, 2026',
        category: 'Lab Report',
        title: 'Executive Health Screening & Vitamin Profile',
        facility: 'Apollo Health Check Center, Bengaluru',
        doctor: 'Dr. Alexander Wright, MD',
        desc: 'Vitamin D3: 38 ng/mL, Vitamin B12: 450 pg/mL, Triglycerides: 110 mg/dL. Baseline healthy.',
        tags: ['Executive Screening', 'Apollo Certified']
      }
    ],
    reminders: [
      { id: 'rem-51', title: 'Morning Omega-3 & Vitamin D3', category: 'Medication', time: '08:30', freq: 'Daily', completed: true }
    ],
    prescriptions: []
  },

  mayaLin: {
    id: 'HG-1102-2026',
    name: 'Maya Lin',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    dob: '02/11/2002',
    age: 24,
    gender: 'Female',
    bloodType: 'B+ POSITIVE',
    allergies: 'Environmental Pollen',
    ice: 'Rajesh Lin (Father) • +91 97110 88234',
    healthScore: 99.1,
    recordsCount: 42,
    vitals: { hr: 65, bp: '112/72', glucose: 88, hrv: 74 },
    highRiskAlerts: [
      '<strong>No Acute Clinical Risk Factors Logged</strong>'
    ],
    milestones: [
      '<strong>2020:</strong> HPV Vaccination Series Completed'
    ],
    timeline: [],
    reminders: [],
    prescriptions: []
  },

  robertThorne: {
    id: 'HG-7729-2026',
    name: 'Robert Thorne',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80',
    dob: '09/30/1955',
    age: 71,
    gender: 'Male',
    bloodType: 'AB+ POSITIVE',
    allergies: 'Contrast Dye',
    ice: 'Sunita Thorne (Wife) • +91 99543 21098',
    healthScore: 81.5,
    recordsCount: 148,
    vitals: { hr: 68, bp: '128/82', glucose: 104, hrv: 38 },
    highRiskAlerts: [
      '<strong class="text-danger">Coronary Artery Disease:</strong> Status Post LAD Stent (2024)'
    ],
    milestones: [],
    timeline: [],
    reminders: [],
    prescriptions: []
  }
};

// --- APP STATE ENGINE ---
const state = {
  currentSession: null,
  activePatientKey: 'sarahJenkins',
  selectedDoctorPatientKey: 'sarahJenkins',
  auditLogs: [
    { timestamp: '2026-08-24 20:24:11', event: '108 Emergency Handshake', actor: 'Indian National Ambulance Dispatch', target: 'Patient/HG-8904-2026', hash: '0x8f2a99c4b12...', status: 'PASSED' },
    { timestamp: '2026-08-24 19:45:02', event: 'AES-256 Vault Sync', actor: 'Patient Vault Client', target: 'Vault/LifetimeRecords', hash: '0x3c71ea901f4...', status: 'SUCCESS' },
    { timestamp: '2026-08-24 16:10:55', event: 'OCR Document Digitize', actor: 'AI Layout Parser v4', target: 'Attachment/Lab-Lipid.pdf', hash: '0x9d110ab452c...', status: 'VERIFIED' }
  ],
  scannedTempRecord: null
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  renderAuditLogs();
  initCharts();
});

// --- AUTHENTICATION FLOWS ---
function showAuthGateway() {
  state.currentSession = null;
  document.querySelectorAll('.portal-view').forEach(view => view.classList.remove('active-view'));
  document.getElementById('auth-gateway').classList.add('active-view');
  document.getElementById('session-controls').classList.add('hidden');
}

function loginAsPatient() {
  const selectedKey = document.getElementById('patient-login-select').value;
  state.activePatientKey = selectedKey;
  state.currentSession = 'patient';

  const patient = patientsData[selectedKey];

  document.getElementById('session-avatar').src = patient.avatar;
  document.getElementById('session-user-name').textContent = patient.name;
  document.getElementById('session-user-role').innerHTML = `<i data-lucide="user"></i> Patient Vault (${patient.id})`;
  document.getElementById('session-controls').classList.remove('hidden');

  renderPatientPortalUI(patient);

  document.querySelectorAll('.portal-view').forEach(view => view.classList.remove('active-view'));
  document.getElementById('patient-portal').classList.add('active-view');

  showToast(`Authenticated as Patient: ${patient.name}`, 'success');
  addAuditEntry('Patient Auth Success', patient.name, `Vault/${patient.id}`, 'GRANTED');
  lucide.createIcons();
}

function loginAsDoctor() {
  state.currentSession = 'doctor';

  document.getElementById('session-avatar').src = 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&auto=format&fit=crop&q=80';
  document.getElementById('session-user-name').textContent = 'Dr. Alexander Wright, MD';
  document.getElementById('session-user-role').innerHTML = `<i data-lucide="stethoscope"></i> Senior Cardiologist (NPI: 1982736450)`;
  document.getElementById('session-controls').classList.remove('hidden');

  renderDoctorRosterUI();
  selectDoctorPatient(state.selectedDoctorPatientKey);

  document.querySelectorAll('.portal-view').forEach(view => view.classList.remove('active-view'));
  document.getElementById('doctor-portal').classList.add('active-view');

  showToast('Authenticated as Dr. Alexander Wright, MD', 'purple');
  addAuditEntry('Provider Auth Success', 'Dr. A. Wright', 'Provider Workspace', 'GRANTED');
  lucide.createIcons();
}

function loginAsLedger() {
  state.currentSession = 'ledger';
  document.getElementById('session-controls').classList.add('hidden');
  document.querySelectorAll('.portal-view').forEach(view => view.classList.remove('active-view'));
  document.getElementById('ledger-portal').classList.add('active-view');
  showToast('Opened Security & Audit Ledger Portal', 'info');
  lucide.createIcons();
}

function logoutSession() {
  showToast('Logged out securely. Session destroyed.', 'info');
  showAuthGateway();
}

// --- RENDER PATIENT PORTAL UI ---
function renderPatientPortalUI(patient) {
  document.getElementById('patient-hero-name').textContent = `Welcome back, ${patient.name.split(' ')[0]}`;
  document.getElementById('patient-stat-age').textContent = `${patient.age} Yrs`;
  document.getElementById('patient-stat-records').textContent = `${patient.recordsCount} Records`;
  document.getElementById('patient-stat-score').textContent = `${patient.healthScore}%`;

  document.getElementById('p-metric-hr').textContent = patient.vitals.hr;
  document.getElementById('p-metric-bp').textContent = patient.vitals.bp;
  document.getElementById('p-metric-glucose').textContent = patient.vitals.glucose;

  document.getElementById('p-card-blood').textContent = patient.bloodType;
  document.getElementById('p-card-allergies').textContent = patient.allergies;
  document.getElementById('p-card-ice').textContent = patient.ice;

  renderTimeline(patient);
  renderReminders(patient);
  renderPrescriptions(patient);
}

// --- RENDER DOCTOR PATIENT ROSTER ---
function renderDoctorRosterUI() {
  const container = document.getElementById('doctor-patient-roster');
  const patientKeys = Object.keys(patientsData);

  document.getElementById('roster-count-text').textContent = `${patientKeys.length} Active Patients Assigned`;

  container.innerHTML = patientKeys.map(key => {
    const p = patientsData[key];
    const isSelected = key === state.selectedDoctorPatientKey;
    return `
      <div class="roster-card ${isSelected ? 'active' : ''}" onclick="selectDoctorPatient('${key}')">
        <div class="roster-top">
          <img src="${p.avatar}" alt="${p.name}" class="roster-avatar">
          <div>
            <span class="roster-name">${escapeHtml(p.name)}</span>
            <span class="roster-id">${p.id}</span>
          </div>
        </div>
        <div class="roster-details">
          <span>Age: ${p.age} • ${p.bloodType}</span>
          <span class="badge ${p.healthScore < 90 ? 'badge-danger' : 'badge-success'}">${p.healthScore < 90 ? 'High Risk' : 'Stable'}</span>
        </div>
      </div>
    `;
  }).join('');

  lucide.createIcons();
}

function selectDoctorPatient(key) {
  state.selectedDoctorPatientKey = key;
  const p = patientsData[key];

  renderDoctorRosterUI();

  document.getElementById('doc-active-patient-name').textContent = p.name;
  document.getElementById('doc-active-patient-subtitle').textContent = `DOB: ${p.dob} (Age ${p.age}) • Gender: ${p.gender} • Blood Group: ${p.bloodType}`;
  document.getElementById('doc-prescribe-target').textContent = p.name;
  document.getElementById('patient-search-input').value = p.id;

  document.getElementById('doc-active-patient-alerts').innerHTML = p.highRiskAlerts.map(a => `<li>${a}</li>`).join('');
  document.getElementById('doc-active-patient-milestones').innerHTML = p.milestones.map(m => `<li>${m}</li>`).join('');

  renderDoctorRecords(p);
  showToast(`Loaded clinical workspace for ${p.name}`, 'info');
}

// --- RENDER TIMELINE FEED ---
function renderTimeline(patient = patientsData[state.activePatientKey]) {
  const container = document.getElementById('timeline-container');
  const categoryFilter = document.getElementById('filter-category').value;
  const searchQuery = document.getElementById('search-timeline').value.toLowerCase();

  const filtered = patient.timeline.filter(item => {
    const matchesCat = categoryFilter === 'all' || item.category === categoryFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery) ||
                          item.desc.toLowerCase().includes(searchQuery) ||
                          item.doctor.toLowerCase().includes(searchQuery) ||
                          item.facility.toLowerCase().includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 30px; color: var(--text-muted);">
        <i data-lucide="file-search" style="width: 36px; height: 36px; margin-bottom: 8px;"></i>
        <p>No health records matched your filter criteria.</p>
      </div>`;
    lucide.createIcons();
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="timeline-item">
      <div class="timeline-dot">
        <i data-lucide="${getCategoryIcon(item.category)}"></i>
      </div>
      <div class="timeline-content">
        <div class="timeline-header">
          <span class="timeline-title">${escapeHtml(item.title)}</span>
          <span class="timeline-date">${item.date}</span>
        </div>
        <div class="timeline-meta">
          <span><i data-lucide="building-2"></i> ${escapeHtml(item.facility)}</span>
          <span><i data-lucide="user-check"></i> ${escapeHtml(item.doctor)}</span>
        </div>
        <p class="timeline-desc">${escapeHtml(item.desc)}</p>
        <div class="timeline-tags">
          <span class="badge badge-purple">${item.category}</span>
          ${item.tags.map(tag => `<span class="badge badge-outline">${escapeHtml(tag)}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

function getCategoryIcon(cat) {
  switch (cat) {
    case 'Immunization': return 'syringe';
    case 'Surgery': return 'scissors';
    case 'Lab Report': return 'flask-conical';
    case 'Prescription': return 'pill';
    case 'Pediatric': return 'baby';
    case 'Scanned': return 'scan-line';
    default: return 'file-text';
  }
}

function filterTimeline() {
  const patient = patientsData[state.activePatientKey];
  renderTimeline(patient);
}

// --- REMINDERS & PRESCRIPTIONS ---
function renderReminders(patient = patientsData[state.activePatientKey]) {
  const container = document.getElementById('reminders-list');
  container.innerHTML = patient.reminders.map(rem => `
    <div class="reminder-item ${rem.completed ? 'completed' : ''}">
      <div class="reminder-left">
        <div class="checkbox-custom" onclick="toggleReminder('${rem.id}')">
          ${rem.completed ? '<i data-lucide="check"></i>' : ''}
        </div>
        <div>
          <span class="reminder-title">${escapeHtml(rem.title)}</span>
          <span class="reminder-time">${rem.time} • ${rem.freq} (${rem.category})</span>
        </div>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

function toggleReminder(id) {
  const patient = patientsData[state.activePatientKey];
  const rem = patient.reminders.find(r => r.id === id);
  if (rem) {
    rem.completed = !rem.completed;
    renderReminders(patient);
  }
}

function renderPrescriptions(patient = patientsData[state.activePatientKey]) {
  const container = document.getElementById('prescriptions-list');
  document.getElementById('rx-count-badge').textContent = `${patient.prescriptions.length} Active`;

  if (patient.prescriptions.length === 0) {
    container.innerHTML = `<p style="font-size:0.8rem; color:var(--text-muted);">No active prescriptions assigned.</p>`;
    return;
  }

  container.innerHTML = patient.prescriptions.map(rx => `
    <div class="rx-card">
      <div class="rx-header">
        <span class="rx-name">${escapeHtml(rx.name)}</span>
        <span class="badge badge-pulse">Rx Active</span>
      </div>
      <div class="rx-dosage">${escapeHtml(rx.dosage)}</div>
      <div class="rx-footer">
        <span>Prescribed by: <strong>${escapeHtml(rx.doctor)}</strong></span>
        <span>Refills: <strong>${rx.refills} Left</strong></span>
      </div>
      <div style="margin-top: 8px; display: flex; justify-content: space-between; align-items: center;">
        <span style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--accent-forest); font-weight:700;">${rx.rxNo}</span>
        <button class="btn btn-sm btn-secondary" onclick="requestRefill('${rx.name}')">Refill</button>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

function requestRefill(rxName) {
  showToast(`Refill request for ${rxName} transmitted to network pharmacy!`, 'success');
}

// --- OCR SCANNER WORKFLOW ---
function openScannerModal() {
  document.getElementById('scanner-modal').classList.add('active');
  resetScannerState();
}
function closeScannerModal() {
  document.getElementById('scanner-modal').classList.remove('active');
}
function resetScannerState() {
  document.getElementById('scanner-idle-state').classList.remove('hidden');
  document.getElementById('scanner-active-state').classList.add('hidden');
  document.getElementById('ocr-results-box').classList.add('hidden');
  document.getElementById('btn-save-scanned').disabled = true;
  state.scannedTempRecord = null;
}
function triggerFileSelect() {
  document.getElementById('file-input').click();
}
function handleFileSelected(e) {
  const file = e.target.files[0];
  if (!file) return;

  document.getElementById('scanner-idle-state').classList.add('hidden');
  document.getElementById('scanner-active-state').classList.remove('hidden');

  const reader = new FileReader();
  reader.onload = function(event) {
    document.getElementById('scanned-image-preview').src = event.target.result;
    runMockOCRProcess(file.name);
  };
  reader.readAsDataURL(file);
}
function runMockOCRProcess(fileName) {
  setTimeout(() => {
    document.getElementById('scanner-active-state').classList.add('hidden');
    document.getElementById('ocr-results-box').classList.remove('hidden');
    document.getElementById('btn-save-scanned').disabled = false;

    state.scannedTempRecord = {
      id: `scanned-${Date.now()}`,
      year: 2026,
      date: 'August 24, 2026',
      category: 'Scanned',
      title: `OCR Digitized: ${fileName.replace(/\.[^/.]+$/, "")}`,
      facility: 'Metropolitan Diagnostic Center',
      doctor: 'Dr. Jonathan Vance, MD',
      desc: 'Extracted OCR Payload: Spine MRI Scan Report. Mild L4-L5 disc protrusion without spinal stenosis. Nerve roots intact.',
      tags: ['OCR Scanner', 'ICD-10-M51.2', 'Digitized Paperwork']
    };

    showToast('OCR Document Analysis Complete!', 'success');
  }, 2500);
}

function commitScannedRecord() {
  if (!state.scannedTempRecord) return;
  const patient = patientsData[state.activePatientKey];
  patient.timeline.unshift(state.scannedTempRecord);
  patient.recordsCount += 1;

  renderPatientPortalUI(patient);
  closeScannerModal();
  showToast('Paper record digitized & saved to lifetime timeline!', 'success');
  addAuditEntry('OCR Scan Commit', patient.name, `Record: ${state.scannedTempRecord.title}`, 'VERIFIED');
}

// --- CROSS-PROVIDER RETRIEVAL ---
function executeCrossProviderRetrieval() {
  const spinIcon = document.getElementById('retrieval-spin-icon');
  const progressBox = document.getElementById('retrieval-progress-box');
  const fill = document.getElementById('retrieval-progress-fill');
  const pctText = document.getElementById('retrieval-pct');
  const stepText = document.getElementById('retrieval-step-text');

  progressBox.classList.remove('hidden');
  spinIcon.classList.add('spin');

  let currentPct = 0;
  fill.style.width = '0%';

  const interval = setInterval(() => {
    currentPct += 25;
    fill.style.width = `${currentPct}%`;
    pctText.textContent = `${currentPct}%`;

    if (currentPct === 25) {
      stepText.textContent = "Verifying OAuth2 Zero-Knowledge Provider Tokens...";
      document.getElementById('node-1').className = 'node-item success';
    } else if (currentPct === 50) {
      stepText.textContent = "Querying AIIMS New Delhi & Apollo Hospital Gateways...";
      document.getElementById('node-2').className = 'node-item success';
      document.getElementById('node-3').className = 'node-item success';
    } else if (currentPct >= 100) {
      clearInterval(interval);
      spinIcon.classList.remove('spin');
      stepText.textContent = "Retrieval Complete: 100% Interoperable Records Merged!";
      document.getElementById('node-4').className = 'node-item success';
      document.getElementById('node-5').className = 'node-item success';

      const p = patientsData[state.selectedDoctorPatientKey];
      p.timeline.unshift({
        id: `ext-${Date.now()}`,
        year: 2024,
        date: 'Dec 02, 2024',
        category: 'Lab Report',
        title: 'Retrieved via ABDM: High-Resolution Cardiac Angiography',
        facility: 'AIIMS New Delhi Health Exchange',
        doctor: 'Dr. Michael Chang, MD',
        desc: 'Cross-provider automated retrieval payload: Clear coronary vessels without hemodynamically significant stenosis.',
        tags: ['ABDM Sync', 'AIIMS New Delhi', 'Imaging']
      });

      renderDoctorRecords(p);
      showToast(`Cross-provider records synchronized for ${p.name}!`, 'success');
      addAuditEntry('FHIR Query', 'Dr. A. Wright', `Target: ${p.id}`, 'COMPLIANT');
      lucide.createIcons();
    }
  }, 600);
}

function renderDoctorRecords(p) {
  const tbody = document.getElementById('doctor-records-tbody');
  tbody.innerHTML = p.timeline.map(rec => `
    <tr>
      <td style="font-family:var(--font-mono); font-size:0.78rem; color:var(--accent-forest); font-weight:700;">${rec.date}</td>
      <td><span class="badge badge-purple">${rec.category}</span></td>
      <td>${escapeHtml(rec.facility)}</td>
      <td><strong>${escapeHtml(rec.title)}</strong></td>
      <td><span class="badge badge-success">Verified Sync</span></td>
      <td><button class="btn btn-sm btn-secondary" onclick="viewRecordDetail('${rec.id}')">View Payload</button></td>
    </tr>
  `).join('');
}

function viewRecordDetail(id) {
  const p = patientsData[state.selectedDoctorPatientKey];
  const item = p.timeline.find(r => r.id === id);
  if (item) {
    alert(`[HEALTHGRID ENCRYPTED PAYLOAD]\n\nPatient: ${p.name}\nTitle: ${item.title}\nDate: ${item.date}\nFacility: ${item.facility}\nDoctor: ${item.doctor}\n\nClinical Summary:\n${item.desc}`);
  }
}

// --- E-PRESCRIPTION ASSIGNMENT ---
function handleAssignPrescription(e) {
  e.preventDefault();
  const name = document.getElementById('rx-name').value;
  const dosage = document.getElementById('rx-dosage').value;
  const refills = parseInt(document.getElementById('rx-refills').value, 10);
  const pharmacy = document.getElementById('rx-pharmacy').value;

  const targetPatient = patientsData[state.selectedDoctorPatientKey];

  const newRx = {
    id: `rx-${Date.now()}`,
    name,
    dosage,
    doctor: 'Dr. Alexander Wright, MD',
    refills,
    pharmacy,
    rxNo: `RX-${Math.floor(100000 + Math.random() * 900000)}`
  };

  targetPatient.prescriptions.unshift(newRx);
  document.getElementById('rx-assignment-form').reset();

  showToast(`E-Prescription for ${name} issued to ${targetPatient.name}!`, 'purple');
  addAuditEntry('E-Prescription Signed', 'Dr. A. Wright (RSA-4096)', `Patient: ${targetPatient.id} (${name})`, 'SIGNED');
}

// --- AUDIT LOGS & EMERGENCY ---
function renderAuditLogs() {
  const tbody = document.getElementById('audit-log-tbody');
  tbody.innerHTML = state.auditLogs.map(log => `
    <tr>
      <td>${log.timestamp}</td>
      <td><span class="badge badge-outline">${log.event}</span></td>
      <td>${escapeHtml(log.actor)}</td>
      <td>${escapeHtml(log.target)}</td>
      <td style="color:var(--accent-forest); font-weight:600;">${log.hash}</td>
      <td><span class="badge badge-success">${log.status}</span></td>
    </tr>
  `).join('');
}

function addAuditEntry(event, actor, target, status) {
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
  const hash = '0x' + Math.random().toString(16).substring(2, 14) + '...';
  state.auditLogs.unshift({ timestamp: now, event, actor, target, hash, status });
  renderAuditLogs();
}

function triggerEmergencyPortal() {
  const p = patientsData[state.activePatientKey] || patientsData.sarahJenkins;
  document.getElementById('em-modal-name').textContent = p.name;
  document.getElementById('em-modal-blood').textContent = p.bloodType;
  document.getElementById('em-modal-allergy').textContent = p.allergies;
  document.getElementById('em-modal-ice-display').textContent = p.ice;
  document.getElementById('emergency-modal').classList.add('active');
  addAuditEntry('108 EMERGENCY SOS TRIGGER', 'User Action', `108 Ambulance Dispatch Broadcast (${p.name})`, 'CRITICAL ALERT');
}

function closeEmergencyPortal() {
  document.getElementById('emergency-modal').classList.remove('active');
}

function triggerEmergencyCall() {
  const p = patientsData[state.activePatientKey] || patientsData.sarahJenkins;
  alert(`Connecting to Indian National Emergency Ambulance Dispatch (108 / 112)...\n\nPatient Telemetry Broadcasted:\n- Name: ${p.name}\n- Blood Group: ${p.bloodType}\n- Emergency Contact: ${p.ice}\n- Live GPS Coordinates: 28.6139° N, 77.2090° E`);
}

function exportHealthPassport() {
  const patient = patientsData[state.activePatientKey];
  showToast('Generating encrypted portable health FHIR JSON payload...', 'info');
  setTimeout(() => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(patient, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `HealthGrid_Passport_${patient.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Portable Health Passport Downloaded!', 'success');
  }, 1000);
}

function printClinicalSummary() {
  window.print();
}

// --- CHART.JS METRICS ---
function initCharts() {
  const chartConfigBase = {
    type: 'line',
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { x: { display: false }, y: { display: false } },
      elements: { point: { radius: 0 }, line: { tension: 0.4, borderWidth: 2 } }
    }
  };

  const ctxHeart = document.getElementById('heartRateChart').getContext('2d');
  new Chart(ctxHeart, {
    ...chartConfigBase,
    data: {
      labels: ['12am', '4am', '8am', '12pm', '4pm', '8pm'],
      datasets: [{ data: [68, 62, 74, 88, 72, 70], borderColor: '#ef4444', fill: false }]
    }
  });

  const ctxBP = document.getElementById('bpChart').getContext('2d');
  new Chart(ctxBP, {
    ...chartConfigBase,
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{ data: [116, 120, 118, 115, 122, 118, 117], borderColor: '#10b981', fill: false }]
    }
  });

  const ctxGlucose = document.getElementById('glucoseChart').getContext('2d');
  new Chart(ctxGlucose, {
    ...chartConfigBase,
    data: {
      labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
      datasets: [{ data: [95, 88, 92, 98, 90], borderColor: '#d97706', fill: false }]
    }
  });

  const ctxSleep = document.getElementById('sleepChart').getContext('2d');
  new Chart(ctxSleep, {
    ...chartConfigBase,
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{ data: [52, 58, 64, 60, 72, 65, 62], borderColor: '#8b5cf6', fill: false }]
    }
  });
}

// --- TOAST NOTIFICATIONS ---
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  let icon = 'info';
  if (type === 'success') icon = 'check-circle-2';
  if (type === 'purple') icon = 'stethoscope';
  if (type === 'error') icon = 'alert-circle';

  toast.innerHTML = `<i data-lucide="${icon}"></i> <span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
