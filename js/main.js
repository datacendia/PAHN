// ===== PWA SERVICE WORKER =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => console.log('SW registered with scope:', registration.scope))
      .catch(err => console.error('SW registration failed:', err));
  });
}

// ===== COOKIE MANAGEMENT =====
function acceptCookies() {
  localStorage.setItem('panh_cookies_accepted', 'true');
  const banner = document.getElementById('cookieBanner');
  if (banner) banner.classList.remove('show');
}

function checkCookies() {
  if (!localStorage.getItem('panh_cookies_accepted')) {
    const banner = document.getElementById('cookieBanner');
    if (banner) setTimeout(() => banner.classList.add('show'), 2000);
  }
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  const icon = type === 'success' ? '✅' : '⚠️';
  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hide');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3500);
}

// ===== SCROLL EFFECTS =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  const progress = document.getElementById('scrollProgress');
  const btt = document.getElementById('backToTop');
  
  // Navbar & Back to Top
  if (window.scrollY > 100) {
    nav.classList.add('scrolled');
    if(btt) btt.classList.add('show');
  } else {
    nav.classList.remove('scrolled');
    if(btt) btt.classList.remove('show');
  }

  // Progress Bar
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  if(progress) progress.style.width = scrolled + "%";
});


// ===== MOBILE TOGGLE =====
document.getElementById('navToggle')?.addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

// ===== NEWSLETTER =====
function submitNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('nlEmail').value;
  alert('¡Gracias por suscribirte, ' + email + '! Recibirás nuestro Boletín Familiar.');
  e.target.reset();
}

// ===== ACCORDION =====
document.querySelectorAll('.accordion-header').forEach(h => {
  h.addEventListener('click', () => {
    const item = h.parentElement;
    const wasOpen = item.classList.contains('open');
    // close all in same parent
    item.parentElement.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.card, .objective-item, .stat-card, .resource-item, .timeline-item, .team-card');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  revealObserver.observe(el);
});

// ===== FORM SUBMISSION (FORMSPREE) =====
const FORMSPREE_URL = 'https://formspree.io/f/placeholder'; // Reemplazar con URL real de PANH

async function submitToFormspree(e, successMsg) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button');
  const originalText = btn.innerHTML;

  btn.innerHTML = 'Enviando...';
  btn.disabled = true;

  try {
    // Si la URL es placeholder, simulamos éxito para la demo
    if (FORMSPREE_URL.includes('placeholder')) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    } else {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (!response.ok) throw new Error();
    }
    showToast(successMsg);
    form.reset();
  } catch (err) {
    showToast('Hubo un error al enviar. Por favor intenta de nuevo.', 'error');
  } finally {
    btn.innerHTML = originalText;
    btn.disabled = false;
  }
}

function submitContact(e) {
  submitToFormspree(e, '¡Mensaje enviado! Nuestro equipo se comunicará contigo pronto.');
}

function submitAfiliacion(e) {
  submitToFormspree(e, '¡Solicitud de afiliación recibida! Te contactaremos pronto.');
}

// ===== ACTIVE NAV STATE =====
document.addEventListener('DOMContentLoaded', () => {
  checkCookies();
  // ... resto del código

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});


// ===== AI ASSISTANT LOGIC =====
const aiResponses = {
  "ley 30364": "La Ley 30364 es la Ley para prevenir, sancionar y erradicar la violencia contra las mujeres y los integrantes del grupo familiar. PANH busca reformarla para evitar el uso de denuncias falsas como estrategia en procesos de tenencia.",
  "visitas": "Si te impiden ver a tus hijos, debes solicitar un Régimen de Visitas ante un Juez de Familia. Si ya tienes uno y lo incumplen, podemos asesorarte para denunciar el desacato.",
  "tenencia": "La tenencia puede ser exclusiva o compartida. PANH promueve la Tenencia Compartida como la mejor opción para preservar el vínculo del niño con ambos padres.",
  "pl 11561": "El Proyecto de Ley 11561 busca sancionar penalmente las denuncias dolosamente falsas. Es nuestra principal iniciativa legislativa en el Congreso.",
  "hola": "¡Hola! Soy el asistente virtual de PANH. ¿En qué puedo ayudarte hoy? (Puedes preguntarme sobre la Ley 30364, régimen de visitas, o el PL 11561)",
  "ayuda": "Puedo orientarte sobre temas legales básicos de familia o derivarte con un especialista humano. ¿Cuál es tu consulta?"
};

function toggleChat() {
  const chat = document.getElementById('ai-chat');
  if(chat) chat.style.display = chat.style.display === 'flex' ? 'none' : 'flex';
}

function sendMsg() {
  const input = document.getElementById('chatInput');
  const body = document.getElementById('chatBody');
  const text = input.value.trim().toLowerCase();
  if(!text) return;

  const uMsg = document.createElement('div');
  uMsg.className = 'chat-msg msg-user';
  uMsg.textContent = input.value;
  body.appendChild(uMsg);
  input.value = '';

  setTimeout(() => {
    const aiMsg = document.createElement('div');
    aiMsg.className = 'chat-msg msg-ai';
    let reply = "Lo siento, no tengo una respuesta específica. Prueba con 'visitas', 'tenencia' o 'Ley 30364', o escríbenos por WhatsApp.";
    for(let key in aiResponses) {
      if(text.includes(key)) { reply = aiResponses[key]; break; }
    }
    aiMsg.textContent = reply;
    body.appendChild(aiMsg);
    body.scrollTop = body.scrollHeight;
  }, 600);
}

// Initialize AI UI
document.addEventListener('DOMContentLoaded', () => {
  if(!document.getElementById('ai-bubble')) {
    const bubble = document.createElement('div');
    bubble.id = 'ai-bubble';
    bubble.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>';
    bubble.onclick = toggleChat;
    document.body.appendChild(bubble);

    const chat = document.createElement('div');
    chat.id = 'ai-chat';
    chat.innerHTML = `
      <div class="chat-header"><span>Consejero PANH</span><button onclick="toggleChat()" style="background:none;border:none;color:white;cursor:pointer;">×</button></div>
      <div class="chat-body" id="chatBody"><div class="chat-msg msg-ai">Hola. Soy el asistente de PANH. ¿Tienes dudas legales o sobre nuestros proyectos?</div></div>
      <div class="chat-footer">
        <input type="text" class="chat-input" id="chatInput" placeholder="Escribe tu duda...">
        <button class="chat-send" onclick="sendMsg()">></button>
      </div>
    `;
    document.body.appendChild(chat);
  }
});

// ===== CASE TRACKER HELPER =====
function saveCase(caseData) {
  const cases = JSON.parse(localStorage.getItem('panh_cases') || '[]');
  cases.push(caseData);
  localStorage.setItem('panh_cases', JSON.stringify(cases));
}

