document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope');
    const btnConfirm = document.getElementById('btn-confirm');
    const modal = document.getElementById('modal');
    const btnClose = document.getElementById('btn-close');
    const btnWhatsApp = document.getElementById('btn-send-whatsapp');
    const guestNameInput = document.getElementById('guest-name');
    const btnGifts = document.getElementById('btn-gifts');
    const modalGifts = document.getElementById('modal-gifts');
    const btnCloseGifts = document.getElementById('btn-close-gifts');
    // Elementos de Áudio
    const bgMusic = document.getElementById('bg-music');
    let isMusicPlaying = false;

    // Função para iniciar a música
    function playMusic() {
        if (bgMusic && !isMusicPlaying) {
            bgMusic.play().then(() => {
                isMusicPlaying = true;
            }).catch(err => {
                console.log('Autoplay bloqueado pelo navegador. A música começará ao interagir:', err);
            });
        }
    }

    // Ocultamente tentar iniciar a música em qualquer clique ou toque na tela inicial (fallback para Autoplay)
    ['click', 'touchstart'].forEach(evt => {
        document.addEventListener(evt, playMusic, { once: true });
    });

    // Tentar autoplay da música assim que carregar (Funciona em alguns navegadores sem bloqueio estrito)
    if (bgMusic) {
        setTimeout(playMusic, 100);
    }

    // Abre o envelope ao clicar
    envelope.addEventListener('click', () => {
        if (!envelope.classList.contains('open')) {
            envelope.classList.add('open');
            // Tenta tocar a música assim que o usuário interage
            playMusic();
        }
    });

    // Mostra o modal de confirmação e impede que o clique propague
    btnConfirm.addEventListener('click', (e) => {
        e.stopPropagation(); // Evita que o envelope seja afetado por esse clique
        modal.classList.remove('hidden');
    });

    // Fecha o modal pelo botão "Cancelar"
    btnClose.addEventListener('click', (e) => {
        e.stopPropagation();
        modal.classList.add('hidden');
    });

    // Fecha o modal clicando fora da caixa principal
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Eventos do modal de presentes
    btnGifts.addEventListener('click', (e) => {
        e.stopPropagation();
        modalGifts.classList.remove('hidden');
    });

    btnCloseGifts.addEventListener('click', (e) => {
        e.stopPropagation();
        modalGifts.classList.add('hidden');
    });

    modalGifts.addEventListener('click', (e) => {
        if (e.target === modalGifts) {
            modalGifts.classList.add('hidden');
        }
    });

    // Envia a confirmação pro WhatsApp
    btnWhatsApp.addEventListener('click', () => {
        const name = guestNameInput.value.trim();

        if (name === '') {
            alert('Por favor, digite seu nome ou o da sua família antes de confirmar a presença!');
            return;
        }

        // --- ATENÇÃO: COLOQUE AQUI O SEU NÚMERO DE WHATSAPP ---
        // Padrão: 55 + DDD + Número. Apenas números!
        // Exemplo: '5511999999999'
        const phone = '559286074289';

        const message = `Olá! Confirmo a presença de: *${name}* no aniversário do Noah! 🏎️🏁`;
        const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        // Abre o link em uma nova aba direto pro WhatsApp
        window.open(whatsappUrl, '_blank');

        // Esconde o modal dps do envio
        modal.classList.add('hidden');
        guestNameInput.value = ''; // limpa o campo
    });
});
