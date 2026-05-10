document.addEventListener('DOMContentLoaded', () => {
    const envelopeWrapper = document.getElementById('envelope');
    const envelope = envelopeWrapper.querySelector('.envelope');
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainScreen = document.getElementById('main-screen');
    const flowScreen = document.getElementById('flow-screen');
    const loveBtn = document.getElementById('love-btn');
    const resetBtn = document.getElementById('reset-btn');
    const heartsContainer = document.getElementById('hearts-container');
    const flowMessagesContainer = document.getElementById('flowing-messages');

    const heartEmojis = ['💜', '💟', '👾', '✨', '🥰', '🔮', '🦄', '🎆'];
    
    // Mensajes para la tercera pantalla
    const loveMessages = [
        "Eres mi sol ☀️",
        "Me haces muy feliz 🥰",
        "11 meses de pura magia ✨",
        "Mi niña hermosa 💜",
        "Me encantas 💖",
        "Eres mi mundo entero 🌎",
        "Por mil meses más 🥂",
        "Te adoro preciosa 💕",
        "Mi lugar favorito eres tú 🏡",
        "Contigo todo es mejor 🌸"
    ];

    // Función para crear un corazón flotante con animación continua de balanceo
    function createHeart(x, y, isExplosion = false) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        const size = Math.random() * 1.5 + 1.2;
        const duration = Math.random() * 4 + 4; 
        
        heart.style.fontSize = `${size}rem`;
        heart.style.animationDuration = `${duration}s`;

        if (x !== undefined && y !== undefined) {
            heart.style.left = `${x}px`;
            
            if (isExplosion) {
                heart.style.bottom = `calc(100vh - ${y}px)`;
            } else {
                heart.style.left = `${x - 15}px`; 
                heart.style.top = `${y - 15}px`;
                heart.style.bottom = 'auto'; 
                
                heart.animate([
                    { transform: 'translateY(0) scale(0.5) rotate(0deg)', opacity: 0 },
                    { opacity: 0.9, offset: 0.1 },
                    { transform: 'translateY(-150px) scale(1.5) translateX(30px) rotate(45deg)', offset: 0.5 },
                    { transform: 'translateY(-300px) scale(1) translateX(-30px) rotate(90deg)', opacity: 0 }
                ], {
                    duration: duration * 800,
                    easing: 'ease-in-out',
                    fill: 'forwards'
                });
            }
        } else {
            heart.style.left = `${Math.random() * 100}vw`;
        }

        heartsContainer.appendChild(heart);
        setTimeout(() => heart.remove(), duration * 1000);
    }

    // Función para generar destellos de luz constantes (chispas mágicas)
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.innerText = '✨'; 
        const size = Math.random() * 0.8 + 0.4;
        const duration = Math.random() * 2 + 2;
        sparkle.style.fontSize = `${size}rem`;
        sparkle.style.animationDuration = `${duration}s`;
        sparkle.style.left = `${Math.random() * 100}vw`;
        sparkle.style.top = `${Math.random() * 100}vh`;
        heartsContainer.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), duration * 1000);
    }

    // Flujo continuo y constante de fondo
    setInterval(() => createHeart(), 400);
    setInterval(() => createSparkle(), 200);

    for(let i = 0; i < 8; i++) {
        setTimeout(() => createHeart(), i * 150);
        setTimeout(() => createSparkle(), i * 100);
    }

    let isOpened = false;

    // 1. Evento de abrir la carta -> Va a la pantalla principal (Main)
    envelopeWrapper.addEventListener('click', () => {
        if (isOpened) return;
        isOpened = true;
        
        envelope.classList.add('open');
        if (navigator.vibrate) navigator.vibrate(50);
        
        const rect = envelope.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for(let i = 0; i < 30; i++) {
            setTimeout(() => createHeart(centerX + (Math.random() * 200 - 100), centerY + 50, true), i * 60);
        }

        setTimeout(() => {
            welcomeScreen.classList.add('hidden');
            setTimeout(() => {
                welcomeScreen.style.display = 'none';
                mainScreen.classList.remove('hidden');
            }, 800);
        }, 1800);
    });

    let messageInterval;

    // 2. Evento del botón de Te Amo -> Va a la pantalla de Flujo (Flow)
    loveBtn.addEventListener('click', (e) => {
        loveBtn.innerHTML = "¡Yo te amo más! 🥰✨";
        if (navigator.vibrate) navigator.vibrate([30, 50, 30]);

        const rect = loveBtn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        for(let i = 0; i < 35; i++) {
            setTimeout(() => {
                createHeart(x + (Math.random() * 160 - 80), y + (Math.random() * 60 - 30), true);
            }, i * 25);
        }

        // Transición a la tercera pantalla
        setTimeout(() => {
            mainScreen.classList.add('hidden');
            setTimeout(() => {
                mainScreen.style.display = 'none';
                flowScreen.style.display = 'flex';
                // Pequeño delay para que el display grid aplique antes de quitar hidden
                setTimeout(() => {
                    flowScreen.classList.remove('hidden');
                    startFlowingMessages();
                }, 50);
            }, 800);
        }, 1500); // Esperar que acabe la explosión
    });

    // Función que inyecta burbujas de mensajes constantemente
    function startFlowingMessages() {
        let msgIndex = 0;
        
        // Función interna para crear un mensaje
        const spawnMessage = () => {
            const msg = document.createElement('div');
            msg.classList.add('floating-msg');
            msg.innerText = loveMessages[msgIndex % loveMessages.length];
            
            // Posición aleatoria horizontal (entre 10% y 90% para no salirse)
            const leftPos = Math.random() * 80 + 10; 
            msg.style.left = `${leftPos}%`;
            msg.style.transform = `translateX(-50%)`;
            
            flowMessagesContainer.appendChild(msg);
            
            // Eliminar nodo cuando acaba la animación (8s)
            setTimeout(() => {
                msg.remove();
            }, 8000);
            
            msgIndex++;
        };

        // Spawn inicial
        spawnMessage();
        
        // Generar mensajes constantemente
        messageInterval = setInterval(spawnMessage, 1800);
    }

    // 3. Evento de reset -> Vuelve al inicio (Sobre)
    resetBtn.addEventListener('click', () => {
        if (navigator.vibrate) navigator.vibrate(50);
        clearInterval(messageInterval);
        
        flowScreen.classList.add('hidden');
        setTimeout(() => {
            flowScreen.style.display = 'none';
            envelope.classList.remove('open');
            welcomeScreen.style.display = 'flex';
            
            // Limpiar contenedor de mensajes
            flowMessagesContainer.innerHTML = '';
            
            setTimeout(() => {
                welcomeScreen.classList.remove('hidden');
                isOpened = false;
                loveBtn.innerHTML = "¡Te Amo! ✨";
            }, 50);
        }, 800);
    });

    // Interacciones de toque fluido por toda la pantalla
    document.addEventListener('touchstart', (e) => {
        if (e.target.closest('button') || e.target.closest('.envelope-wrapper')) return;
        const touch = e.touches[0];
        createHeart(touch.clientX, touch.clientY);
        spawnTouchSparkles(touch.clientX, touch.clientY);
    });

    document.addEventListener('mousedown', (e) => {
        if (e.target.closest('button') || e.target.closest('.envelope-wrapper')) return;
        createHeart(e.clientX, e.clientY);
        spawnTouchSparkles(e.clientX, e.clientY);
    });

    function spawnTouchSparkles(x, y) {
        for(let i = 0; i < 3; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.classList.add('sparkle');
                sparkle.innerText = '✨';
                sparkle.style.left = `${x + (Math.random() * 40 - 20)}px`;
                sparkle.style.top = `${y + (Math.random() * 40 - 20)}px`;
                sparkle.style.fontSize = `${Math.random() * 1 + 0.5}rem`;
                sparkle.style.animationDuration = `1.5s`;
                heartsContainer.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 1500);
            }, i * 100);
        }
    }
});
