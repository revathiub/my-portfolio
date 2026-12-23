import $ from 'jquery';

const STORAGE_PREFIX = 'revathi_portfolio_v1_';
const PHOTO_STORAGE_KEY = `${STORAGE_PREFIX}profile_photo`;

export function showToast(message: string): void {
  let $toast = $('#app-toast');
  if ($toast.length === 0) {
    $toast = $('<div id="app-toast" class="toast-banner" role="status" aria-live="polite"></div>');
    $('body').append($toast);
  }
  $toast.text(message).addClass('is-visible');
  const existingTimer = $toast.data('timer') as number | undefined;
  if (existingTimer) {
    window.clearTimeout(existingTimer);
  }
  const timer = window.setTimeout(() => {
    $toast.removeClass('is-visible');
  }, 2600);
  $toast.data('timer', timer);
}

export function initNavigation(): void {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  $('.nav-link, .mobile-nav-link').each(function () {
    const href = $(this).attr('href') || '';
    const isHome =
      (currentPath === '' || currentPath === 'index.html') &&
      (href === 'index.html' || href === './' || href === '/');
    const isMatch = href === currentPath || isHome;
    $(this).toggleClass('is-active', isMatch);
  });

  const $toggle = $('#mobile-menu-toggle');
  const $drawer = $('#mobile-nav-drawer');

  $toggle.on('click', () => {
    const isOpen = $drawer.hasClass('is-open');
    $drawer.toggleClass('is-open', !isOpen);
    $toggle.attr('aria-expanded', String(!isOpen));
    $toggle.text(isOpen ? 'Menu' : 'Close');
  });

  $drawer.find('a').on('click', () => {
    $drawer.removeClass('is-open');
    $toggle.attr('aria-expanded', 'false').text('Menu');
  });
}

export function hydrateSavedFields(pageKey: string): void {
  if (pageKey === 'resume') {
    window.localStorage.removeItem(`${STORAGE_PREFIX}resume_phone`);
  }
  if (pageKey === 'biodata') {
    window.localStorage.removeItem(`${STORAGE_PREFIX}biodata_phone`);
  }
  $('[data-editable-key]').each(function () {
    const $el = $(this);
    const key = $el.attr('data-editable-key');
    if (!key) return;
    const saved = window.localStorage.getItem(`${STORAGE_PREFIX}${pageKey}_${key}`);
    if (saved !== null && saved.trim() !== '') {
      const normalized = saved.replace(/Build for Bharat/gi, 'Avishkar');
      $el.text(normalized);
      if ($el.attr('data-sync-mailto') === 'true') {
        $el.attr('href', `mailto:${normalized.trim()}`);
      }
    }
  });
}

export function hydrateSavedProfilePhoto(): void {
  const $img = $('#profile-portrait-img');
  if ($img.length === 0) return;
  const savedPhoto = window.localStorage.getItem(PHOTO_STORAGE_KEY);
  if (savedPhoto) {
    $img.attr('src', savedPhoto);
  }
}

const THEME_STORAGE_KEY = `${STORAGE_PREFIX}theme`;

export function applyTheme(theme: 'light' | 'dark'): void {
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  const $btn = $('#theme-toggle-btn');
  if ($btn.length > 0) {
    $btn.attr('aria-pressed', String(isDark));
    $btn.attr('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    $btn.find('.theme-toggle-label').text(isDark ? 'Light' : 'Dark');
  }
}

export function initThemeToggle(): void {
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    stored = null;
  }
  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme: 'light' | 'dark' =
    stored === 'dark' || stored === 'light' ? stored : prefersDark ? 'dark' : 'light';

  applyTheme(initialTheme);

  $('#theme-toggle-btn').on('click', () => {
    const nextTheme: 'light' | 'dark' = document.documentElement.classList.contains('dark')
      ? 'light'
      : 'dark';
    applyTheme(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  });
}

export function initImageFallbacks(): void {
  $('img[data-fallback-title]').on('error', function () {
    const $img = $(this);
    const title = $img.attr('data-fallback-title') || 'Visual Asset';
    const $parent = $img.parent();
    if ($parent.find('.media-frame-fallback').length > 0) return;
    $img.hide();
    $parent.append(
      `<div class="media-frame-fallback"><span class="font-mono-tabular text-xs mb-2" style="color: var(--accent-burgundy-ink);">Editorial Visual</span><strong class="font-display text-lg">${title}</strong></div>`
    );
  });
}

$(() => {
  initThemeToggle();
  initNavigation();
  initImageFallbacks();
});
