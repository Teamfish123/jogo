// Mobile menu toggle (simples)
    const menuBtn = document.getElementById('menuBtn');
    menuBtn && menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      alert('Navegação: use os links na página'); // menu simples no exemplo
    });

    // Quiz simples (3 alternativas)
    const quiz = {
      q: "Qual a ação mais eficiente para evitar que o Aedes se reproduza?",
      options: [
        {text: "Aplicar inseticida nas casas todos os dias", ok:false},
        {text: "Eliminar recipientes com água parada", ok:true},
        {text: "Acender velas repelentes em todos os cômodos", ok:false}
      ]
    };
    const qText = document.getElementById('qText');
    const qButtons = document.getElementById('qButtons');
    const qResult = document.getElementById('qResult');
    function renderQuiz(){
      qText.textContent = quiz.q;
      qButtons.innerHTML = '';
      quiz.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.textContent = opt.text;
        btn.onclick = () => {
          btn.classList.add(opt.ok ? 'correct' : 'wrong');
          qResult.textContent = opt.ok ? '✔️ Correto — eliminar água parada é a melhor ação.' : '❌ Essa não é a medida mais eficaz.';
          // desativa todos
          Array.from(qButtons.children).forEach(b=>b.disabled=true);
        };
        qButtons.appendChild(btn);
      });
    }
    renderQuiz();

    // Top link show/hide
    const topLink = document.getElementById('topLink');
    window.addEventListener('scroll', () => {
      if(window.scrollY > 300) topLink.classList.add('show');
      else topLink.classList.remove('show');
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', (e)=>{
        const target = document.querySelector(a.getAttribute('href'));
        if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
      });
    });