function goToApp(){
  var user = localStorage.getItem('ss_user');
  var site = document.getElementById('site');
  site.classList.remove('active', 'show');
  if(user) {
    showApp(user);
  } else {
    document.getElementById('login-screen').classList.add('active');
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    document.getElementById('loginError').textContent = '';
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
    document.getElementById('signupError').textContent = '';
    setLoginTab('signin');
    document.getElementById('loginEmail').focus();
  }
}

function setLoginTab(mode){
  document.querySelectorAll('.login-tab').forEach(function(t){
    t.classList.toggle('active', t.dataset.mode === mode);
  });
  document.getElementById('signin-form').style.display = mode === 'signin' ? '' : 'none';
  document.getElementById('signup-form').style.display = mode === 'signup' ? '' : 'none';
}

document.querySelectorAll('.login-tab').forEach(function(tab){
  tab.addEventListener('click', function(){
    setLoginTab(this.dataset.mode);
    var err = document.getElementById('loginError');
    err.textContent = '';
    document.getElementById('signupError').textContent = '';
    if(this.dataset.mode === 'signin') document.getElementById('loginEmail').focus();
    else document.getElementById('signupName').focus();
  });
});

function handleSignup(){
  var name = document.getElementById('signupName').value.replace(/^\s+|\s+$/g, '');
  var email = document.getElementById('signupEmail').value.replace(/^\s+|\s+$/g, '');
  var password = document.getElementById('signupPassword').value;
  var err = document.getElementById('signupError');
  if(!name){ err.textContent = 'Please enter your name.'; return; }
  if(name.length < 2){ err.textContent = 'Name must be at least 2 characters.'; return; }
  if(!email || email.indexOf('@') === -1){ err.textContent = 'Please enter a valid email.'; return; }
  if(!password || password.length < 4){ err.textContent = 'Password must be at least 4 characters.'; return; }
  err.textContent = '';
  var users = JSON.parse(localStorage.getItem('ss_users') || '[]');
  if(users.some(function(u){ return u.email === email; })){
    err.textContent = 'This email is already registered. Sign in instead.';
    return;
  }
  users.push({ name: name, email: email, password: password });
  localStorage.setItem('ss_users', JSON.stringify(users));
  localStorage.setItem('ss_user', name);
  document.getElementById('login-screen').classList.remove('active');
  showApp(name);
}

function backToLanding(){
  document.getElementById('login-screen').classList.remove('active');
  var site = document.getElementById('site');
  site.classList.add('active');
  requestAnimationFrame(function(){
    site.classList.add('show');
  });
}

function handleLogin(){
  var email = document.getElementById('loginEmail').value.replace(/^\s+|\s+$/g, '');
  var password = document.getElementById('loginPassword').value;
  var err = document.getElementById('loginError');
  if(!email || email.indexOf('@') === -1){ err.textContent = 'Please enter a valid email.'; return; }
  if(!password){ err.textContent = 'Please enter your password.'; return; }
  var users = JSON.parse(localStorage.getItem('ss_users') || '[]');
  var user = users.find(function(u){ return u.email === email; });
  if(!user){ err.textContent = 'No account found with this email. Sign up instead.'; return; }
  if(user.password !== password){ err.textContent = 'Incorrect password.'; return; }
  err.textContent = '';
  localStorage.setItem('ss_user', user.name);
  document.getElementById('login-screen').classList.remove('active');
  showApp(user.name);
}

/* ═══════════════════════════════════════
   APP NAV LINKS
═══════════════════════════════════════ */
document.querySelectorAll('.app-nav-links a').forEach(function(link){
  link.addEventListener('click', function(e){
    e.preventDefault();
    var page = this.getAttribute('data-page');
    document.querySelectorAll('.app-nav-links a').forEach(function(l){ l.classList.remove('active'); });
    this.classList.add('active');
    if(page === 'dashboard'){
      closeInfoBar();
      return;
    }
    var bar = document.getElementById('appInfoBar');
    var text = document.getElementById('appInfoText');
    if(bar.classList.contains('open') && (!bar._page || bar._page === page)){
      closeInfoBar();
      return;
    }
    if(page === 'how'){
      text.textContent = 'Tell us what you know. SkillSync uses TF-IDF and cosine similarity to match your skills against 8+ job roles. Each role has required skills, and our engine scores how well your profile fits — then shows matched skills, gaps, and what to learn next.';
    } else if(page === 'about'){
      text.textContent = 'SkillSync is a career intelligence tool built with Python-powered TF-IDF vectorization and cosine similarity matching. It maps your unique skill profile to real job roles and shows exactly where you stand.';
    } else if(page === 'history'){
      closeInfoBar();
      showHistoryView();
      return;
    }
    bar._page = page;
    bar.classList.add('open');
    document.querySelector('.app-body').classList.add('shift');
  });
});

function closeInfoBar(){
  document.getElementById('appInfoBar').classList.remove('open');
  document.querySelector('.app-body').classList.remove('shift');
}

function handleLogout(){
  localStorage.removeItem('ss_user');
  document.getElementById('app-screen').classList.remove('active');
  closeInfoBar();
  document.querySelector('.left-panel').classList.remove('compact');
  document.getElementById('rightPanel').classList.remove('expand');
  var site = document.getElementById('site');
  site.classList.add('active');
  requestAnimationFrame(function(){
    site.classList.add('show');
  });
  selectedSkills = [];
  selectedLevel = 'Fresher';
  document.getElementById('skillInput').value = '';
  document.getElementById('skillTags').innerHTML = '';
  document.getElementById('emptyState').classList.remove('hidden');
  document.getElementById('loadingState').classList.add('hidden');
  document.getElementById('resultsState').classList.add('hidden');
  document.getElementById('skillCounter').textContent = 'Add at least 3 skills to get started';
  document.getElementById('skillCounter').className = 'skill-counter';
  document.getElementById('findBtn').disabled = true;
  document.querySelectorAll('.exp-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.exp-btn[data-level="Fresher"]').classList.add('active');
  document.getElementById('goalInput').value = '';
  document.getElementById('topN').value = 3;
  document.getElementById('topNVal').textContent = '3';
  document.querySelector('.app-nav-links a:first-child').classList.add('active');
  window.scrollTo(0, 0);
}

function showApp(name){
  document.getElementById('app-screen').classList.add('active');
  var avatar = document.getElementById('userAvatar');
  var nameEl = document.getElementById('userName');
  nameEl.textContent = name;
  var initials = name.split(' ').map(function(w){ return w[0]; }).join('').toUpperCase().slice(0,2);
  avatar.textContent = initials || '?';
  selectedSkills = [];
  updateCounter();
}

/* ═══════════════════════════════════════
   PARTICLE CONVERGE LOGO ANIMATION
═══════════════════════════════════════ */
(function(){
  var canvas  = document.getElementById('particle-canvas');
  var ctx     = canvas.getContext('2d');
  var intro   = document.getElementById('intro');
  var logoEl  = document.getElementById('logo-text');
  var tagEl   = document.getElementById('logo-tag');
  var site    = document.getElementById('site');

  var W, H, particles = [], targets = [], phase = 'converge';
  var frame = 0;

  function resize(){
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function getTextPixels(text, fontSize){
    var off = document.createElement('canvas');
    off.width = W; off.height = H;
    var c = off.getContext('2d');
    c.fillStyle = '#fff';
    c.font = '700 ' + fontSize + 'px Space Grotesk, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, W/2, H/2);
    var data = c.getImageData(0, 0, W, H).data;
    var pts = [];
    var step = Math.max(3, Math.floor(W / 160));
    for(var y = 0; y < H; y += step){
      for(var x = 0; x < W; x += step){
        if(data[(y*W+x)*4+3] > 128) pts.push({x: x, y: y});
      }
    }
    return pts;
  }

  var fontSize = Math.min(W * 0.09, 72);
  targets = getTextPixels('SkillSync', fontSize);

  var maxParticles = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ? 400 : 900;
  var COUNT = Math.min(targets.length, maxParticles);
  var chosen = [];
  var step = Math.floor(targets.length / COUNT);

  for(var i = 0; i < targets.length; i += step) chosen.push(targets[i]);

  for(var i = 0; i < chosen.length; i++){
    var angle = Math.random() * Math.PI * 2;
    var radius = Math.random() * Math.max(W, H) * 0.7;
    particles.push({
      x:  W/2 + Math.cos(angle) * radius,
      y:  H/2 + Math.sin(angle) * radius,
      tx: chosen[i].x,
      ty: chosen[i].y,
      vx: 0, vy: 0,
      size: Math.random() * 1.6 + 0.6,
      hue: Math.random() > 0.35 ? 188 : 210,
      alpha: 0
    });
  }

  function draw(){
    ctx.clearRect(0, 0, W, H);
    frame++;

    if(phase === 'converge'){
      var settled = 0;
      for(let i = 0; i < particles.length; i++){
        var p = particles[i];
        var dx = p.tx - p.x, dy = p.ty - p.y;
        var dist = Math.sqrt(dx*dx + dy*dy);
        p.vx += dx * 0.06;
        p.vy += dy * 0.06;
        p.vx *= 0.78; p.vy *= 0.78;
        p.x += p.vx; p.y += p.vy;
        p.alpha = Math.min(1, p.alpha + 0.032);
        if(dist < 1.5) settled++;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = 'hsla(' + p.hue + ', 80%, 70%, ' + p.alpha + ')';
        ctx.fill();
      }
      if(settled > particles.length * 0.88 && frame > 60){
        phase = 'hold';
        frame = 0;
      }
    } else if(phase === 'hold'){
      for(let i = 0; i < particles.length; i++){
        var p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = 'hsla(' + p.hue + ', 80%, 70%, ' + p.alpha + ')';
        ctx.fill();
      }
      if(frame === 18){
        logoEl.style.transition = 'opacity 0.5s ease';
        logoEl.style.opacity = '1';
        tagEl.style.transition = 'opacity 0.6s ease 0.3s';
        tagEl.style.opacity = '1';
      }
      if(frame > 75) phase = 'disperse';
    } else if(phase === 'disperse'){
      var allGone = true;
      for(let i = 0; i < particles.length; i++){
        var p = particles[i];
        p.vx += (Math.random()-0.5) * 0.9;
        p.vy += (Math.random()-0.5) * 0.9 - 0.3;
        p.vx *= 1.04; p.vy *= 1.04;
        p.x += p.vx; p.y += p.vy;
        p.alpha = Math.max(0, p.alpha - 0.022);
        if(p.alpha > 0) allGone = false;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = 'hsla(' + p.hue + ', 80%, 70%, ' + p.alpha + ')';
        ctx.fill();
      }
      logoEl.style.opacity = String(Math.max(0, parseFloat(logoEl.style.opacity||'1') - 0.025));
      tagEl.style.opacity  = logoEl.style.opacity;

      if(allGone) phase = 'done';
    } else if(phase === 'done'){
      intro.style.transition = 'opacity 0.6s ease';
      intro.style.opacity = '0';
      site.classList.add('active');
      requestAnimationFrame(function(){
        site.classList.add('show');
      });
      setTimeout(function(){ intro.remove(); }, 900);
      return;
    }

    requestAnimationFrame(draw);
  }

  setTimeout(draw, 180);
})();

/* ═══════════════════════════════════════
   TICKER
═══════════════════════════════════════ */
(function(){
  var skills = [
    'Python','Machine Learning','SQL','Docker','Kubernetes','TensorFlow',
    'React','Node.js','AWS','Azure','Data Science','Deep Learning',
    'Git','Linux','Java','Golang','Rust','Spark','Kafka','Redis',
    'CI/CD','Computer Vision','NLP','REST APIs','System Design',
    'Algorithms','Cloud Architecture','DevOps','Blockchain','Cybersecurity'
  ];
  var ticker = document.getElementById('ticker');
  var arr = skills.concat(skills);
  for(var i = 0; i < arr.length; i++){
    var el = document.createElement('span');
    el.className = 'tick-tag';
    el.textContent = arr[i];
    ticker.appendChild(el);
  }
})();

/* ═══════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════ */
(function(){
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(function(el){ obs.observe(el); });
})();

/* ═══════════════════════════════════════
   LOGIN ENTER KEY + BUTTON
═══════════════════════════════════════ */
document.getElementById('loginBtn').addEventListener('click', handleLogin);
document.getElementById('loginPassword').addEventListener('keydown', function(e){
  if(e.key === 'Enter') handleLogin();
});
document.getElementById('signupBtn').addEventListener('click', handleSignup);
document.getElementById('signupPassword').addEventListener('keydown', function(e){
  if(e.key === 'Enter') handleSignup();
});

/* ═══════════════════════════════════════
   DATA — ROLES + REQUIRED SKILLS
═══════════════════════════════════════ */
var ROLES = [
  {
    title: 'Data Scientist',
    demand: 'high',
    level: 'any',
    skills: ['Python','Machine Learning','SQL','TensorFlow','Statistics','Data Analysis','Pandas','NumPy','Scikit-learn','Deep Learning'],
    tools: ['Jupyter','Tableau','Spark'],
    learn: { 'TensorFlow':'https://www.tensorflow.org/learn', 'Statistics':'https://www.khanacademy.org/math/statistics-probability' }
  },
  {
    title: 'DevOps Engineer',
    demand: 'high',
    level: 'mid',
    skills: ['Docker','Kubernetes','AWS','CI/CD','Linux','Terraform','Git','Bash','Ansible','Jenkins'],
    tools: ['GitHub Actions','ArgoCD','Prometheus'],
    learn: { 'Kubernetes':'https://kubernetes.io/docs/tutorials/', 'Terraform':'https://developer.hashicorp.com/terraform/tutorials' }
  },
  {
    title: 'Backend Developer',
    demand: 'high',
    level: 'any',
    skills: ['Python','Java','Node.js','SQL','REST APIs','System Design','Git','PostgreSQL','Redis','MongoDB'],
    tools: ['FastAPI','Spring Boot','Docker'],
    learn: { 'System Design':'https://github.com/donnemartin/system-design-primer', 'Redis':'https://redis.io/docs/' }
  },
  {
    title: 'ML Engineer',
    demand: 'high',
    level: 'mid',
    skills: ['Python','TensorFlow','PyTorch','Machine Learning','Deep Learning','MLOps','Docker','Git','Kubernetes','Cloud'],
    tools: ['MLflow','Kubeflow','W&B'],
    learn: { 'PyTorch':'https://pytorch.org/tutorials/', 'MLOps':'https://ml-ops.org/' }
  },
  {
    title: 'Cloud Architect',
    demand: 'mid',
    level: 'senior',
    skills: ['AWS','Azure','GCP','Terraform','Docker','Kubernetes','Networking','Security','Linux','System Design'],
    tools: ['CloudFormation','Pulumi','Datadog'],
    learn: { 'AWS':'https://aws.amazon.com/training/', 'GCP':'https://cloud.google.com/training' }
  },
  {
    title: 'Frontend Developer',
    demand: 'mid',
    level: 'any',
    skills: ['JavaScript','React','CSS','HTML','TypeScript','Git','REST APIs','Webpack','Figma','Testing'],
    tools: ['Vite','Storybook','Cypress'],
    learn: { 'TypeScript':'https://www.typescriptlang.org/docs/', 'Testing':'https://jestjs.io/docs/getting-started' }
  },
  {
    title: 'Cybersecurity Analyst',
    demand: 'high',
    level: 'mid',
    skills: ['Networking','Linux','Python','Penetration Testing','SIEM','Firewalls','Cryptography','Incident Response','SQL','Git'],
    tools: ['Wireshark','Metasploit','Splunk'],
    learn: { 'Penetration Testing':'https://www.offensive-security.com/', 'SIEM':'https://www.splunk.com/en_us/training.html' }
  },
  {
    title: 'Data Engineer',
    demand: 'high',
    level: 'mid',
    skills: ['Python','SQL','Spark','Kafka','Airflow','AWS','ETL','PostgreSQL','Hadoop','Docker'],
    tools: ['dbt','Redshift','Databricks'],
    learn: { 'Kafka':'https://kafka.apache.org/documentation/', 'Spark':'https://spark.apache.org/docs/latest/' }
  },
];

var TRENDING = ['LLMs','Rust','Kubernetes','MLOps','Vector Databases','Terraform','TypeScript','Ray','dbt','LangChain'];

var ALL_SKILLS = [
  'Python','Java','JavaScript','TypeScript','Golang','Rust','C++','SQL','NoSQL',
  'React','Node.js','Docker','Kubernetes','AWS','Azure','GCP','Terraform','Ansible',
  'Machine Learning','Deep Learning','TensorFlow','PyTorch','Scikit-learn',
  'Data Analysis','Statistics','Pandas','NumPy','Spark','Kafka','Airflow','ETL',
  'Linux','Bash','Git','CI/CD','Jenkins','REST APIs','GraphQL','Microservices',
  'System Design','Networking','Security','Cryptography','Penetration Testing',
  'CSS','HTML','Figma','Webpack','Testing','PostgreSQL','MongoDB','Redis','Hadoop',
  'MLOps','Cloud','Blockchain','NLP','Computer Vision','Cybersecurity','SIEM'
];

var POPULAR_SKILLS = ['Python','JavaScript','SQL','Docker','React','AWS','Git','Linux','TypeScript','Node.js'];

/* ═══════════════════════════════════════
   APP STATE
═══════════════════════════════════════ */
var selectedSkills = [];
var selectedLevel  = 'Fresher';

/* ═══════════════════════════════════════
   SKILL INPUT + AUTOCOMPLETE
═══════════════════════════════════════ */
var input    = document.getElementById('skillInput');
var acBox    = document.getElementById('autocomplete');
var tagsBox  = document.getElementById('skillTags');
var counter  = document.getElementById('skillCounter');
var findBtn  = document.getElementById('findBtn');
var clearBtn = document.getElementById('clearSkillsBtn');

input.addEventListener('input', function(){
  var q = input.value.trim().toLowerCase();
  if(!q){ acBox.classList.remove('open'); return; }
  var matches = ALL_SKILLS.filter(function(s){
    return s.toLowerCase().includes(q) && selectedSkills.indexOf(s) === -1;
  }).slice(0, 7);
  if(!matches.length){ acBox.classList.remove('open'); return; }
  acBox.innerHTML = matches.map(function(s){
    var idx = s.toLowerCase().indexOf(q);
    var hi  = s.slice(0,idx) + '<mark>' + s.slice(idx, idx+q.length) + '</mark>' + s.slice(idx+q.length);
    return '<div class="ac-item" data-skill="' + s + '">' + hi + '</div>';
  }).join('');
  acBox.classList.add('open');
});

acBox.addEventListener('click', function(e){
  var item = e.target.closest('.ac-item');
  if(!item) return;
  addSkill(item.dataset.skill);
});

input.addEventListener('keydown', function(e){
  if(e.key === 'Enter'){
    var q = input.value.trim();
    if(!q) return;
    var match = ALL_SKILLS.find(function(s){ return s.toLowerCase() === q.toLowerCase(); });
    addSkill(match || q);
    e.preventDefault();
  }
  if(e.key === 'Escape') acBox.classList.remove('open');
});

document.addEventListener('click', function(e){
  if(!e.target.closest('.skill-input-wrap')) acBox.classList.remove('open');
});

function addSkill(skill){
  if(selectedSkills.indexOf(skill) !== -1) return;
  selectedSkills.push(skill);
  input.value = '';
  acBox.classList.remove('open');
  renderTags();
  updateCounter();
}

function removeSkill(skill){
  selectedSkills = selectedSkills.filter(function(s){ return s !== skill; });
  renderTags();
  updateCounter();
}

function escapeHtml(str){
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}

function renderTags(){
  tagsBox.innerHTML = selectedSkills.map(function(s){
    var safe = escapeHtml(s);
    return '<div class="skill-tag">' + safe + '<button class="tag-remove" data-skill="' + safe + '">\u00d7</button></div>';
  }).join('');
  tagsBox.querySelectorAll('.tag-remove').forEach(function(btn){
    btn.addEventListener('click', function(){ removeSkill(btn.dataset.skill); });
  });
}

function updateCounter(){
  var n = selectedSkills.length;
  if(n === 0){ counter.textContent = 'Add at least 3 skills to get started'; counter.className = 'skill-counter'; }
  else if(n < 3){ counter.textContent = n + ' skill' + (n>1?'s':'') + ' added — need ' + (3-n) + ' more'; counter.className = 'skill-counter'; }
  else { counter.textContent = n + ' skills added \u2713'; counter.className = 'skill-counter ready'; }
  findBtn.disabled = n < 3;
  clearBtn.classList.toggle('hidden', n === 0);
}

function clearAllSkills(){
  selectedSkills = [];
  renderTags();
  updateCounter();
}

clearBtn.addEventListener('click', clearAllSkills);

// ── suggestion chips ──
var suggestChips = document.getElementById('suggestChips');
POPULAR_SKILLS.forEach(function(skill){
  var chip = document.createElement('button');
  chip.className = 'suggest-chip';
  chip.textContent = skill;
  chip.addEventListener('click', function(){ addSkill(skill); });
  suggestChips.appendChild(chip);
});

// ── browse skills modal ──
var SKILL_CATEGORIES = [
  { label: 'Languages', skills: ['Python','Java','JavaScript','TypeScript','Golang','Rust','C++','SQL','NoSQL'] },
  { label: 'Frontend', skills: ['React','CSS','HTML','Figma','Webpack','Testing'] },
  { label: 'Backend', skills: ['Node.js','REST APIs','GraphQL','Microservices','PostgreSQL','MongoDB','Redis'] },
  { label: 'DevOps & Cloud', skills: ['Docker','Kubernetes','AWS','Azure','GCP','Terraform','Ansible','CI/CD','Jenkins','Linux','Bash'] },
  { label: 'Data & ML', skills: ['Machine Learning','Deep Learning','TensorFlow','PyTorch','Scikit-learn','Data Analysis','Statistics','Pandas','NumPy','Spark','Kafka','Airflow','ETL','NLP','Computer Vision','MLOps','Hadoop'] },
  { label: 'Security', skills: ['Networking','Security','Cryptography','Penetration Testing','SIEM','Cybersecurity'] },
  { label: 'General', skills: ['Git','System Design','Cloud','Blockchain'] }
];

var modalOverlay = document.getElementById('skillsModal');
var modalBody = document.getElementById('modalBody');
var modalClose = document.getElementById('modalClose');

function openSkillsModal(){
  modalBody.innerHTML = SKILL_CATEGORIES.map(function(cat){
    return '<div>' +
      '<div class="modal-cat-label">' + cat.label + '</div>' +
      '<div class="modal-cat-skills">' +
        cat.skills.map(function(s){
          var added = selectedSkills.indexOf(s) !== -1;
          return '<span class="modal-skill-item' + (added ? ' added' : '') + '" data-skill="' + s + '">' + s + '</span>';
        }).join('') +
      '</div>' +
    '</div>';
  }).join('');
  modalBody.querySelectorAll('.modal-skill-item:not(.added)').forEach(function(el){
    el.addEventListener('click', function(){
      addSkill(el.dataset.skill);
      el.classList.add('added');
      el.style.pointerEvents = 'none';
    });
  });
  modalOverlay.classList.remove('hidden');
}

function closeSkillsModal(){ modalOverlay.classList.add('hidden'); }

document.getElementById('browseSkillsBtn').addEventListener('click', openSkillsModal);
modalClose.addEventListener('click', closeSkillsModal);
modalOverlay.addEventListener('click', function(e){
  if(e.target === modalOverlay) closeSkillsModal();
});

/* ═══════════════════════════════════════
   EXPERIENCE BUTTONS
═══════════════════════════════════════ */
document.querySelectorAll('.exp-btn').forEach(function(btn){
  btn.addEventListener('click', function(){
    document.querySelectorAll('.exp-btn').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    selectedLevel = btn.dataset.level;
  });
});

/* ═══════════════════════════════════════
   TOP-N SLIDER
═══════════════════════════════════════ */
var slider    = document.getElementById('topN');
var sliderVal = document.getElementById('topNVal');
slider.addEventListener('input', function(){ sliderVal.textContent = slider.value; });

// ── demo pre-fill ──
var demoBtn = document.getElementById('demoBtn');
demoBtn.addEventListener('click', function(){
  var demo = ['Python','SQL','Docker','Git'];
  demo.forEach(function(skill){
    if(selectedSkills.indexOf(skill) === -1) addSkill(skill);
  });
});

/* ═══════════════════════════════════════
   TOGGLES
═══════════════════════════════════════ */
var toggleMarket = document.getElementById('toggleMarket');
var toggleChart  = document.getElementById('toggleChart');

/* ═══════════════════════════════════════
   TF-IDF + COSINE SIMILARITY
═══════════════════════════════════════ */
function cosineSimilarity(userSkills, roleSkills, userLevel, roleLevel){
  var vocab = [];
  var all = userSkills.concat(roleSkills);
  for(var i = 0; i < all.length; i++){
    if(vocab.indexOf(all[i]) === -1) vocab.push(all[i]);
  }
  var userVec = vocab.map(function(t){ return userSkills.indexOf(t) !== -1 ? 1/userSkills.length : 0; });
  var idf = vocab.map(function(term){
    var docsWithTerm = ROLES.filter(function(r){ return r.skills.indexOf(term) !== -1; }).length;
    return Math.log((ROLES.length + 1) / (docsWithTerm + 1)) + 1;
  });
  var roleVec = vocab.map(function(t, i){
    var tf = roleSkills.indexOf(t) !== -1 ? 1/roleSkills.length : 0;
    return tf * idf[i];
  });
  var userTfidf = vocab.map(function(t, i){ return userVec[i] * idf[i]; });

  var dot  = 0;
  var magA = 0;
  var magB = 0;
  for(var i = 0; i < vocab.length; i++){
    dot  += userTfidf[i] * roleVec[i];
    magA += userTfidf[i] * userTfidf[i];
    magB += roleVec[i] * roleVec[i];
  }
  magA = Math.sqrt(magA);
  magB = Math.sqrt(magB);
  var score = (magA && magB) ? dot/(magA*magB) : 0;

  // experience level boost
  var boost = 1;
  if(roleLevel === 'any') boost = 1;
  else if(roleLevel === 'mid' && (userLevel === 'Mid' || userLevel === 'Senior')) boost = 1.12;
  else if(roleLevel === 'senior' && userLevel === 'Senior') boost = 1.12;

  return Math.min(score * boost, 1);
}

/* ═══════════════════════════════════════
   FIND BUTTON
═══════════════════════════════════════ */
findBtn.addEventListener('click', function(){
  showLoading();
  setTimeout(function(){
    var topN = parseInt(slider.value);
    var scored = ROLES.map(function(role){
      return {
        title: role.title,
        demand: role.demand,
        skills: role.skills,
        tools: role.tools,
        learn: role.learn,
        level: role.level,
        score: cosineSimilarity(selectedSkills, role.skills, selectedLevel, role.level)
      };
    }).sort(function(a,b){ return b.score - a.score; }).slice(0, topN);
    renderResults(scored);
  }, 900);
});

/* ═══════════════════════════════════════
   SHOW / HIDE STATES
═══════════════════════════════════════ */
function showLoading(){
  document.querySelector('.left-panel').classList.add('compact');
  document.getElementById('rightPanel').classList.add('expand');
  document.getElementById('emptyState').classList.add('hidden');
  document.getElementById('resultsState').classList.add('hidden');
  document.getElementById('loadingState').classList.remove('hidden');
}

function showResults(){
  document.getElementById('loadingState').classList.add('hidden');
  document.getElementById('emptyState').classList.add('hidden');
  document.getElementById('resultsState').classList.remove('hidden');
}

/* ═══════════════════════════════════════
   RENDER RESULTS
═══════════════════════════════════════ */
function renderResults(roles, skipHistory){
  showResults();

  document.getElementById('resultsTitle').textContent = 'Top ' + roles.length + ' matches for your profile';
  document.getElementById('resultsMeta').textContent = selectedSkills.length + ' skills \u00b7 ' + selectedLevel;

  var grid = document.getElementById('cardsGrid');
  grid.innerHTML = '';
  roles.forEach(function(role, idx){
    var pct   = Math.round(role.score * 100);
    var matched = selectedSkills.filter(function(s){ return role.skills.indexOf(s) !== -1; });
    var missing = role.skills.filter(function(s){ return selectedSkills.indexOf(s) === -1; }).slice(0,4);
    var rank  = idx + 1;
    var rankLabel = rank===1 ? 'Best Match' : rank===2 ? 'Strong Match' : 'Good Match';
    var circumference = 2 * Math.PI * 22;
    var offset = circumference - (pct/100)*circumference;
    var ringColor = rank===1 ? '#06b6d4' : rank===2 ? '#f97316' : '#64748b';
    var demandClass = role.demand==='high' ? 'demand-high' : role.demand==='mid' ? 'demand-mid' : 'demand-low';
    var demandText  = role.demand==='high' ? '\ud83d\udd25 High Demand' : role.demand==='mid' ? 'Moderate' : 'Niche';

    var card = document.createElement('div');
    card.className = 'role-card rank-' + rank;
    card.style.animationDelay = (idx*0.08) + 's';
    card.innerHTML =
      '<div class="card-top">' +
        '<div>' +
          '<div class="card-rank">' + rankLabel + '</div>' +
          '<div class="card-role">' + role.title + '</div>' +
        '</div>' +
        '<div class="match-ring">' +
          '<svg width="56" height="56" viewBox="0 0 56 56">' +
            '<circle class="ring-bg" cx="28" cy="28" r="22"/>' +
            '<circle class="ring-fill" cx="28" cy="28" r="22" stroke="' + ringColor + '" stroke-dasharray="' + circumference + '" stroke-dashoffset="' + offset + '"/>' +
          '</svg>' +
          '<div class="ring-label">' +
            '<span class="ring-pct" style="color:' + ringColor + '">' + pct + '%</span>' +
            '<span class="ring-word">match</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="skill-rows">' +
        '<div class="skill-row-label">Matched</div>' +
        '<div class="skill-pills">' +
          (matched.length ? matched.map(function(s){ return '<span class="pill match">' + s + '</span>'; }).join('') : '<span style="font-size:0.75rem;color:var(--muted)">None matched</span>') +
        '</div>' +
        '<div class="skill-row-label" style="margin-top:0.4rem">Missing</div>' +
        '<div class="skill-pills">' +
          missing.map(function(s){ return '<span class="pill miss">' + s + '</span>'; }).join('') +
        '</div>' +
      '</div>' +
      '<div class="demand-row">' +
        '<span class="demand-label">Market demand</span>' +
        '<span class="demand-badge ' + demandClass + '">' + demandText + '</span>' +
      '</div>';
    grid.appendChild(card);
  });

  var chartSection = document.getElementById('chartSection');
  chartSection.style.display = toggleChart.checked ? '' : 'none';
  var barRows = document.getElementById('barRows');
  barRows.innerHTML = roles.map(function(role){
    var pct = Math.round(role.score * 100);
    var color = pct >= 60 ? 'var(--cyan)' : pct >= 35 ? 'var(--orange)' : 'var(--red)';
    return '<div class="bar-row">' +
      '<div class="bar-meta">' +
        '<span class="bar-name">' + role.title + '</span>' +
        '<span class="bar-pct-label">' + pct + '%</span>' +
      '</div>' +
      '<div class="bar-track">' +
        '<div class="bar-fill" style="width:' + pct + '%;background:' + color + '"></div>' +
      '</div>' +
    '</div>';
  }).join('');

  var marketSection = document.getElementById('marketSection');
  marketSection.style.display = toggleMarket.checked ? '' : 'none';

  document.getElementById('trendingPills').innerHTML = TRENDING.map(function(t){
    return '<span class="trend-pill">' + t + '</span>';
  }).join('');

  var topRole = roles[0];
  var toLearn = topRole.skills.filter(function(s){ return selectedSkills.indexOf(s) === -1; }).slice(0,4);
  var learnLinks = document.getElementById('learnLinks');
  learnLinks.innerHTML = toLearn.map(function(skill){
    var url = topRole.learn && topRole.learn[skill] ? topRole.learn[skill] : 'https://www.google.com/search?q=learn+' + encodeURIComponent(skill);
    return '<div class="learn-row">' +
      '<span class="learn-skill">' + skill + '</span>' +
      '<a class="learn-link" href="' + url + '" target="_blank">Learn \u2192</a>' +
    '</div>';
  }).join('');

  toggleChart.onchange  = function(){ chartSection.style.display  = toggleChart.checked ? '' : 'none'; };
  toggleMarket.onchange = function(){ marketSection.style.display = toggleMarket.checked ? '' : 'none'; };

  if(!skipHistory) saveHistory(roles);
}

// ── result history ──
var HISTORY_KEY = 'ss_history';

function saveHistory(roles){
  var history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  var entry = {
    skills: selectedSkills.slice(),
    level: selectedLevel,
    date: new Date().toLocaleDateString(),
    results: roles.map(function(r){ return { title: r.title, score: r.score }; })
  };
  history.unshift(entry);
  if(history.length > 5) history = history.slice(0, 5);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function restoreHistory(idx){
  var history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  var entry = history[idx];
  if(!entry || !entry.results.length) return;
  selectedSkills = entry.skills.slice();
  selectedLevel = entry.level;
  renderTags();
  updateCounter();
  document.querySelectorAll('.exp-btn').forEach(function(b){
    b.classList.toggle('active', b.dataset.level === entry.level);
  });
  // switch to dashboard
  closeInfoBar();
  document.querySelectorAll('.app-nav-links a').forEach(function(l){ l.classList.remove('active'); });
  document.querySelector('.app-nav-links a[data-page="dashboard"]').classList.add('active');
  showLoading();
  setTimeout(function(){
    var topN = parseInt(slider.value);
    var scored = ROLES.map(function(role){
      return {
        title: role.title, demand: role.demand, skills: role.skills,
        tools: role.tools, learn: role.learn, level: role.level,
        score: cosineSimilarity(entry.skills, role.skills, entry.level, role.level)
      };
    }).sort(function(a,b){ return b.score - a.score; }).slice(0, topN);
    renderResults(scored, true);
  }, 600);
}

function showHistoryView(){
  document.getElementById('historyView').classList.remove('hidden');
  document.getElementById('loadingState').classList.add('hidden');
  document.getElementById('emptyState').classList.add('hidden');
  document.getElementById('resultsState').classList.add('hidden');
  document.querySelector('.left-panel').classList.add('compact');
  document.getElementById('rightPanel').classList.add('expand');

  var list = document.getElementById('historyList');
  var meta = document.getElementById('historyMeta');
  var history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  if(!history.length){
    list.innerHTML = '<div style="text-align:center;padding:3rem 0;color:var(--muted);font-size:0.85rem">No search history yet. Run a search and it will appear here.</div>';
    meta.textContent = '0 entries';
    return;
  }
  meta.textContent = history.length + ' entry' + (history.length > 1 ? 'ies' : '');
  list.innerHTML = history.map(function(entry, idx){
    var top = entry.results.slice(0, 3);
    return '<div class="history-item" data-idx="' + idx + '">' +
      '<div class="history-item-top">' +
        '<span class="history-item-skills">' + entry.skills.join(', ') + '</span>' +
        '<span class="history-item-meta">' + entry.level + ' · ' + entry.date + '</span>' +
      '</div>' +
      '<div class="history-item-roles">' + top.map(function(r){ return r.title + ' (' + Math.round(r.score*100) + '%)'; }).join(' · ') + '</div>' +
    '</div>';
  }).join('');
  list.querySelectorAll('.history-item').forEach(function(el){
    el.addEventListener('click', function(){ restoreHistory(parseInt(el.dataset.idx)); });
  });
}
