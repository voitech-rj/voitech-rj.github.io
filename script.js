// =================================================================
// MÓDULO: Orquestrador de Interatividade e Comportamento da Interface
// Objetivo: Centralizar a inicialização de componentes visuais, 
//           gerenciar estados de carrosséis de forma reaproveitável,
//           acessibilidade (A11y), modais, navegação suave e telemetria.
// Dependências: Lucide Icons (global window.lucide), Google Tag (gtag)
// Ambiente: Navegadores Web modernos (DOM Level 3 / ES6+)
// =================================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---------------------------------------------------------------
  // 1. INICIALIZAÇÃO DE ESTADO GLOBAL E ATIVOS VISUAIS
  // ---------------------------------------------------------------
  // Restaura o fluxo de rolagem do body caso tenha sido travado por modal prévio
  // e inicializa os ícones SVG vetoriais providos pela biblioteca Lucide.
  // Nota didática: 'lucide.createIcons()' escaneia nós com o atributo
  // 'data-lucide' e substitui por elementos <svg>, exigindo reexecução
  // sempre que nós forem adicionados dinamicamente ou tiverem atributos alterados.
  document.body.style.overflow = '';
  lucide.createIcons();

  // ---------------------------------------------------------------
  // 2. CONTROLE DO MENU RESPONSIVO (DRAWER MOBILE)
  // ---------------------------------------------------------------
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  // =================================================================
  // FUNÇÃO: setMobileMenuState
  // Objetivo: Sincronizar visibilidade do drawer mobile, classe global
  //           no body, atributos ARIA e ícone Lucide sem referência órfã.
  // Entrada: isOpen (boolean) - Estado desejado do menu mobile
  // Retorno: void
  // =================================================================
  function setMobileMenuState(isOpen) {
    if (!menuBtn || !mobileNav) return;

    mobileNav.classList.toggle('active', isOpen);
    document.body.classList.toggle('mobile-menu-open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');

    // Nota didática: Recriar o nó <i> interno antes de 'lucide.createIcons()'
    // impede que a referência anterior fique desconectada (detached DOM node)
    // após a primeira substituição de <i> por <svg>.
    menuBtn.innerHTML = `<i id="menu-icon" data-lucide="${isOpen ? 'x' : 'menu'}"></i>`;
    lucide.createIcons();
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const nextState = !mobileNav.classList.contains('active');
      setMobileMenuState(nextState);
    });
  }

  // ---------------------------------------------------------------
  // 3. NAVEGAÇÃO INTERNA COM ROLAGEM SUAVE (SMOOTH SCROLLING)
  // ---------------------------------------------------------------
  // Intercepta âncoras com 'data-scroll' para proporcionar rolagem com interpolação
  // visual fluida e fechar automaticamente o menu mobile após a seleção.
  document.querySelectorAll('[data-scroll]').forEach(link => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('data-scroll');

      // Retorno ao topo quando alvo for hero banner ou scroll para elemento de destino
      if (targetId === 'hero') {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          event.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }

      // Recolhe o menu mobile se estiver aberto após o clique no link
      if (mobileNav && mobileNav.classList.contains('active')) {
        setMobileMenuState(false);
      }
    });
  });

  // ---------------------------------------------------------------
  // 4. FORMULÁRIO DE CAPTAÇÃO DE LEADS E REDIRECIONAMENTO WHATSAPP
  // ---------------------------------------------------------------
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Coleta e higienização dos campos de entrada
      const firstNameInput = document.getElementById('firstName');
      const lastNameInput = document.getElementById('lastName');
      const firstName = firstNameInput ? firstNameInput.value.trim() : '';
      const lastName = lastNameInput ? lastNameInput.value.trim() : '';
      const equipment = document.getElementById('equipment') ? document.getElementById('equipment').value : '';
      const summary = document.getElementById('summary') ? document.getElementById('summary').value.trim() : '';
      const started = document.getElementById('started') ? document.getElementById('started').value.trim() : '';

      // Validação defensiva com foco imediato no primeiro campo inválido
      // Nota didática: Guiar o foco via elemento.focus() reduz a taxa de abandono (drop-off)
      // ao indicar claramente qual dado obrigatório impediu o envio.
      if (!firstName && firstNameInput) {
        firstNameInput.focus();
        return;
      }
      if (!lastName && lastNameInput) {
        lastNameInput.focus();
        return;
      }

      const fullName = `${firstName} ${lastName}`.trim();

      // Montagem do payload textual da mensagem
      const message = [
        'Olá! Gostaria de solicitar atendimento da Voitechrj.',
        `Nome completo: ${fullName}`,
        `Equipamento: ${equipment}`,
        `O que está acontecendo? ${summary}`,
        `Quando começou? ${started || 'Não informado'}`
      ].join('\n');

      // Disparo de evento de conversão primária para o Google Analytics 4
      // Nota didática: Verificamos o typeof da função global 'gtag' para prevenir
      // exceções de ReferenceError em ambientes com bloqueadores de anúncio (AdBlock).
      if (typeof gtag === 'function') {
        gtag('event', 'generate_lead', {
          event_category: 'Conversão',
          event_label: `WhatsApp - ${equipment}`,
          equipment_type: equipment
        });
      }

      // Codificação URI para garantir integridade de acentos e quebras de linha
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/5521994472406?text=${encodedMessage}`, '_blank');
    });
  }

  // ---------------------------------------------------------------
  // 5. ACORDEÃO DE PERGUNTAS FREQUENTES (FAQ ACCORDION)
  // ---------------------------------------------------------------
  // Implementa comportamento de acordeão exclusivo: apenas um item aberto por vez.
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!questionBtn || !answer) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Fecha todos os nós irmãos para evitar sobrecarga cognitiva visual
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherBtn = otherItem.querySelector('.faq-question');
        const otherAnswer = otherItem.querySelector('.faq-answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });

      // Se o item clicado não estava ativo, abre e calcula a altura dinâmica real
      // Nota didática: O uso de 'scrollHeight' permite transicionar de altura 0 até
      // o tamanho dinâmico exato do conteúdo via CSS transition, superando a
      // limitação de animar a propriedade 'height: auto'.
      if (!isActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  // ---------------------------------------------------------------
  // 6. ACORDEÃO MOBILE DO RODAPÉ (FOOTER ACCORDION)
  // ---------------------------------------------------------------
  // Transforma as colunas do rodapé em gavetas expansíveis em telas < 768px.
  const footerAccordions = document.querySelectorAll('.footer-col-accordion');
  footerAccordions.forEach(col => {
    const btn = col.querySelector('.footer-accordion-btn');
    const content = col.querySelector('.footer-accordion-content');
    if (!btn || !content) return;

    btn.addEventListener('click', () => {
      // Desativa o comportamento de clique quando a tela está em resolução desktop
      if (window.innerWidth >= 768) return;

      const isActive = col.classList.contains('active');

      // Fecha as demais colunas do rodapé
      footerAccordions.forEach(otherCol => {
        if (otherCol !== col) {
          otherCol.classList.remove('active');
          const otherBtn = otherCol.querySelector('.footer-accordion-btn');
          const otherContent = otherCol.querySelector('.footer-accordion-content');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherContent) otherContent.style.maxHeight = null;
        }
      });

      if (!isActive) {
        col.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = `${content.scrollHeight}px`;
      } else {
        col.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        content.style.maxHeight = null;
      }
    });
  });

  // Reseta estados do rodapé ao redimensionar para desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      footerAccordions.forEach(col => {
        col.classList.remove('active');
        const btn = col.querySelector('.footer-accordion-btn');
        const content = col.querySelector('.footer-accordion-content');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (content) content.style.maxHeight = null;
      });
    }
  });

  // ---------------------------------------------------------------
  // 7. SISTEMA DECLARATIVO DE DIÁLOGOS MODAIS
  // ---------------------------------------------------------------
  const closeBtns = document.querySelectorAll('.modal-close');

  // =================================================================
  // FUNÇÃO: openModal
  // Objetivo: Exibir a janela modal, travar o scroll da página e posicionar foco
  // Entrada: modal (HTMLElement) - Nó DOM correspondente ao container do modal
  // Retorno: void
  // =================================================================
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
    // Previne a rolagem da página de fundo (scroll locking)
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
    lucide.createIcons();
  }

  // =================================================================
  // FUNÇÃO: closeModal
  // Objetivo: Ocultar o modal ativo e restabelecer a rolagem natural da página
  // Entrada: modal (HTMLElement) - Nó DOM do modal a ser encerrado
  // Retorno: void
  // =================================================================
  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Despacho declarativo de abertura via atributo [data-modal]
  // Nota didática: Elimina acoplamento manual mapeando dinamicamente
  // 'data-modal="xyz"' para o elemento '#xyz-modal'.
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modalType = btn.getAttribute('data-modal');
      const targetModal = document.getElementById(`${modalType}-modal`);
      if (targetModal) openModal(targetModal);
    });
  });

  // Botões de fechar internos
  closeBtns.forEach(btn => {
    btn.addEventListener('click', e => {
      closeModal(e.target.closest('.modal-overlay'));
    });
  });

  // Fechamento ao clicar fora da caixa de conteúdo (backdrop)
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal(overlay);
    });
  });

  // Fechamento unificado via tecla universal Escape (acessibilidade teclado)
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(modal => closeModal(modal));
    }
  });

  // ---------------------------------------------------------------
  // 8. OBSERVADOR DE ENTRADA NA TELA (INTERSECTION OBSERVER - REVEAL)
  // ---------------------------------------------------------------
  // Aplica classes de transição conforme os elementos entram na viewport do usuário.
  // Nota didática: O IntersectionObserver opera de maneira assíncrona fora da thread
  // principal de renderização, evitando o gargalo de desempenho (layout thrashing)
  // que ocorreria ao ouvir o evento 'scroll' diretamente com 'getBoundingClientRect'.
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Deixa de observar após a primeira animação
      }
    });
  }, { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.1 });

  document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right').forEach(el => observer.observe(el));

  // ---------------------------------------------------------------
  // 8.1 OBSERVADOR DE TRANSIÇÃO ENTRE SEÇÕES (INTERACTIVE SEAM BRIDGES)
  // ---------------------------------------------------------------
  // Ativa a expansão da linha de luz institucional no topo de cada seção
  // conforme o usuário atravessa a fronteira durante a rolagem.
  // Nota didática: Diferente do reveal único acima, este observador alterna
  // a classe '.seam-active' dinamicamente (toggle) para responder tanto na
  // descida quanto na subida da página sem custo de layout.
  const seamTargets = document.querySelectorAll(
    '#services, #features, #social-proof, #contact-faq, #site-footer'
  );
  if (seamTargets.length) {
    const seamObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        entry.target.classList.toggle('seam-active', entry.isIntersecting);
      });
    }, { root: null, rootMargin: '0px 0px -12% 0px', threshold: 0.05 });

    seamTargets.forEach(section => seamObserver.observe(section));
  }

  // ---------------------------------------------------------------
  // 9. CARROSSEL DO BANNER HERO (TRANSIÇÃO QUADRIDIRECIONAL CÍCLICA)
  // ---------------------------------------------------------------
  const bannerSlides = document.querySelectorAll('.hero-banner-slide');
  const bannerVisual = document.querySelector('.hero-banner-visual');
  let currentBannerIdx = 0;
  let currentDirIdx = 0;
  let bannerTimer = null;

  // Sequência cíclica de 4 direções:
  // 1. De cima para baixo | 2. Da esquerda para a direita
  // 3. De baixo para cima | 4. Da direita para a esquerda
  const directions = [
    { inClass: 'slide-in-down', outClass: 'slide-out-down' },
    { inClass: 'slide-in-right', outClass: 'slide-out-right' },
    { inClass: 'slide-in-up', outClass: 'slide-out-up' },
    { inClass: 'slide-in-left', outClass: 'slide-out-left' }
  ];

  const allDirClasses = [
    'slide-in-down', 'slide-out-down',
    'slide-in-right', 'slide-out-right',
    'slide-in-up', 'slide-out-up',
    'slide-in-left', 'slide-out-left'
  ];

  // =================================================================
  // FUNÇÃO: updateBannerSlide
  // Objetivo: Alternar para o próximo slide aplicando animação direcional
  // Entrada: Nenhuma (opera sobre variáveis de escopo léxico)
  // Retorno: void
  // =================================================================
  function updateBannerSlide() {
    if (!bannerSlides.length || bannerSlides.length < 2) return;
    const prevIdx = currentBannerIdx;
    currentBannerIdx = (currentBannerIdx + 1) % bannerSlides.length;

    const dir = directions[currentDirIdx];
    currentDirIdx = (currentDirIdx + 1) % directions.length;

    const prevSlide = bannerSlides[prevIdx];
    const nextSlide = bannerSlides[currentBannerIdx];

    // Remove classes de transições prévias
    prevSlide.classList.remove('active', ...allDirClasses);
    nextSlide.classList.remove('active', ...allDirClasses);

    // Nota didática: A leitura de 'offsetWidth' força intencionalmente um reflow
    // síncrono no motor do browser, permitindo reiniciar transições CSS
    // no mesmo ciclo de execução sem race condition visual.
    void nextSlide.offsetWidth;

    // Aplica a nova direção da animação
    prevSlide.classList.add(dir.outClass);
    nextSlide.classList.add('active', dir.inClass);
  }

  // =================================================================
  // FUNÇÃO: startBannerAutoPlay
  // Objetivo: Iniciar o temporizador cíclico de 5 segundos do hero banner
  // Entrada: Nenhuma
  // Retorno: void
  // =================================================================
  function startBannerAutoPlay() {
    stopBannerAutoPlay();
    if (bannerSlides.length > 1) {
      bannerTimer = setInterval(() => {
        updateBannerSlide();
      }, 5000);
    }
  }

  // =================================================================
  // FUNÇÃO: stopBannerAutoPlay
  // Objetivo: Pausar o ciclo de autoplay do hero banner (ex: ao passar o mouse)
  // Entrada: Nenhuma
  // Retorno: void
  // =================================================================
  function stopBannerAutoPlay() {
    if (bannerTimer) {
      clearInterval(bannerTimer);
      bannerTimer = null;
    }
  }

  startBannerAutoPlay();

  if (bannerVisual) {
    bannerVisual.addEventListener('mouseenter', stopBannerAutoPlay);
    bannerVisual.addEventListener('mouseleave', startBannerAutoPlay);
  }

  // ---------------------------------------------------------------
  // 10. FÁBRICA GENÉRICA DE CARROSSÉIS PAGINADOS
  // ---------------------------------------------------------------
  // =================================================================
  // FUNÇÃO: createPaginatedCarousel
  // Objetivo: Orquestrar carrosséis paginados (páginas em grade, dots,
  //           navegação anterior/próxima e ciclo de autoplay com pausa no hover).
  // Entrada: config (Object) - Configuração de nós DOM e intervalo:
  //          - pagesSelector (string): Seletor das páginas
  //          - dotsSelector (string): Seletor dos botões de indicadores
  //          - prevBtnId (string): ID do botão de voltar
  //          - nextBtnId (string): ID do botão de avançar
  //          - wrapperId (string): ID do container para controle de hover
  //          - interval (number) [opcional, padrão 5000ms]
  //          - disableBelowWidth (number) [opcional, desativa paginação JS em swipe nativo mobile]
  // Retorno: Object { showPage, startAutoPlay, stopAutoPlay } ou null
  // =================================================================
  function createPaginatedCarousel({
    pagesSelector,
    dotsSelector,
    prevBtnId,
    nextBtnId,
    wrapperId,
    interval = 5000,
    disableBelowWidth = 0
  }) {
    const pages = document.querySelectorAll(pagesSelector);
    const dots = document.querySelectorAll(dotsSelector);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    const wrapper = document.getElementById(wrapperId);

    if (!pages.length) return null;

    let currentPage = 0;
    let timer = null;

    const isNativeMobileMode = () => disableBelowWidth > 0 && window.innerWidth <= disableBelowWidth;

    function showPage(pageIndex) {
      if (isNativeMobileMode()) return;

      // Nota didática: A operação modular '(index + length) % length' garante
      // que números negativos ou superiores ao limite façam o wrap-around cíclico perfeito.
      currentPage = (pageIndex + pages.length) % pages.length;

      pages.forEach((page, idx) => {
        page.classList.toggle('active', idx === currentPage);
      });

      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentPage);
      });

      lucide.createIcons();
    }

    function startAutoPlay() {
      stopAutoPlay();
      if (pages.length > 1 && !isNativeMobileMode()) {
        timer = setInterval(() => {
          showPage(currentPage + 1);
        }, interval);
      }
    }

    function stopAutoPlay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    startAutoPlay();

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showPage(currentPage - 1);
        startAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showPage(currentPage + 1);
        startAutoPlay();
      });
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const pageIdx = parseInt(dot.getAttribute('data-page'), 10);
        if (!isNaN(pageIdx)) {
          showPage(pageIdx);
          startAutoPlay();
        }
      });
    });

    if (wrapper) {
      wrapper.addEventListener('mouseenter', stopAutoPlay);
      wrapper.addEventListener('mouseleave', startAutoPlay);
    }

    return { showPage, startAutoPlay, stopAutoPlay };
  }

  // Instanciação do carrossel paginado de Serviços (desktop >= 768px; swipe nativo no mobile)
  createPaginatedCarousel({
    pagesSelector: '.services-page',
    dotsSelector: '.services-dot',
    prevBtnId: 'services-prev-btn',
    nextBtnId: 'services-next-btn',
    wrapperId: 'services-carousel',
    disableBelowWidth: 767
  });

  // ---------------------------------------------------------------
  // 10.1 ARRASTO HORIZONTAL COM MOUSE NAS AVALIAÇÕES (DESKTOP)
  // ---------------------------------------------------------------
  // =================================================================
  // FUNÇÃO: initHorizontalDragScroll
  // Objetivo: Permitir arrasto horizontal com clique-e-arraste do mouse
  //           em trilhas com 'overflow-x: auto' no desktop sem disparar
  //           cliques acidentais nos cards de avaliação clicáveis (<a href>).
  // Entrada: selector (string) - Seletor CSS do container rolável
  // Retorno: void
  // =================================================================
  function initHorizontalDragScroll(selector) {
    // 1. Validação de existência do container rolável
    const track = document.querySelector(selector);
    if (!track) return;

    // 2. Estado interno de arrasto e limiar de diferenciação clique vs drag
    const DRAG_THRESHOLD_PX = 6;
    let isDown = false;
    let hasDragged = false;
    let suppressNextClick = false;
    let startX = 0;
    let startScrollLeft = 0;

    // Nota didática: Desabilita o arrasto nativo de âncoras ('dragstart') para
    // evitar que o browser arraste uma miniatura fantasma do link <a> em vez de
    // deslizar a trilha horizontal.
    track.addEventListener('dragstart', (event) => {
      event.preventDefault();
    });

    // 3. Início do gesto de mouse (sem ativar '.is-dragging' antes do limiar)
    track.addEventListener('mousedown', (event) => {
      if (event.button !== 0) return;
      isDown = true;
      hasDragged = false;
      startX = event.pageX - track.offsetLeft;
      startScrollLeft = track.scrollLeft;
    });

    // 4. Encerramento do gesto e bloqueio de clique residual pós-arrasto
    const stopDragging = () => {
      if (!isDown) return;
      isDown = false;
      track.classList.remove('is-dragging');
      if (hasDragged) {
        suppressNextClick = true;
        window.setTimeout(() => {
          suppressNextClick = false;
        }, 0);
      }
      hasDragged = false;
    };

    track.addEventListener('mouseleave', stopDragging);
    window.addEventListener('mouseup', stopDragging);

    // 5. Deslocamento horizontal com proteção contra clique acidental
    // Nota didática: Multiplicador 1.25 suaviza a resposta do arraste em
    // mouses convencionais sem perder precisão ao soltar no scroll-snap.
    track.addEventListener('mousemove', (event) => {
      if (!isDown) return;
      const x = event.pageX - track.offsetLeft;
      const deltaX = x - startX;
      if (!hasDragged && Math.abs(deltaX) > DRAG_THRESHOLD_PX) {
        hasDragged = true;
        track.classList.add('is-dragging');
      }
      if (!hasDragged) return;
      event.preventDefault();
      track.scrollLeft = startScrollLeft - deltaX * 1.25;
    });

    // 6. Interceptação em fase de captura caso o gesto tenha sido arrasto
    track.addEventListener('click', (event) => {
      if (!suppressNextClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressNextClick = false;
    }, true);
  }

  initHorizontalDragScroll('#testimonials-carousel .testimonials-slider');

  // ---------------------------------------------------------------
  // 10.2 PAGINAÇÃO POR BOLINHAS NAS AVALIAÇÕES (DESKTOP)
  // ---------------------------------------------------------------
  // =================================================================
  // FUNÇÃO: initTestimonialsDots
  // Objetivo: Sincronizar os indicadores de página (.testimonials-dot)
  //           com a rolagem horizontal da trilha .testimonials-slider.
  // Entrada: nenhuma
  // Retorno: void
  // =================================================================
  function initTestimonialsDots() {
    const slider = document.querySelector('.testimonials-slider');
    const dots = document.querySelectorAll('.testimonials-dot');
    if (!slider || !dots.length) return;

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const page = Number(dot.dataset.page || 0);
        slider.scrollTo({
          left: page * slider.clientWidth,
          behavior: 'smooth'
        });
      });
    });

    let rafId = null;
    slider.addEventListener('scroll', () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const pageWidth = slider.clientWidth || 1;
        const activeIndex = Math.min(
          dots.length - 1,
          Math.max(0, Math.round(slider.scrollLeft / pageWidth))
        );
        dots.forEach((d, idx) => d.classList.toggle('active', idx === activeIndex));
      });
    }, { passive: true });
  }

  initTestimonialsDots();

  // ---------------------------------------------------------------
  // 11. PRÉ-PREENCHIMENTO DO FORMULÁRIO VIA CARDS DE SERVIÇO
  // ---------------------------------------------------------------
  // Ao clicar em um serviço, preenche os campos do formulário e faz scroll suave
  const serviceCards = document.querySelectorAll('.service-card-clean');
  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      const serviceName = card.getAttribute('data-service');
      const equipment = card.getAttribute('data-equipment');
      const summaryTextarea = document.getElementById('summary');
      const equipmentSelect = document.getElementById('equipment');
      const bookingSection = document.getElementById('booking');

      if (serviceName && summaryTextarea) {
        summaryTextarea.value = `Olá! Gostaria de solicitar o serviço de ${serviceName}.`;
      }

      if (equipment && equipmentSelect) {
        equipmentSelect.value = equipment;
      }

      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          if (summaryTextarea) {
            summaryTextarea.focus();
            summaryTextarea.classList.add('highlight-field');
            setTimeout(() => {
              summaryTextarea.classList.remove('highlight-field');
            }, 2000);
          }
        }, 600);
      }
    });
  });

  // ---------------------------------------------------------------
  // 12. BOTÃO VOLTAR AO TOPO COM DEBOUNCING VIA REQUESTANIMATIONFRAME
  // ---------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    let isScrollTicking = false;

    // =================================================================
    // FUNÇÃO: checkBackToTop
    // Objetivo: Avaliar o deslocamento vertical e exibir/ocultar o botão
    // Entrada: Nenhuma
    // Retorno: void
    // =================================================================
    const checkBackToTop = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      backToTopBtn.classList.toggle('visible', scrollY > 200);
      isScrollTicking = false;
    };

    // =================================================================
    // FUNÇÃO: onScroll
    // Objetivo: Escalonar a checagem no próximo frame de renderização do display
    // Entrada: Nenhuma
    // Retorno: void
    // =================================================================
    // Nota didática: 'window.requestAnimationFrame' garante que a leitura de
    // scrollTop só ocorra uma única vez por quadro de exibição (60Hz/120Hz),
    // eliminando engasgos (jank) no processo de scroll.
    const onScroll = () => {
      if (!isScrollTicking) {
        window.requestAnimationFrame(checkBackToTop);
        isScrollTicking = true;
      }
    };

    // Nota didática: O modificador '{ passive: true }' instrui o motor do
    // browser a nunca chamar 'preventDefault()', permitindo scroll suave e fluido.
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    checkBackToTop();

    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------------------------------------------------------------
  // 13. TELEMETRIA E TELEMEDIÇÃO DE EVENTOS (GOOGLE ANALYTICS 4)
  // ---------------------------------------------------------------
  if (typeof gtag === 'function') {
    // Rastreia cliques nos botões de Chamada para Ação (CTAs principais)
    document.querySelectorAll('.btn-hero-banner-cta, .nav-cta').forEach(btn => {
      btn.addEventListener('click', () => {
        gtag('event', 'cta_click', {
          event_category: 'Engajamento',
          event_label: btn.textContent.trim()
        });
      });
    });

    // Rastreia saídas para links externos (redes sociais e avaliações Google)
    document.querySelectorAll('.footer-social-btn, a.testimonial-card-premium').forEach(link => {
      link.addEventListener('click', () => {
        gtag('event', 'outbound_click', {
          event_category: 'Links Externos',
          event_label: link.getAttribute('href') || link.getAttribute('aria-label')
        });
      });
    });
  }
});
