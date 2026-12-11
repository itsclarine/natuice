/**
 * NATUICE SANTA TEREZINHA - PIRACICABA
 * Script leve para controle de menu mobile, navegação ativa e links centralizados.
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. CONFIGURAÇÃO CENTRALIZADA DE LINKS REAIS (FÁCIL MANUTENÇÃO)
     Basta colar aqui os links oficiais quando disponíveis que todos os botões
     da página serão atualizados automaticamente.
     ======================================================================== */
  const SITE_CONFIG = {
    // Link externo do Google Maps ("Como chegar")
    googleMapsUrl: 'https://www.google.com.br/maps/place/R.+Dona+Antonia,+65+-+Santa+Terezinha,+Piracicaba+-+SP,+13400-049/@-22.6783079,-47.684599,17z/data=!3m1!4b1!4m6!3m5!1s0x94c633842bef393d:0xd0796e4e85758ed2!8m2!3d-22.678308!4d-47.6797227!16s%2Fg%2F11rp3ryp13?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D',

    // Link de incorporação (Embed) do Google Maps para o iframe
    googleMapsEmbedUrl: 'https://www.google.com/maps?q=Santa+Terezinha,+Piracicaba+-+SP&output=embed',

    // Link oficial do Instagram da Natuice Santa Terezinha
    instagramUrl: 'https://www.instagram.com/natuice_santaterezinha?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw=='
  };

  // Aplica os links configurados em todos os botões correspondentes
  document.querySelectorAll('[data-maps-link]').forEach((link) => {
    link.setAttribute('href', SITE_CONFIG.googleMapsUrl);
  });

  document.querySelectorAll('[data-instagram-link]').forEach((link) => {
    link.setAttribute('href', SITE_CONFIG.instagramUrl);
  });

  const mapIframe = document.getElementById('google-maps-iframe');
  if (mapIframe && SITE_CONFIG.googleMapsEmbedUrl) {
    mapIframe.setAttribute('src', SITE_CONFIG.googleMapsEmbedUrl);
  }

  /* ========================================================================
     2. MENU HAMBÚRGUER MOBILE
     ======================================================================== */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMobileMenu(forceClose = false) {
    const isCurrentlyOpen = mainNav.classList.contains('is-open');
    const shouldOpen = forceClose ? false : !isCurrentlyOpen;

    mainNav.classList.toggle('is-open', shouldOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(shouldOpen));
    hamburgerBtn.setAttribute(
      'aria-label',
      shouldOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
  }

  if (hamburgerBtn && mainNav) {
    hamburgerBtn.addEventListener('click', () => toggleMobileMenu());

    // Fecha o menu ao clicar em qualquer link de seção no mobile
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992) {
          toggleMobileMenu(true);
        }
      });
    });

    // Fecha o menu ao pressionar a tecla ESC
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
        toggleMobileMenu(true);
        hamburgerBtn.focus();
      }
    });

    // Fecha o menu caso a tela seja redimensionada para desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 992 && mainNav.classList.contains('is-open')) {
        toggleMobileMenu(true);
      }
    });
  }

  /* ========================================================================
     3. DESTAQUE DO LINK ATIVO NO MENU CONFORME A ROLAGEM
     ======================================================================== */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNavOnScroll() {
    const scrollPosition = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavOnScroll, { passive: true });
});