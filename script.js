// ============================================
// MASCARAS DE ENTRADA
// ============================================

/**
 * Função para formatar CPF (000.000.000-00)
 */
function formatarCPF(cpf) {
  cpf = cpf.replace(/\D/g, '');
  cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
  cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
  cpf = cpf.replace(/(\d{3})(\d{2})$/, '$1-$2');
  return cpf;
}

/**
 * Função para formatar Telefone ((00) 9 0000-0000)
 */
function formatarTelefone(telefone) {
  telefone = telefone.replace(/\D/g, '');
  if (telefone.length === 11) {
    telefone = telefone.replace(/(\d{2})(\d)/, '($1) $2');
    telefone = telefone.replace(/(\d{4})(\d)/, '$1-$2');
  } else if (telefone.length === 10) {
    telefone = telefone.replace(/(\d{2})(\d)/, '($1) $2');
    telefone = telefone.replace(/(\d{4})(\d)/, '$1-$2');
  }
  return telefone;
}

/**
 * Função para formatar CEP (00000-000)
 */
function formatarCEP(cep) {
  cep = cep.replace(/\D/g, '');
  cep = cep.replace(/(\d{5})(\d)/, '$1-$2');
  return cep;
}

/**
 * Função para validar CPF
 */
function validarCPF(cpf) {
  cpf = cpf.replace(/\D/g, '');

  if (cpf.length !== 11 || /(\d)\1{10}/.test(cpf)) {
    return false;
  }

  let soma = 0;
  let resto;

  for (let i = 1; i <= 9; i++) {
    soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
  }

  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) {
    resto = 0;
  }
  if (resto !== parseInt(cpf.substring(9, 10))) {
    return false;
  }

  soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
  }

  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) {
    resto = 0;
  }
  if (resto !== parseInt(cpf.substring(10, 11))) {
    return false;
  }

  return true;
}

/**
 * Função para validar data
 */
function validarData(data) {
  if (!data) return false;

  const partes = data.split('-');
  if (partes.length !== 3) return false;

  const ano = parseInt(partes[0]);
  const mes = parseInt(partes[1]);
  const dia = parseInt(partes[2]);

  const dataAtual = new Date();
  const dataNascimento = new Date(ano, mes - 1, dia);

  let idade = dataAtual.getFullYear() - dataNascimento.getFullYear();
  const mesAtual = dataAtual.getMonth();
  const mesNascimento = dataNascimento.getMonth();

  if (mesAtual < mesNascimento || (mesAtual === mesNascimento && dataAtual.getDate() < dia)) {
    idade--;
  }

  return idade >= 18 && idade <= 120;
}

// ============================================
// LISTENERS DE FORMATAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', function () {
  const inputCPF = document.getElementById('cpf');
  const inputTelefone = document.getElementById('telefone');
  const inputCEP = document.getElementById('cep');
  const inputData = document.getElementById('dataNascimento');
  const formulario = document.getElementById('formularioSimulacao');
  const menuToggle = document.getElementById('menuToggle');

  // Formatação de CPF
  if (inputCPF) {
    inputCPF.addEventListener('input', function (e) {
      e.target.value = formatarCPF(e.target.value);
    });
  }

  // Formatação de Telefone
  if (inputTelefone) {
    inputTelefone.addEventListener('input', function (e) {
      e.target.value = formatarTelefone(e.target.value);
    });
  }

  // Formatação de CEP
  if (inputCEP) {
    inputCEP.addEventListener('input', function (e) {
      e.target.value = formatarCEP(e.target.value);
    });
  }

  // Submissão do formulário com envio para WhatsApp
  if (formulario) {
    formulario.addEventListener('submit', function (e) {
      e.preventDefault();

      // Coleta dados do formulário
      const nome = document.getElementById('nome').value.trim();
      const cpf = document.getElementById('cpf').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const dataNascimento = document.getElementById('dataNascimento').value;
      const cep = document.getElementById('cep').value.trim();
      const cidade = document.getElementById('cidade').value.trim();
      const estado = document.getElementById('estado').value.trim();

      // Validações
      if (!nome) {
        alert('Por favor, preencha seu nome completo.');
        return;
      }

      if (!validarCPF(cpf)) {
        alert('Por favor, insira um CPF válido.');
        return;
      }

      if (!telefone || telefone.length < 14) {
        alert('Por favor, insira um telefone válido.');
        return;
      }

      if (!validarData(dataNascimento)) {
        alert('Por favor, insira uma data de nascimento válida (mínimo 18 anos).');
        return;
      }

      if (!cep || cep.length < 8) {
        alert('Por favor, insira um CEP válido.');
        return;
      }

      if (!cidade) {
        alert('Por favor, preencha sua cidade.');
        return;
      }

      if (!estado) {
        alert('Por favor, selecione um estado.');
        return;
      }

      // Formata a mensagem para WhatsApp
      const mensagem = `Olá, gostaria de simular um crédito:\n\nNome: ${nome}\nCPF: ${cpf}\nTelefone: ${telefone}\nData de nascimento: ${new Date(dataNascimento).toLocaleDateString('pt-BR')}\nCEP: ${cep}\nCidade: ${cidade}\nEstado: ${estado}`;

      // URL da API WhatsApp (usar número real da empresa)
      const numeroWhatsApp = '5511999999999'; // TROCAR POR NÚMERO REAL
      const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

      // Abre WhatsApp
      window.open(urlWhatsApp, '_blank');

      // Limpa o formulário
      formulario.reset();

      // Exibe mensagem de sucesso
      alert('Seus dados foram enviados! Você será redirecionado para o WhatsApp.');
    });
  }

  // Menu mobile
  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      const navMenu = document.querySelector('.nav-menu');
      navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
      navMenu.style.position = 'absolute';
      navMenu.style.top = '60px';
      navMenu.style.left = '0';
      navMenu.style.right = '0';
      navMenu.style.flexDirection = 'column';
      navMenu.style.gap = '0';
      navMenu.style.backgroundColor = 'var(--color-dark)';
      navMenu.style.padding = '20px 0';
      navMenu.style.borderBottom = '2px solid var(--color-primary)';
    });
  }

  // Fechar menu ao clicar em link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      const navMenu = document.querySelector('.nav-menu');
      if (window.innerWidth <= 768) {
        navMenu.style.display = 'none';
      }
    });
  });

  // Scroll suave para navegação
  smoothScroll();
});

// ============================================
// SCROLL SUAVE
// ============================================

function smoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============================================
// FUNÇÃO DE SCROLL PARA SIMULAÇÃO
// ============================================

function scrollToSimulacao() {
  const simulacao = document.getElementById('simulacao');
  if (simulacao) {
    const headerHeight = document.querySelector('.navbar').offsetHeight;
    const targetPosition = simulacao.offsetTop - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });

    // Focus no primeiro input do formulário
    setTimeout(() => {
      document.getElementById('nome').focus();
    }, 500);
  }
}

// ============================================
// ANIMAÇÕES AO SCROLL
// ============================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.credit-card, .detalhe-item, .depoimento-card').forEach(el => {
    observer.observe(el);
  });
});

// ============================================
// RESPONSIVIDADE DO MENU
// ============================================

window.addEventListener('resize', function () {
  const navMenu = document.querySelector('.nav-menu');
  if (window.innerWidth > 768) {
    navMenu.style.display = 'flex';
    navMenu.style.position = 'static';
    navMenu.style.flexDirection = 'row';
    navMenu.style.gap = '2rem';
  }
});

// ============================================
// DARK MODE E LIGHT MODE (OPCIONAL)
// ============================================

function detectarPreferenciaTema() {
  const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (!prefereEscuro) {
    // Mantém tema claro (padrão)
  } else {
    // Aplicar tema escuro se necessário
  }
}

detectarPreferenciaTema();

// ============================================
// FUNCIONALIDADES EXTRAS
// ============================================

/**
 * Função para rastrear eventos (analytics)
 */
function rastrearEvento(categoria, acao, rotulo) {
  console.log(`Evento: ${categoria} - ${acao} - ${rotulo}`);
  // Aqui você pode integrar com Google Analytics ou similar
}

/**
 * Evento de tracking para botão CTA
 */
document.addEventListener('click', function (e) {
  if (e.target.classList.contains('btn-primary')) {
    rastrearEvento('CTA', 'Click', e.target.textContent);
  }
});

/**
 * Loading do formulário (feedback visual)
 */
function mostrarCarregamento(elemento, mostrar = true) {
  if (mostrar) {
    elemento.disabled = true;
    elemento.textContent = 'Enviando...';
  } else {
    elemento.disabled = false;
    elemento.textContent = 'Enviar no WhatsApp';
  }
}
