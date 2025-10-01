document.addEventListener('DOMContentLoaded', () => {
    const btnSobre = document.getElementById('btn-revelar-sobre');
    const btnProgramacao = document.getElementById('btn-revelar-programacao');
    
    const secaoSobre = document.getElementById('secao-sobre-evento');
    const secaoProgramacao = document.getElementById('secao-programacao');

    const todasSecoes = document.querySelectorAll('.secao-revelavel');
    
    function toggleSection(secaoAlvo) {
        
        const estaVisivel = secaoAlvo.classList.contains('visivel');

        todasSecoes.forEach(secao => {
            if (secao !== secaoAlvo) {
                secao.classList.remove('visivel');
                secao.classList.add('oculta');
            }
        });

        if (estaVisivel) {
            secaoAlvo.classList.remove('visivel');
            secaoAlvo.classList.add('oculta');
        } else {
            secaoAlvo.classList.remove('oculta');
            secaoAlvo.classList.add('visivel');
            
            secaoAlvo.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    
    if (btnSobre && secaoSobre) {
        btnSobre.addEventListener('click', function(e) {
            e.preventDefault();
            toggleSection(secaoSobre);
        });
    }

    if (btnProgramacao && secaoProgramacao) {
        btnProgramacao.addEventListener('click', function(e) {
            e.preventDefault();
            toggleSection(secaoProgramacao);
        });
    }
});