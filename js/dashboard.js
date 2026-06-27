// ============== Havencrest — dashboard.js ==============
(function () {
  // ---------- Sidebar view switching ----------
  const navItems = document.querySelectorAll('.dash-nav-item');
  const views = document.querySelectorAll('.dash-view');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = item.dataset.view;
      if (!targetView) return;

      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      const target = document.getElementById('view-' + targetView);
      if (target) {
        views.forEach(v => v.classList.remove('active'));
        target.classList.add('active');
      } else {
        // Graceful fallback: show overview if requested view doesn't exist yet
        const overview = document.getElementById('view-overview');
        if (overview) {
          views.forEach(v => v.classList.remove('active'));
          overview.classList.add('active');
          // Drop a small toast-style note
          flash(`The "${targetView}" panel will live here. Showing overview for now.`);
        }
      }

      // Close mobile sidebar after pick
      const side = document.querySelector('.dash-side');
      if (side) side.classList.remove('open');
    });
  });

  // ---------- Mobile sidebar toggle ----------
  const sideToggle = document.getElementById('sideToggle');
  const side = document.querySelector('.dash-side');
  if (sideToggle && side) {
    sideToggle.addEventListener('click', () => side.classList.toggle('open'));
  }

  // ---------- Search ----------
  const search = document.getElementById('dashSearch');
  if (search) {
    search.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && search.value.trim()) {
        flash(`Searching for "${search.value.trim()}"…`);
        search.value = '';
      }
    });
  }

  // ---------- Notification bell ----------
  const bell = document.querySelector('.dash-bell');
  if (bell) {
    bell.addEventListener('click', () => flash('3 unread notifications'));
  }

  // ---------- Quick toast ----------
  let toastTimer;
  function flash(msg) {
    let toast = document.getElementById('dashToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'dashToast';
      toast.style.cssText = `
        position: fixed;
        bottom: 28px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        background: var(--ink, #1a1815);
        color: white;
        padding: 12px 22px;
        border-radius: 999px;
        font-family: var(--mono, monospace);
        font-size: 11px;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        opacity: 0;
        transition: all 0.3s;
        z-index: 1000;
        box-shadow: 0 12px 30px rgba(0,0,0,0.2);
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, 2400);
  }
})();
