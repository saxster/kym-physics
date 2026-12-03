// live/atlas_board_helper.js — Pure-leaf per-volume Byrne board widget registrar for static Kym books.
// Zero Three.js / WebGL coupling: each book defines tiny per-volume static ES widget chunks
// (w_atlas_board_v1.js .. w_atlas_board_v4.js, ~16–30 KB each) staying well inside the 150 KB chunk budget.

/**
 * Registers a lazy per-volume Byrne worked-example & misconception micro-board widget on `Live`.
 * When `Live` opens a `:::board <board-id>` container, mounts the board immediately (single-click UX)
 * with a clean collapse bar and returns `{ destroy() }` matching `live/core.js`'s unmount contract.
 */
export function registerVolumeBoards(Live, widgetName, BOARDS, { mountBoard, subject = 'maths', cssText = '' } = {}) {
  if (!Live || typeof Live.register !== 'function' || typeof mountBoard !== 'function') return;

  function ensureBoardStyles() {
    if (!cssText || typeof document === 'undefined') return;
    if (document.getElementById('kym-atlas-board-css')) return;
    const style = document.createElement('style');
    style.id = 'kym-atlas-board-css';
    style.textContent = cssText;
    document.head.appendChild(style);
  }

  Live.register(widgetName, (figEl, data = {}) => {
    const boardId = String(data.board || data.boardId || data.id || '').trim();
    const spec = BOARDS && boardId ? BOARDS[boardId] : null;
    if (!spec) {
      figEl.textContent = '';
      const msg = document.createElement('p');
      msg.className = 'board-missing';
      msg.textContent = `Interactive board "${boardId || 'unknown'}" could not be found.`;
      figEl.appendChild(msg);
      return { destroy() {} };
    }

    ensureBoardStyles();

    const variant = data.variant || (spec.kind === 'mistake' ? 'micro' : 'full');
    const isMistake = variant === 'micro' || spec.kind === 'mistake';
    const openLabel = data.openLabel || spec.ctaLabel || (isMistake ? 'See why it breaks' : 'Play the board');
    const closeLabel = isMistake ? 'Hide check' : 'Hide the board';

    const wrap = document.createElement('div');
    wrap.className = 'kym-board-disclosure';

    const bar = document.createElement('div');
    bar.className = 'kym-board-disclosure-bar';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'kym-board-toggle';
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.textContent = closeLabel;

    const caption = document.createElement('span');
    caption.className = 'kym-board-disclosure-hint';
    caption.textContent = spec.title || '';

    bar.append(toggleBtn, caption);

    const slot = document.createElement('div');
    slot.className = 'kym-board-stage-slot';
    slot.hidden = false;

    wrap.append(bar, slot);
    figEl.textContent = '';
    figEl.appendChild(wrap);

    let ctrl = null;
    let expanded = false;

    function setExpanded(next) {
      expanded = Boolean(next);
      toggleBtn.setAttribute('aria-expanded', String(expanded));
      toggleBtn.textContent = expanded ? closeLabel : openLabel;
      slot.hidden = !expanded;
      if (expanded && !ctrl) {
        ctrl = mountBoard(slot, spec, {
          subject: data.subject || spec.subject || subject,
          variant,
        });
      } else if (!expanded && ctrl) {
        ctrl.pause?.();
      }
    }

    const onToggle = () => setExpanded(!expanded);
    toggleBtn.addEventListener('click', onToggle);

    // Live.open already required a user click on the figure's live-open trigger — mount immediately
    // unless caller explicitly requests collapsed initial state.
    if (data.collapsed !== true) {
      setExpanded(true);
    }

    return {
      destroy() {
        toggleBtn.removeEventListener('click', onToggle);
        try { ctrl?.destroy?.(); } catch (_) {}
        ctrl = null;
      },
    };
  });
}
