// === LOADER ===
window.addEventListener('load',()=>{setTimeout(()=>document.getElementById('loader').classList.add('hidden'),800)});

// === PROGRESS BAR ===
const progressBar=document.getElementById('progress-bar');
window.addEventListener('scroll',()=>{const h=document.documentElement;const p=(h.scrollTop/(h.scrollHeight-h.clientHeight))*100;progressBar.style.width=p+'%'});

// === NAVBAR ===
const navbar=document.getElementById('navbar');
window.addEventListener('scroll',()=>navbar.classList.toggle('scrolled',window.scrollY>40));
const hamburger=document.getElementById('hamburger'),navLinks=document.getElementById('nav-links');
hamburger.addEventListener('click',()=>navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(l=>l.addEventListener('click',()=>navLinks.classList.remove('open')));

// === THEME TOGGLE ===
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const target = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', target);
  themeToggle.textContent = target === 'light' ? '☀️' : '🌙';
});

// === TYPEWRITER ===
const roles=['AI Engineer','ML Enthusiast','Data Analyst'];
let ri=0,ci=0,del=false;const tw=document.getElementById('typewriter');
function typeWrite(){const c=roles[ri];if(!del){tw.textContent=c.slice(0,++ci);if(ci===c.length){del=true;setTimeout(typeWrite,1800);return}}else{tw.textContent=c.slice(0,--ci);if(ci===0){del=false;ri=(ri+1)%roles.length}}setTimeout(typeWrite,del?50:90)}
typeWrite();

// === PARTICLES ===
const pc=document.getElementById('particles');
function mkP(){const p=document.createElement('div');p.className='particle';const s=Math.random()*4+2,l=Math.random()*100,d=Math.random()*15+10,dl=Math.random()*10;const colors=['#7c3aed','#a855f7','#06b6d4','#8b5cf6'];p.style.cssText=`width:${s}px;height:${s}px;left:${l}%;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${d}s;animation-delay:${dl}s`;pc.appendChild(p);setTimeout(()=>p.remove(),(d+dl)*1000)}
for(let i=0;i<20;i++)mkP();setInterval(mkP,600);

// === STAT COUNTER ===
const statNums=document.querySelectorAll('.stat-num');
const statsObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){animateCounter(e.target);statsObserver.unobserve(e.target)}})},{threshold:0.5});
statNums.forEach(s=>statsObserver.observe(s));
function animateCounter(el){const target=parseFloat(el.dataset.target);const isDecimal=el.dataset.decimal==='true';const duration=1500;const start=performance.now();function update(now){const elapsed=now-start;const progress=Math.min(elapsed/duration,1);const eased=1-Math.pow(1-progress,3);const current=eased*target;el.textContent=isDecimal?current.toFixed(1):Math.floor(current)+'+';if(progress<1)requestAnimationFrame(update)}requestAnimationFrame(update)}

// === TILT EFFECT ===
document.querySelectorAll('[data-tilt]').forEach(card=>{
card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-0.5;const y=(e.clientY-r.top)/r.height-0.5;card.style.transform=`perspective(1000px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`;card.style.boxShadow=`${-x*20}px ${y*20}px 60px rgba(124,58,237,0.15)`});
card.addEventListener('mouseleave',()=>{card.style.transform='';card.style.boxShadow=''})});

// === SCROLL REVEAL ===
const revealEls=document.querySelectorAll('.about-text,.about-visual,.project-card,.skill-category,.cert-card,.contact-split,.highlight-card,.section-header');
revealEls.forEach(el=>el.classList.add('reveal'));
const revObs=new IntersectionObserver(entries=>{entries.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('visible'),i*80);revObs.unobserve(e.target)}})},{threshold:0.1});
revealEls.forEach(el=>revObs.observe(el));

// === ACTIVE NAV ===
const sections=document.querySelectorAll('section[id]');
const navItems=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{let cur='';sections.forEach(s=>{if(window.scrollY>=s.offsetTop-120)cur=s.id});navItems.forEach(a=>{a.classList.toggle('active',a.getAttribute('href')==='#'+cur)})});

// === SKILL MODALS ===
const skillData=[
{title:'Programming Languages',icon:'💻',desc:'Strong foundation in programming with focus on building AI/ML applications and data pipelines.',skills:[
{name:'Python',detail:'Primary language for ML, data analysis, and building AI applications. Used in all projects.'},
{name:'Java',detail:'Object-oriented programming, data structures implementation, and algorithmic problem solving.'},
{name:'SQL',detail:'Database querying, joins, aggregations, and data extraction for analysis workflows.'}]},
{title:'Libraries & Tools',icon:'📦',desc:'Hands-on experience with Python data science ecosystem for real-world data processing.',skills:[
{name:'Pandas',detail:'DataFrame operations, data cleaning, transformation, and exploratory analysis on large datasets.'},
{name:'NumPy',detail:'Numerical computing, array operations, and mathematical computations for ML pipelines.'},
{name:'Matplotlib',detail:'Statistical visualizations, custom charts, and publication-quality data plots.'},
{name:'Streamlit',detail:'Building interactive web dashboards and AI application interfaces rapidly.'}]},
{title:'Databases',icon:'🗄️',desc:'Experience with relational databases for structured data storage and retrieval.',skills:[
{name:'MySQL',detail:'Schema design, complex queries, indexing, and data management for applications.'},
{name:'PostgreSQL',detail:'Advanced SQL features, JSON support, and robust data warehousing solutions.'}]},
{title:'Machine Learning',icon:'🤖',desc:'Applied ML knowledge with focus on NLP and building intelligent systems.',skills:[
{name:'Basic ML',detail:'Supervised/unsupervised learning, model training, evaluation, and hyperparameter tuning.'},
{name:'Data Preprocessing',detail:'Feature engineering, handling missing data, normalization, and encoding techniques.'},
{name:'NLP',detail:'Text processing, sentiment analysis (TextBlob), tokenization, and text classification.'},
{name:'LLM APIs',detail:'Integration with large language model APIs for building AI-powered applications.'}]},
{title:'Data Analysis',icon:'📊',desc:'End-to-end data analysis from raw data to actionable insights and visualizations.',skills:[
{name:'Data Cleaning',detail:'Handling missing values, outliers, duplicates, and ensuring data quality for analysis.'},
{name:'EDA',detail:'Exploratory data analysis — distributions, correlations, patterns, and hypothesis testing.'},
{name:'Visualization',detail:'Creating insightful charts using Plotly, Matplotlib for data storytelling.'}]},
{title:'Core Concepts',icon:'🧩',desc:'Strong CS fundamentals that support efficient problem-solving and system design.',skills:[
{name:'Data Structures',detail:'Arrays, linked lists, trees, graphs, hash maps — applied in algorithm design.'},
{name:'OOP',detail:'Encapsulation, inheritance, polymorphism — used for clean, modular code architecture.'},
{name:'Problem Solving',detail:'Analytical thinking, breaking down complex problems, and designing optimal solutions.'}]}
];

function openSkillModal(i){const s=skillData[i];let html=`<h3>${s.icon} ${s.title}</h3><p>${s.desc}</p><div class="modal-skills">${s.skills.map(sk=>`<span class="modal-skill">${sk.name}</span>`).join('')}</div>`;
s.skills.forEach(sk=>{html+=`<p style="margin-top:12px"><strong style="color:var(--accent-l)">${sk.name}:</strong> ${sk.detail}</p>`});
document.getElementById('modal-body').innerHTML=html;document.getElementById('modal-overlay').classList.add('active')}

// === CERT MODALS ===
const certData=[
{title:'Cloud Computing',provider:'NPTEL',date:'Jul – Oct 2025',icon:'☁️',desc:'Comprehensive course covering cloud architecture, virtualization, service models (IaaS, PaaS, SaaS), deployment strategies, and cloud security fundamentals.'},
{title:'Introduction to SQL',provider:'DataCamp',date:'May 2025',icon:'🗄️',desc:'Foundational SQL skills including SELECT queries, filtering, aggregation, joins, subqueries, and working with relational databases for data analysis.'},
{title:'Cisco Packet Tracer',provider:'Coursera',date:'Nov 2023',icon:'🌐',desc:'Network simulation and configuration using Cisco Packet Tracer. Covered routing, switching, IP addressing, VLANs, and network troubleshooting.'},
{title:'Design Thinking for Innovation',provider:'Coursera',date:'Nov 2023',icon:'💡',desc:'Human-centered design methodology covering empathy mapping, ideation techniques, prototyping, and iterative problem-solving for innovative solutions.'}
];

function openCertModal(i){const c=certData[i];
document.getElementById('modal-body').innerHTML=`<h3>${c.icon} ${c.title}</h3><div class="modal-provider">${c.provider}</div><div class="modal-date">${c.date}</div><p>${c.desc}</p>`;
document.getElementById('modal-overlay').classList.add('active')}

function closeModal(e){if(e.target===document.getElementById('modal-overlay'))document.getElementById('modal-overlay').classList.remove('active')}
function closeModalDirect(){document.getElementById('modal-overlay').classList.remove('active')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModalDirect()});

// === CLIPBOARD ===
function copyText(e,text){e.preventDefault();e.stopPropagation();navigator.clipboard.writeText(text);const btn=e.currentTarget;btn.textContent='✅ Copied!';btn.classList.add('copied');
const toast=document.getElementById('toast');toast.classList.add('show');setTimeout(()=>{toast.classList.remove('show');btn.textContent='📋 Copy';btn.classList.remove('copied')},2000)}

// === RIPPLE EFFECT ===
document.querySelectorAll('.social-btn, .nav-cta, .btn-primary').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// === CONTACT FORM ===
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('form-message');
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Basic validation
    if (!name || !email || !message) {
      msg.textContent = 'Please fill out all required fields.';
      msg.className = 'form-message error';
      return;
    }
    
    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      msg.textContent = 'Please enter a valid email address.';
      msg.className = 'form-message error';
      return;
    }
    
    // Simulate API call / success
    const btn = contactForm.querySelector('.btn-submit span');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    
    setTimeout(() => {
      msg.textContent = 'Message sent successfully!';
      msg.className = 'form-message success';
      contactForm.reset();
      btn.textContent = originalText;
      
      // Hide message after 4s
      setTimeout(() => {
        msg.style.opacity = '0';
        setTimeout(() => {
          msg.textContent = '';
          msg.className = 'form-message';
          msg.style.opacity = '';
        }, 300);
      }, 4000);
    }, 1200);
  });
}
