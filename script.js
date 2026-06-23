/**
 * Marina Silva Couto - Serviços de Informática
 * script.js - Lógica de interações, terminal e envio de formulário WhatsApp
 */

// ==========================================
// 1. CONFIGURAÇÕES GERAIS E TELEFONE DO CLIENTE
// ==========================================
// Altere o número abaixo para o WhatsApp real do cliente (Apenas números com DDI + DDD)
const CLIENT_WHATSAPP = "5579981608062"; // WhatsApp Oficial da Empresa
const CLIENT_EMAIL = "MARINACOUTONINA@GMAIL.COM";

// ==========================================
// 2. CONTROLE DO HEADER & SCROLL
// ==========================================
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ==========================================
// 3. ANIMAÇÕES DE REVELAÇÃO (Intersection Observer)
// ==========================================
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target); // Executa apenas uma vez
    }
  });
}, {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(element => {
  revealOnScroll.observe(element);
});

// ==========================================
// 4. SIMULADOR DE TERMINAL (Signature Element)
// ==========================================
const terminalBody = document.getElementById('terminal-body');
if (terminalBody) {
  const lines = [
    { text: "Initializing IT Office terminal session...", type: "system", delay: 300 },
    { text: "Connecting to server 'aracaju-se.mcinfo.internal'...", type: "system", delay: 600 },
    { text: "Connection established successfully.", type: "success", delay: 200 },
    { text: "Loading service protocols...", type: "system", delay: 400 },
    { text: " > Suporte Técnico & Diagnóstico ... [ONLINE]", type: "accent", delay: 200 },
    { text: " > Consultoria de Infraestrutura ... [ONLINE]", type: "accent", delay: 200 },
    { text: " > Treinamento em Informática   ... [ONLINE]", type: "accent", delay: 200 },
    { text: "Status: Ready for technical operations.", type: "success", delay: 500 },
    { text: "Type message below to start diagnostic briefing:", type: "prompt", delay: 600 }
  ];

  let currentLineIndex = 0;

  function appendTerminalLine(lineObj) {
    const lineDiv = document.createElement('div');
    lineDiv.className = 'terminal-line';
    
    if (lineObj.type === 'system') {
      lineDiv.innerHTML = `<span style="color: var(--text-muted);">$ </span>${lineObj.text}`;
    } else if (lineObj.type === 'success') {
      lineDiv.innerHTML = `<span style="color: var(--secondary);">[OK] </span>${lineObj.text}`;
    } else if (lineObj.type === 'accent') {
      lineDiv.innerHTML = `${lineObj.text}`;
    } else if (lineObj.type === 'prompt') {
      lineDiv.innerHTML = `<span style="color: var(--primary);">> </span>${lineObj.text}<span class="terminal-cursor"></span>`;
    }

    // Se a linha anterior tinha cursor, remove
    const lastCursor = terminalBody.querySelector('.terminal-cursor');
    if (lastCursor) lastCursor.remove();

    terminalBody.appendChild(lineDiv);
    terminalBody.scrollTop = terminalBody.scrollHeight;

    currentLineIndex++;
    if (currentLineIndex < lines.length) {
      setTimeout(() => appendTerminalLine(lines[currentLineIndex]), lines[currentLineIndex].delay);
    }
  }

  // Inicia o terminal com atraso de 1 segundo
  setTimeout(() => appendTerminalLine(lines[0]), 1000);
}

// ==========================================
// 5. BANNER DE COOKIES (LGPD / PRIVACIDADE)
// ==========================================
const cookieBanner = document.getElementById('cookie-banner');
const acceptCookiesBtn = document.getElementById('accept-cookies');
const declineCookiesBtn = document.getElementById('decline-cookies');

if (cookieBanner) {
  // Verifica se o usuário já escolheu
  const cookieChoice = localStorage.getItem('cookie-consent');
  if (cookieChoice) {
    cookieBanner.style.display = 'none';
  }

  acceptCookiesBtn.addEventListener('click', () => {
    localStorage.setItem('cookie-consent', 'accepted');
    cookieBanner.style.animation = 'slideUp 0.3s ease reverse forwards';
    setTimeout(() => cookieBanner.style.display = 'none', 300);
  });

  declineCookiesBtn.addEventListener('click', () => {
    localStorage.setItem('cookie-consent', 'declined');
    cookieBanner.style.animation = 'slideUp 0.3s ease reverse forwards';
    setTimeout(() => cookieBanner.style.display = 'none', 300);
  });
}

// ==========================================
// 6. FORMULÁRIO DE CONTATO & REDIRECIONAMENTO WHATSAPP
// ==========================================
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const nameInput = document.getElementById('form-name');
    const msgInput = document.getElementById('form-message');

    if (!nameInput || !msgInput) return;

    const name = nameInput.value.trim();
    const message = msgInput.value.trim();

    if (name === "" || message === "") {
      alert("Por favor, preencha todos os campos do formulário.");
      return;
    }

    // Formatação da mensagem para o WhatsApp do cliente
    const formattedText = `Olá! Meu nome é ${name}.\n\nSolicitação de contato enviada via site:\n"${message}"`;
    const encodedText = encodeURIComponent(formattedText);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${CLIENT_WHATSAPP}&text=${encodedText}`;

    // Armazena no SessionStorage caso precise recuperar localmente pelo compliance de retenção
    const leadData = {
      name: name,
      message: message,
      timestamp: new Date().toISOString()
    };
    
    // De acordo com os termos de privacidade, explicamos na política que esses dados não são salvos em banco de dados
    // mas sim transferidos diretamente para o terminal do WhatsApp do usuário.
    sessionStorage.setItem('last_lead_meta', JSON.stringify(leadData));

    // Redireciona imediatamente
    window.open(whatsappUrl, '_blank');

    // Reseta o formulário
    contactForm.reset();
  });
}

// Atualizar dinamicamente os links de WhatsApp no HTML caso existam com classes utilitárias
const whatsappBtns = document.querySelectorAll('.whatsapp-link');
whatsappBtns.forEach(btn => {
  btn.href = `https://api.whatsapp.com/send?phone=${CLIENT_WHATSAPP}&text=${encodeURIComponent("Olá! Gostaria de solicitar um atendimento com o escritório de informática.")}`;
  btn.target = "_blank";
});
