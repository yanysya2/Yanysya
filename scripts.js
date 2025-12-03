// Simple interactive behavior
document.addEventListener('DOMContentLoaded', ()=>{
  const forms = document.querySelectorAll('#contactForm');
  forms.forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const msg = document.getElementById('message').value;
      document.getElementById('formMsg').textContent = `Дякуємо, ${name}! Повідомлення отримано.`;
      f.reset();
    });
  });

  function toggleTheme(){
    const root = document.documentElement;
    if(root.style.getPropertyValue('--bg') === '#0f172a'){
      root.style.setProperty('--bg','#f7fafc');
      root.style.setProperty('--card','#ffffff');
      root.style.setProperty('--text','#0b1220');
      root.style.setProperty('--muted','#475569');
      root.style.setProperty('--accent','#7c3aed');
      root.style.setProperty('--glass','rgba(11,17,32,0.04)');
    } else {
      root.style.setProperty('--bg','#0f172a');
      root.style.setProperty('--card','#0b1220');
      root.style.setProperty('--text','#e6eef8');
      root.style.setProperty('--muted','#94a3b8');
      root.style.setProperty('--glass','rgba(255,255,255,0.03)');
    }
  }

  document.querySelectorAll('#themeToggle, #themeToggle2, #themeToggle3').forEach(b => b && b.addEventListener('click', toggleTheme));
});