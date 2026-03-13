function sendMessage() {
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const content = document.getElementById('content').value.trim();

  if (!name || !email || !subject || !content) {
    alert('Please fill in all fields.');
    return;
  }

  // Clear fields
  ['name', 'email', 'subject', 'content'].forEach(id => {
    document.getElementById(id).value = '';
  });

  // Inject animation styles once
  if (!document.getElementById('popup-styles')) {
    const style = document.createElement('style');
    style.id = 'popup-styles';
    style.textContent = `
      @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
      @keyframes popUp  { from { opacity:0; transform:scale(0.7) } to { opacity:1; transform:scale(1) } }
    `;
    document.head.appendChild(style);
  }

  // Create overlay
  const overlay = document.createElement('div');
  overlay.classList.add('popup-overlay');
  overlay.style.cssText = `
    position: fixed; inset: 0; background: rgba(0,0,0,0.6);
    display: flex; align-items: center; justify-content: center;
    z-index: 9999; animation: fadeIn 0.3s ease;
  `;

  overlay.innerHTML = `
    <div style="
      background: #1e1b2e; border: 1px solid #7c3aed;
      border-radius: 16px; padding: 2.5rem 2rem;
      max-width: 380px; width: 90%; text-align: center;
      animation: popUp 0.4s cubic-bezier(0.34,1.56,0.64,1);
      box-shadow: 0 0 40px rgba(124,58,237,0.3);
    ">
      <div style="font-size: 3rem; margin-bottom: 1rem;">✅</div>
      <h2 style="color: #a855f7; font-size: 1.4rem; margin-bottom: 0.5rem; font-family: inherit;">
        Message Sent!
      </h2>
      <p style="color: #ccc; font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.5;">
        Thanks <strong style="color:#fff;">${name}</strong>! I'll get back to you as soon as possible. 🚀
      </p>
      <button onclick="document.querySelector('.popup-overlay').remove()" style="
        background: #7c3aed; color: #fff; border: none;
        padding: 0.7rem 2rem; border-radius: 8px;
        font-size: 0.95rem; cursor: pointer;
      ">Close</button>
    </div>
  `;

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });

  document.body.appendChild(overlay);
}