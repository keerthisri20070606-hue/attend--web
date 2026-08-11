/**
 * ============================================================
 * SMART CURRICULUM ACTIVITY & ATTENDANCE WEB APP — script.js
 * ============================================================
 */

'use strict';

// 12 CURRICULUM SUBJECTS IN MANDATORY STUDY ORDER
const CURRICULUM_ROADMAP = [
  {
    id: 1,
    name: 'Engineering Mathematics',
    priority: 'High',
    recommended: 'Solve Linear Algebra & Calculus problems',
    topics: ['Linear Algebra', 'Calculus', 'Differential Equations', 'Probability & Statistics', 'Numerical Methods']
  },
  {
    id: 2,
    name: 'Discrete Mathematics',
    priority: 'High',
    recommended: 'Practice Set Theory & Graph Theory proof questions',
    topics: ['Set Theory & Logic', 'Combinatorics', 'Graph Theory', 'Group Theory', 'Mathematical Induction']
  },
  {
    id: 3,
    name: 'Digital Logic',
    priority: 'Medium',
    recommended: 'Design K-Maps & Combinational Circuits',
    topics: ['Boolean Algebra', 'K-Maps', 'Combinational Circuits', 'Sequential Circuits', 'Number Representations']
  },
  {
    id: 4,
    name: 'Computer Organization and Architecture',
    priority: 'High',
    recommended: 'Review Pipeline stages and Instruction set problems',
    topics: ['Machine Instructions', 'ALU & Data Path', 'Instruction Pipelining', 'Memory Hierarchy & Cache', 'I/O Interface']
  },
  {
    id: 5,
    name: 'Operating Systems',
    priority: 'High',
    recommended: 'Practice CPU Scheduling & Semaphore deadlock problems',
    topics: ['Process Management & Threads', 'CPU Scheduling', 'Deadlocks & Semaphores', 'Memory Management & Paging', 'File Systems']
  },
  {
    id: 6,
    name: 'Data Structures and Algorithms',
    priority: 'High Priority',
    recommended: 'Solve 5 LeetCode/GFG coding problems on Trees & Dynamic Programming',
    topics: ['Arrays, Linked Lists, Stacks & Queues', 'Trees & BST', 'Graphs (BFS/DFS)', 'Sorting & Searching', 'Dynamic Programming & Greedy']
  },
  {
    id: 7,
    name: 'DBMS',
    priority: 'High',
    recommended: 'Practice SQL Join queries and B-Tree indexing',
    topics: ['ER Model & Relational Algebra', 'SQL Queries', 'Normalization (1NF-BCNF)', 'Transactions & Concurrency', 'Indexing & B-Trees']
  },
  {
    id: 8,
    name: 'Computer Networks',
    priority: 'Medium',
    recommended: 'Solve TCP congestion window & Subnetting numericals',
    topics: ['ISO/OSI & TCP/IP Model', 'Data Link Layer & MAC', 'Network Layer & IP Subnetting', 'Routing Algorithms', 'Transport Layer (TCP/UDP)']
  },
  {
    id: 9,
    name: 'Theory of Computation',
    priority: 'Medium',
    recommended: 'Draw DFA/NFA transition tables for regular languages',
    topics: ['Regular Languages & Finite Automata', 'Context-Free Languages & Pushdown Automata', 'Turing Machines', 'Undecidability & Halting Problem']
  },
  {
    id: 10,
    name: 'Compiler Design',
    priority: 'Medium',
    recommended: 'Practice Lexical Analysis & Parsing algorithms (LL/LR)',
    topics: ['Lexical Analysis', 'Parsing Algorithms (LL/LR)', 'Syntax-Directed Translation', 'Intermediate Code Generation', 'Code Optimization']
  },
  {
    id: 11,
    name: 'Computer Architecture',
    priority: 'Medium',
    recommended: 'Analyze Multiprocessor cache coherency protocols',
    topics: ['RISC vs CISC Architecture', 'Memory Interleaving', 'Cache Coherence Protocols', 'Parallel Processing & Vector CPUs']
  },
  {
    id: 12,
    name: 'General Aptitude',
    priority: 'High Priority',
    recommended: 'Solve 10 Quantitative Aptitude & Data Interpretation questions',
    topics: ['Numerical Ability & Ratios', 'Verbal Reasoning & Grammar', 'Data Interpretation', 'Spatial & Logical Aptitude']
  }
];

// TIMETABLE STRUCTURE WITH FREE PERIOD DETECTION SUPPORT
const TIMETABLE_DATA = {
  times: [
    '9:00 – 10:00',
    '10:00 – 11:00',
    '11:00 – 12:00',
    '12:00 – 1:00',
    '2:00 – 3:00',
    '3:00 – 4:00'
  ],
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  slots: [
    // 9-10
    ['Data Structures and Algorithms|Prof. Priya|R-201', 'DBMS|Dr. Kumar|R-301', 'Operating Systems|Prof. Anand|R-101', 'Computer Networks|Dr. Meera|R-202', 'Engineering Mathematics|Dr. Rajesh|R-105'],
    // 10-11
    ['FREE PERIOD|Free Slot|Study Hall', 'Computer Networks|Dr. Meera|R-202', 'FREE PERIOD|Free Slot|Library', 'Engineering Mathematics|Dr. Rajesh|R-105', 'DBMS|Dr. Kumar|R-301'],
    // 11-12
    ['DBMS|Dr. Kumar|R-301', 'Operating Systems|Prof. Anand|R-101', 'Data Structures and Algorithms|Prof. Priya|Lab-1', 'FREE PERIOD|Free Slot|Study Hall', 'Computer Networks|Dr. Meera|R-202'],
    // 12-1
    ['Computer Networks|Dr. Meera|R-202', 'FREE PERIOD|Free Slot|Study Hall', 'DBMS|Dr. Kumar|R-301', 'Operating Systems|Prof. Anand|R-101', 'Discrete Mathematics|Prof. Suresh|R-201'],
    // 2-3
    ['Operating Systems|Prof. Anand|R-101', 'Data Structures and Algorithms|Prof. Priya|Lab-1', 'Digital Logic|Dr. Rajesh|R-101', 'Discrete Mathematics|Prof. Suresh|R-201', 'FREE PERIOD|Free Slot|Discussion Room'],
    // 3-4
    ['Engineering Mathematics|Dr. Rajesh|R-105', 'Digital Logic|Dr. Rajesh|R-101', 'Computer Architecture|Prof. Anand|R-201', 'Data Structures and Algorithms|Prof. Priya|Lab-1', 'Compiler Design|Prof. Suresh|Lab-2']
  ]
};

// STORAGE & STATE
const Storage = {
  get(key, fallback = null) {
    try {
      const item = localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.error(e); }
  },
  clear() { localStorage.clear(); }
};

const State = {
  currentUser: null,
  userRole: 'student', // 'student' or 'teacher'
  students: [],
  attendance: [],
  curriculumProgress: {},
  plannerTasks: [],
  activeQRSession: null,
  qrTimerInterval: null,
  scannedStudentsInSession: []
};

// INITIAL SAMPLE DATA SEEDING
function initSampleData() {
  if (!Storage.get('students')) {
    const students = [
      { id: 'S1001', rollNo: 'CS2001', name: 'Arun Kumar', dept: 'CSE', year: 2, section: 'A', email: 'arunkumar@college.edu', attendancePct: 87, totalClasses: 100, presentClasses: 87 },
      { id: 'S1002', rollNo: 'CS2002', name: 'Priya Sharma', dept: 'CSE', year: 2, section: 'A', email: 'priya@college.edu', attendancePct: 94, totalClasses: 100, presentClasses: 94 },
      { id: 'S1003', rollNo: 'CS2003', name: 'Ravi Patel', dept: 'CSE', year: 2, section: 'A', email: 'ravi@college.edu', attendancePct: 68, totalClasses: 100, presentClasses: 68 },
      { id: 'S1004', rollNo: 'CS2004', name: 'Deepika Singh', dept: 'IT', year: 2, section: 'A', email: 'deepika@college.edu', attendancePct: 91, totalClasses: 100, presentClasses: 91 },
      { id: 'S1005', rollNo: 'CS2005', name: 'Karthik Raj', dept: 'ECE', year: 2, section: 'B', email: 'karthik@college.edu', attendancePct: 73, totalClasses: 100, presentClasses: 73 }
    ];
    Storage.set('students', students);
  }

  if (!Storage.get('curriculumProgress')) {
    const prog = {};
    CURRICULUM_ROADMAP.forEach(sub => {
      prog[sub.name] = [true, true, false, false, false];
    });
    Storage.set('curriculumProgress', prog);
  }

  if (!Storage.get('attendance')) {
    const today = new Date().toISOString().slice(0, 10);
    const history = [
      { id: 'ATT-901', date: today, subject: 'Data Structures and Algorithms', dept: 'CSE', year: 2, section: 'A', period: 1, present: 18, absent: 2 },
      { id: 'ATT-902', date: today, subject: 'DBMS', dept: 'CSE', year: 2, section: 'A', period: 3, present: 19, absent: 1 }
    ];
    Storage.set('attendance', history);
  }

  State.students = Storage.get('students');
  State.curriculumProgress = Storage.get('curriculumProgress');
  State.attendance = Storage.get('attendance');
}

// LOGIN & AUTH MANAGEMENT
function switchLoginRole(role) {
  State.userRole = role;
  document.getElementById('tabStudentRole').classList.toggle('active', role === 'student');
  document.getElementById('tabTeacherRole').classList.toggle('active', role === 'teacher');
  document.getElementById('loginIdLabel').innerHTML = role === 'student'
    ? '<i class="fas fa-id-card"></i> Student ID / Roll No.'
    : '<i class="fas fa-user-tie"></i> Faculty / Teacher ID';
  document.getElementById('loginId').placeholder = role === 'student' ? 'e.g. CS2001' : 'e.g. FAC101';
}

function fillDemoCredentials(id, pass, role) {
  switchLoginRole(role);
  document.getElementById('loginId').value = id;
  document.getElementById('loginPass').value = pass;
}

function handleLogin(e) {
  e.preventDefault();
  const id = document.getElementById('loginId').value.trim();
  if (!id) { showToast('Please enter your ID', 'error'); return; }

  showLoading(true);
  setTimeout(() => {
    showLoading(false);
    if (State.userRole === 'student') {
      const student = State.students.find(s => s.rollNo.toLowerCase() === id.toLowerCase()) || State.students[0];
      State.currentUser = { ...student, role: 'student' };
    } else {
      State.currentUser = { id: 'FAC101', name: 'Dr. Rajesh', dept: 'Computer Science', role: 'teacher' };
    }

    document.getElementById('loginOverlay').style.display = 'none';
    document.getElementById('appContainer').style.display = 'flex';
    setupUserSessionUI();
    showToast(`Welcome back, ${State.currentUser.name}!`, 'success');
  }, 500);
}

function handleLogout() {
  State.currentUser = null;
  document.getElementById('appContainer').style.display = 'none';
  document.getElementById('loginOverlay').style.display = 'flex';
  showToast('Logged out successfully', 'info');
}

function setupUserSessionUI() {
  const isStudent = State.currentUser.role === 'student';
  document.getElementById('studentNav').style.display = isStudent ? 'block' : 'none';
  document.getElementById('teacherNav').style.display = isStudent ? 'none' : 'block';

  document.getElementById('sidebarUserName').textContent = State.currentUser.name;
  document.getElementById('sidebarUserRole').textContent = isStudent ? `Student • Roll No: ${State.currentUser.rollNo}` : 'Faculty / Professor';
  document.getElementById('sidebarAvatar').textContent = State.currentUser.name.charAt(0);
  document.getElementById('topNavAvatar').textContent = State.currentUser.name.charAt(0);
  document.getElementById('topNavName').textContent = State.currentUser.name;

  if (isStudent) {
    navigateTo('student-dashboard');
  } else {
    navigateTo('teacher-dashboard');
  }
}

// NAVIGATION
function bindNavigation() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.dataset.page;
      navigateTo(page);
      if (window.innerWidth <= 1024) closeSidebar();
    });
  });

  document.getElementById('menuBtn').addEventListener('click', toggleSidebar);
  document.getElementById('sidebarClose').addEventListener('click', closeSidebar);
  document.getElementById('sidebarOverlay').addEventListener('click', closeSidebar);
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('open');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
}

function navigateTo(page) {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const activeLink = document.querySelector(`.nav-link[data-page="${page}"]`);
  if (activeLink) activeLink.classList.add('active');

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const targetPage = document.getElementById('page-' + page);
  if (targetPage) targetPage.classList.add('active');

  const titles = {
    'student-dashboard': 'Student Dashboard',
    'teacher-dashboard': 'Teacher Dashboard',
    'qr-attendance': 'QR Attendance Session',
    'attendance': 'Attendance Records & Management',
    'timetable': 'Weekly Timetable',
    'daily-planner': 'Smart Personalized Daily Planner',
    'curriculum': 'Curriculum Roadmap (12 Subjects)',
    'activities': 'Academic Activities',
    'analytics': 'Analytics & Performance',
    'students': 'Student Directory',
    'profile': 'User Profile & Settings'
  };
  document.getElementById('pageTitle').textContent = titles[page] || page;

  // RENDER PAGE CONTENT ON NAVIGATION
  if (page === 'student-dashboard') renderStudentDashboard();
  if (page === 'teacher-dashboard') renderTeacherDashboard();
  if (page === 'timetable') renderTimetable();
  if (page === 'daily-planner') renderDailyPlanner();
  if (page === 'curriculum') renderCurriculumRoadmap();
  if (page === 'attendance') renderAttendanceHistory();
  if (page === 'analytics') renderAnalytics();
  if (page === 'students') renderStudents();
  if (page === 'profile') renderProfilePage();
}

// STUDENT DASHBOARD RENDERER
function renderStudentDashboard() {
  const student = State.currentUser.role === 'student' ? State.currentUser : State.students[0];

  document.getElementById('welcomeStudentName').textContent = `Welcome Back, ${student.name}! 👋`;
  document.getElementById('welcomeRollNo').textContent = student.rollNo;
  document.getElementById('sDashOverallAtt').textContent = student.attendancePct + '%';

  const attBadge = document.getElementById('attStatusBadge');
  if (student.attendancePct >= 75) {
    attBadge.className = 'stat-change up';
    attBadge.innerHTML = '<i class="fas fa-check-circle"></i> Above 75% Target';
  } else {
    attBadge.className = 'stat-change warn';
    attBadge.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Below 75% Target Alert';
  }

  renderStudentSchedule();
  renderFreePeriodRecommendations();
  renderStudentDashSubjectProgress();
  renderStudentPlannerWidget();
}

function renderStudentSchedule() {
  const container = document.getElementById('studentTodaySchedule');
  const todayIdx = new Date().getDay();
  const dayName = TIMETABLE_DATA.days[todayIdx - 1] || 'Monday';
  document.getElementById('studentCurrentDayBadge').textContent = dayName;

  const daySlotsIdx = (todayIdx - 1) >= 0 && (todayIdx - 1) < 5 ? (todayIdx - 1) : 0;
  let freeCount = 0;

  let html = '';
  TIMETABLE_DATA.times.forEach((timeStr, ti) => {
    const slotStr = TIMETABLE_DATA.slots[ti][daySlotsIdx];
    const [subject, faculty, room] = slotStr.split('|');
    const isFree = subject.includes('FREE PERIOD');

    if (isFree) freeCount++;

    html += `
      <div class="timeline-item ${isFree ? 'free-period' : (ti === 0 ? 'active-class' : '')}">
        <div class="timeline-time">${timeStr}</div>
        <div class="timeline-content">
          <div class="timeline-title">${isFree ? '🟢 FREE PERIOD AVAILABLE' : subject}</div>
          <div class="timeline-sub">${isFree ? 'Recommended for self-study & practice' : `${faculty} • Room: ${room}`}</div>
        </div>
        ${isFree ? '<span class="badge-pill badge-success">Free Slot</span>' : (ti === 0 ? '<span class="badge-pill badge-info">Current Class</span>' : '<span class="badge-pill badge-purple">Upcoming</span>')}
      </div>
    `;
  });

  container.innerHTML = html;
  document.getElementById('sDashFreePeriods').textContent = freeCount;
}

function renderFreePeriodRecommendations() {
  const container = document.getElementById('sDashRecommendations');
  const recommendations = [
    { title: "Revise Data Structures - Binary Search Trees", type: "Core Study" },
    { title: "Solve 5 Aptitude Questions on Ratios & Proportions", type: "General Aptitude" },
    { title: "Practice SQL Normalization & Join Queries", type: "DBMS Practice" },
    { title: "Read Operating Systems Process Scheduling Notes", type: "Revision" }
  ];

  container.innerHTML = recommendations.map(r => `
    <div class="recommend-item">
      <div>
        <strong>${r.title}</strong>
        <div style="font-size:11px; color:var(--text-muted)">Category: ${r.type}</div>
      </div>
      <button class="btn btn-sm btn-outline" onclick="addRecommendedToPlanner('${r.title}')">
        <i class="fas fa-plus"></i> Add to Plan
      </button>
    </div>
  `).join('');
}

function renderStudentDashSubjectProgress() {
  const container = document.getElementById('studentDashSubjectProgress');
  const subjects = CURRICULUM_ROADMAP.slice(0, 5);

  container.innerHTML = subjects.map(sub => {
    const topics = State.curriculumProgress[sub.name] || [false, false, false, false, false];
    const doneCount = topics.filter(Boolean).length;
    const pct = Math.round((doneCount / topics.length) * 100);

    return `
      <div class="mb-3">
        <div class="d-flex justify-content-between" style="display:flex; justify-content:space-between; font-size:13px; font-weight:600; margin-bottom:4px;">
          <span>${sub.name}</span>
          <span style="color:var(--primary)">${pct}% (${doneCount}/${topics.length} topics)</span>
        </div>
        <div style="height:6px; background:var(--surface2); border-radius:99px; overflow:hidden;">
          <div style="width:${pct}%; height:100%; background:linear-gradient(90deg, var(--primary), var(--secondary)); border-radius:99px;"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderStudentPlannerWidget() {
  const container = document.getElementById('studentDashPlannerWidget');
  const tasks = Storage.get('plannerTasks') || getDefaultPlannerTasks();

  container.innerHTML = tasks.slice(0, 4).map((t, idx) => `
    <div class="d-flex align-items-center gap-2 mb-2" style="display:flex; align-items:center; gap:10px; padding:8px 12px; background:var(--surface2); border-radius:8px;">
      <input type="checkbox" ${t.done ? 'checked' : ''} onchange="togglePlannerTask(${idx})" style="width:16px; height:16px; cursor:pointer;" />
      <span style="font-size:13px; font-weight:600; ${t.done ? 'text-decoration:line-through; color:var(--text-muted);' : ''}">${t.time} — ${t.task}</span>
    </div>
  `).join('');
}

// TEACHER DASHBOARD
function renderTeacherDashboard() {
  const container = document.getElementById('teacherDashStats');
  const totalStudents = State.students.length;
  const avgAtt = Math.round(State.students.reduce((acc, s) => acc + s.attendancePct, 0) / (totalStudents || 1));

  container.innerHTML = `
    <div class="stat-card" style="--accent-color: #4f46e5;">
      <div class="stat-icon" style="background: rgba(79,70,229,.12); color: #4f46e5;"><i class="fas fa-user-graduate"></i></div>
      <div class="stat-info">
        <div class="stat-value">${totalStudents}</div>
        <div class="stat-label">Total Enrolled Students</div>
      </div>
    </div>
    <div class="stat-card" style="--accent-color: #10b981;">
      <div class="stat-icon" style="background: rgba(16,185,129,.12); color: #10b981;"><i class="fas fa-chart-line"></i></div>
      <div class="stat-info">
        <div class="stat-value">${avgAtt}%</div>
        <div class="stat-label">Average Class Attendance</div>
      </div>
    </div>
    <div class="stat-card" style="--accent-color: #f59e0b;">
      <div class="stat-icon" style="background: rgba(245,158,11,.12); color: #f59e0b;"><i class="fas fa-exclamation-triangle"></i></div>
      <div class="stat-info">
        <div class="stat-value">${State.students.filter(s => s.attendancePct < 75).length}</div>
        <div class="stat-label">Low Attendance Alert (&lt;75%)</div>
      </div>
    </div>
  `;
}

// QR ATTENDANCE SYSTEM
function generateQRSession(e) {
  e.preventDefault();
  const dept = document.getElementById('qrDept').value;
  const subject = document.getElementById('qrSubject').value;
  const durationMin = parseInt(document.getElementById('qrDuration').value);

  const sessionId = 'SESS-' + Math.floor(1000 + Math.random() * 9000);
  State.activeQRSession = {
    id: sessionId,
    dept,
    subject,
    expiresAt: Date.now() + durationMin * 60 * 1000,
    active: true
  };
  State.scannedStudentsInSession = [];

  document.getElementById('qrStatusBadge').className = 'badge-pill badge-success';
  document.getElementById('qrStatusBadge').textContent = 'Live Session Active';

  // Render QR Code inside box using QRCode JS library or Canvas fallback
  const qrBox = document.getElementById('qrCodeContainer');
  qrBox.innerHTML = '';
  if (window.QRCode) {
    new QRCode(qrBox, {
      text: JSON.stringify({ sessionId, subject, dept }),
      width: 160,
      height: 160
    });
  } else {
    qrBox.innerHTML = `<div style="padding:20px; font-weight:700; color:var(--primary); border:2px solid var(--primary); border-radius:12px;">QR SESSION ID: ${sessionId}</div>`;
  }

  document.getElementById('qrSessionIdDisplay').textContent = sessionId;
  document.getElementById('qrTimerBox').style.display = 'block';
  document.getElementById('liveScanCount').style.display = 'block';
  document.getElementById('scannedCountVal').textContent = '0';

  startQRCountdown(durationMin * 60);
  showToast(`Attendance QR session generated! ID: ${sessionId}`, 'success');
}

function startQRCountdown(secondsRemaining) {
  if (State.qrTimerInterval) clearInterval(State.qrTimerInterval);

  let seconds = secondsRemaining;
  const display = document.getElementById('qrCountdownDisplay');

  State.qrTimerInterval = setInterval(() => {
    seconds--;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    display.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    if (seconds <= 0) {
      clearInterval(State.qrTimerInterval);
      State.activeQRSession.active = false;
      document.getElementById('qrStatusBadge').className = 'badge-pill badge-danger';
      document.getElementById('qrStatusBadge').textContent = 'Expired';
      showToast('QR Attendance session expired', 'warning');
    }
  }, 1000);
}

function openStudentQRScanModal() {
  document.getElementById('qrScannerModal').classList.add('open');
}

function simulateStudentScan() {
  if (!State.activeQRSession || !State.activeQRSession.active) {
    showToast('No active QR session found!', 'error');
    return;
  }
  const student = State.students[State.scannedStudentsInSession.length % State.students.length];
  if (State.scannedStudentsInSession.includes(student.id)) {
    showToast(`Duplicate scan prevented for ${student.name}`, 'warning');
    return;
  }

  State.scannedStudentsInSession.push(student.id);
  document.getElementById('scannedCountVal').textContent = State.scannedStudentsInSession.length;
  showToast(`Attendance marked for ${student.name}!`, 'success');
}

function submitStudentQRAttendance() {
  const code = document.getElementById('studentQRInput').value.trim();
  if (!code) { showToast('Please enter or scan Session ID', 'error'); return; }

  showLoading(true);
  setTimeout(() => {
    showLoading(false);
    closeModal('qrScannerModal');
    showToast('Attendance Marked Successfully! ✅', 'success');
  }, 600);
}

// CURRICULUM ROADMAP (12 SUBJECTS)
function renderCurriculumRoadmap() {
  const container = document.getElementById('curriculumGrid');

  container.innerHTML = CURRICULUM_ROADMAP.map(sub => {
    const topics = State.curriculumProgress[sub.name] || [false, false, false, false, false];
    const completedCount = topics.filter(Boolean).length;
    const pct = Math.round((completedCount / topics.length) * 100);

    return `
      <div class="subject-roadmap-card">
        <div class="subject-order-badge">Subject #${sub.id} • ${sub.priority}</div>
        <h3 class="subject-title">${sub.name}</h3>

        <div class="d-flex justify-content-between my-2" style="display:flex; justify-content:space-between; font-size:12px; font-weight:700;">
          <span>Progress</span>
          <span style="color:var(--primary)">${pct}%</span>
        </div>
        <div style="height:8px; background:var(--surface2); border-radius:99px; overflow:hidden; margin-bottom:12px;">
          <div style="width:${pct}%; height:100%; background:linear-gradient(90deg, var(--primary), var(--secondary));"></div>
        </div>

        <div style="font-size:12px; color:var(--text-secondary); margin-bottom:10px;">
          <i class="fas fa-lightbulb" style="color:var(--warning)"></i> Recommended: ${sub.recommended}
        </div>

        <div class="topic-list">
          ${sub.topics.map((t, ti) => `
            <div class="topic-item ${topics[ti] ? 'completed' : ''}" onclick="toggleTopicCompletion('${sub.name}', ${ti})" style="cursor:pointer;">
              <span>${ti+1}. ${t}</span>
              <i class="fas ${topics[ti] ? 'fa-check-circle text-success' : 'fa-circle text-muted'}"></i>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function toggleTopicCompletion(subjectName, topicIdx) {
  if (!State.curriculumProgress[subjectName]) {
    State.curriculumProgress[subjectName] = [false, false, false, false, false];
  }
  State.curriculumProgress[subjectName][topicIdx] = !State.curriculumProgress[subjectName][topicIdx];
  Storage.set('curriculumProgress', State.curriculumProgress);
  renderCurriculumRoadmap();
  showToast('Topic progress updated!', 'success');
}

// TIMETABLE
function renderTimetable() {
  const table = document.getElementById('timetableTable');
  const todayIdx = new Date().getDay();
  const todayDayIdx = (todayIdx - 1) >= 0 && (todayIdx - 1) < 5 ? (todayIdx - 1) : 0;

  let html = '<thead><tr><th>Time Slot</th>';
  TIMETABLE_DATA.days.forEach((day, di) => {
    html += `<th class="${di === todayDayIdx ? 'today-col' : ''}">${day}</th>`;
  });
  html += '</tr></thead><tbody>';

  TIMETABLE_DATA.times.forEach((timeStr, ti) => {
    html += `<tr><td style="font-weight:700;">${timeStr}</td>`;
    TIMETABLE_DATA.days.forEach((_, di) => {
      const slotStr = TIMETABLE_DATA.slots[ti][di];
      const [subject, faculty, room] = slotStr.split('|');
      const isFree = subject.includes('FREE PERIOD');
      const isTodayCell = di === todayDayIdx;

      html += `
        <td class="${isTodayCell ? 'today-cell' : ''} ${isFree ? 'free-slot' : ''}">
          <div style="font-weight:700;">${subject}</div>
          <div style="font-size:11px; opacity:.8;">${faculty}</div>
          <div style="font-size:10px; opacity:.7;">${room}</div>
        </td>
      `;
    });
    html += '</tr>';
  });

  html += 'tbody>';
  table.innerHTML = html;
}

// DAILY PLANNER
function getDefaultPlannerTasks() {
  return [
    { time: '09:00 - 10:00', task: "Attend Data Structures & Algorithms Class", done: true },
    { time: '10:00 - 11:00', task: "Free Period: Practice 5 Binary Search Tree problems", done: false },
    { time: '11:00 - 12:00', task: "Attend DBMS Lecture on Normalization", done: false },
    { time: '02:00 - 03:00', task: "Free Period: Revise Digital Logic K-Maps", done: false },
    { time: '05:00 - 06:00', task: "Personal Study: General Aptitude Ratios Practice", done: false }
  ];
}

function renderDailyPlanner() {
  const container = document.getElementById('dailyPlannerContainer');
  const tasks = Storage.get('plannerTasks') || getDefaultPlannerTasks();

  container.innerHTML = tasks.map((t, idx) => `
    <div class="planner-card">
      <input type="checkbox" ${t.done ? 'checked' : ''} onchange="togglePlannerTask(${idx})" style="width:20px; height:20px; cursor:pointer;" />
      <div class="planner-time">${t.time}</div>
      <div class="planner-content">
        <div class="planner-title" style="${t.done ? 'text-decoration:line-through; color:var(--text-muted);' : ''}">${t.task}</div>
      </div>
    </div>
  `).join('');
}

function togglePlannerTask(idx) {
  let tasks = Storage.get('plannerTasks') || getDefaultPlannerTasks();
  tasks[idx].done = !tasks[idx].done;
  Storage.set('plannerTasks', tasks);
  renderDailyPlanner();
}

function addRecommendedToPlanner(title) {
  let tasks = Storage.get('plannerTasks') || getDefaultPlannerTasks();
  tasks.push({ time: '04:00 - 05:00', task: title, done: false });
  Storage.set('plannerTasks', tasks);
  showToast('Added to Daily Planner!', 'success');
}

function generateSmartDailyPlanner() {
  Storage.set('plannerTasks', getDefaultPlannerTasks());
  renderDailyPlanner();
  showToast('Smart Daily Planner regenerated!', 'info');
}

// ATTENDANCE & ANALYTICS
function renderAttendanceHistory() {
  const tbody = document.getElementById('attHistoryBody');
  const history = State.attendance;

  tbody.innerHTML = history.map(a => `
    <tr>
      <td>${a.date}</td>
      <td><strong>${a.subject}</strong></td>
      <td>${a.dept}</td>
      <td>Year ${a.year} - Sec ${a.section}</td>
      <td>P${a.period}</td>
      <td><span class="badge-pill badge-success">${a.present} Present</span></td>
      <td><span class="badge-pill badge-danger">${a.absent} Absent</span></td>
      <td>
        <button class="btn btn-sm btn-outline" onclick="showToast('Downloading report...', 'info')">
          <i class="fas fa-file-pdf"></i> Report
        </button>
      </td>
    </tr>
  `).join('');
}

function renderAnalytics() {
  const container = document.getElementById('analyticsStats');
  container.innerHTML = `
    <div class="stat-card" style="--accent-color:#4f46e5;">
      <div class="stat-icon" style="background:rgba(79,70,229,.12); color:#4f46e5;"><i class="fas fa-percent"></i></div>
      <div class="stat-info">
        <div class="stat-value">87%</div>
        <div class="stat-label">Overall Class Attendance</div>
      </div>
    </div>
    <div class="stat-card" style="--accent-color:#10b981;">
      <div class="stat-icon" style="background:rgba(16,185,129,.12); color:#10b981;"><i class="fas fa-book"></i></div>
      <div class="stat-info">
        <div class="stat-value">68%</div>
        <div class="stat-label">Curriculum Completed</div>
      </div>
    </div>
  `;

  // Risk analysis rendering
  const riskDiv = document.getElementById('riskAnalysis');
  riskDiv.innerHTML = `
    <div class="free-period-banner" style="background:rgba(239,68,68,.1); border-color:rgba(239,68,68,.3); color:#991b1b;">
      <i class="fas fa-exclamation-triangle" style="font-size:24px;"></i>
      <div>
        <strong>Low Attendance Warning Alert (&lt;75%)</strong>
        <p>1 student (Ravi Patel - 68%) is currently below the required 75% attendance threshold.</p>
      </div>
    </div>
  `;
}

function renderStudents() {
  const tbody = document.getElementById('studentsTableBody');
  tbody.innerHTML = State.students.map((s, i) => `
    <tr>
      <td>${i+1}</td>
      <td><strong>${s.rollNo}</strong></td>
      <td>${s.name}</td>
      <td>${s.dept}</td>
      <td>Year ${s.year}</td>
      <td>Section ${s.section}</td>
      <td><strong>${s.attendancePct}%</strong></td>
      <td>
        <span class="badge-pill ${s.attendancePct >= 75 ? 'badge-success' : 'badge-danger'}">
          ${s.attendancePct >= 75 ? 'Good' : 'Low Attendance'}
        </span>
      </td>
      <td>
        <button class="btn btn-sm btn-outline"><i class="fas fa-eye"></i></button>
      </td>
    </tr>
  `).join('');
}

function renderProfilePage() {
  const user = State.currentUser || { name: 'Arun Kumar', rollNo: 'CS2001', role: 'student' };
  document.getElementById('profileDisplayName').textContent = user.name;
  document.getElementById('profileDisplayRole').textContent = `${user.role.toUpperCase()} • ID: ${user.rollNo || user.id}`;
  document.getElementById('profileBigAvatar').textContent = user.name.charAt(0);
}

// UTILITIES
function showToast(msg, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas fa-info-circle"></i> <span>${msg}</span>`;
  document.getElementById('toastContainer').appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

function showLoading(show) {
  document.getElementById('loadingOverlay').classList.toggle('show', show);
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function toggleDarkMode() {
  document.body.classList.toggle('dark-theme');
  showToast('Theme updated!', 'info');
}

function resetAppData() {
  Storage.clear();
  location.reload();
}

function exportStudentsCSV() {
  showToast('Exporting attendance records to CSV...', 'success');
}

// BOOT APP
document.addEventListener('DOMContentLoaded', () => {
  initSampleData();
  bindNavigation();

  // Close modal binding
  document.querySelectorAll('.modal-close, [data-modal]').forEach(b => {
    b.addEventListener('click', () => {
      const modalId = b.dataset.modal || b.closest('.modal-overlay').id;
      closeModal(modalId);
    });
  });
});
