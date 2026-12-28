// Header background on scroll, and the feature story that steps as you scroll.
const swap = (el, on, active, inactive) => {
  el.classList.remove(...(on ? inactive : active).split(' '));
  el.classList.add(...(on ? active : inactive).split(' '));
};

const header = document.querySelector('header');
const onHeader = () => swap(header, scrollY > 24, 'bg-jl-bg/85 shadow-[0_1px_0_rgba(17,17,19,0.08)] backdrop-blur-md', 'bg-transparent');

const tones = {
  lime: { bg: '#D4FF3A', text: '#0B0B0C', glow: 'rgba(255,255,255,0.55)' },
  ink: { bg: '#111113', text: '#F4F4F5', glow: 'rgba(212,255,58,0.22)' },
  pale: { bg: '#EEFFB8', text: '#111113', glow: 'rgba(212,255,58,0.7)' },
  olive: { bg: '#1F2A06', text: '#F4F4F5', glow: 'rgba(212,255,58,0.25)' },
};
const order = ['lime', 'ink', 'pale', 'olive'];
const story = document.querySelector('[data-story]');
const stage = story?.firstElementChild;
const parts = kind => [...story.querySelectorAll(`[data-${kind}]`)];
let current = 0;

function show(step) {
  current = step;
  const tone = tones[order[step % 4]];
  stage.style.background = tone.bg;
  stage.style.color = tone.text;
  stage.firstElementChild.style.background = `radial-gradient(circle, ${tone.glow} 0%, rgba(0,0,0,0) 65%)`;
  parts('dot').forEach((el, i) => Object.assign(el.style, { height: i === step ? '28px' : '8px', background: tone.text, opacity: i === step ? 0.9 : 0.25 }));
  parts('copy').forEach((el, i) => {
    el.setAttribute('aria-hidden', i !== step);
    swap(el, i === step, 'translate-y-0 opacity-100', 'pointer-events-none translate-y-6 opacity-0');
  });
  parts('screen').forEach((el, i) => swap(el, i === step, 'scale-100 opacity-100', 'scale-[1.03] opacity-0'));
  parts('sticker').forEach(el => swap(el, +el.dataset.sticker === step, 'translate-y-0 scale-100 opacity-100 delay-150', 'pointer-events-none translate-y-4 scale-90 opacity-0'));
}

function onStory() {
  const box = story.getBoundingClientRect();
  const range = box.height - innerHeight;
  const progress = range > 0 ? Math.min(Math.max(-box.top / range, 0), 0.9999) : 0;
  const step = Math.floor(progress * parts('copy').length);
  if (step !== current) show(step);
}

let frame = 0;
const update = () => { frame ||= requestAnimationFrame(() => { frame = 0; if (header) onHeader(); if (story) onStory(); }); };
addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
update();

// Structured logs to PostHog Logs. Only these purpose-written lines are exported; no-op until posthog-js has loaded.
const log = (level, body, attributes) => { try { window.posthog?.logger?.[level]?.(body, attributes); } catch {} };

// Waitlist forms. Both show the confirmation once either one succeeds.
const forms = [...document.querySelectorAll('[data-waitlist]')];
for (const form of forms) {
  const status = form.querySelector('.wl-status');
  const button = form.querySelector('button');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    button.disabled = true;
    try {
      const response = await fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form)) });
      if (!response.ok) throw response.status;
      window.posthog?.capture('waitlist_joined', { source: form.querySelector('[name=source]')?.value });
      log('info', 'waitlist signup succeeded', { source: form.querySelector('[name=source]')?.value });
      for (const other of forms) {
        other.dataset.done = '';
        const message = other.querySelector('.wl-status');
        message.dataset.state = 'done';
        message.textContent = 'You’re on the list. Good human! 🐾';
      }
    } catch (error) {
      window.posthog?.capture('waitlist_submit_failed', { source: form.querySelector('[name=source]')?.value, status: typeof error === 'number' ? error : 'network' });
      log('error', 'waitlist signup failed', { source: form.querySelector('[name=source]')?.value, status: typeof error === 'number' ? error : 'network' });
      status.dataset.state = 'error';
      status.textContent = error === 400 ? 'That email doesn’t look right. Check it and try again.' : 'That didn’t go through. Please try again in a minute.';
    } finally {
      button.disabled = false;
    }
  });
}
for (const link of document.querySelectorAll('a[href="#waitlist"]'))
  link.addEventListener('click', event => {
    window.posthog?.capture('waitlist_cta_clicked', { cta_label: link.getAttribute('aria-label') || link.textContent.replace(/\s+/g, ' ').trim() });
    event.preventDefault();
    document.querySelector('#waitlist').scrollIntoView({ block: 'center' });
    document.querySelector('#email-footer').focus({ preventScroll: true });
  });

// Contact, feedback and skill-suggestion mailto links.
for (const link of document.querySelectorAll('a[href^="mailto:"]'))
  link.addEventListener('click', () => {
    const subject = new URL(link.href).searchParams.get('subject');
    window.posthog?.capture('contact_link_clicked', {
      link_type: subject === 'Feedback' ? 'feedback' : subject === 'Skill suggestion' ? 'skill_suggestion' : 'contact',
      location: link.closest('header') ? 'header' : link.closest('footer') ? 'footer' : 'page',
    });
  });
