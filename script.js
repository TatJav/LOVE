document.addEventListener('DOMContentLoaded', () => {

    const background = document.querySelector('.background-container');
    const mainMessage = document.querySelector('.main-message p');
    const nicknamesContainer = document.querySelector('.nicknames');
    const nicknames = nicknamesContainer.querySelectorAll('.nickname');
    const whatsappButton = document.querySelector('.button');
    
    // Almacenamos el mensaje original para poder reiniciarlo
    const originalMessage = mainMessage.textContent;
    mainMessage.textContent = ''; // Limpiamos el texto para el efecto de escritura
    
    // Agregamos un <span> para el cursor al DOM
    const cursor = document.createElement('span');
    cursor.classList.add('typing-cursor');
    mainMessage.parentNode.insertBefore(cursor, mainMessage.nextSibling);

    let corazones = [];
    const NUM_HEARTS = 150; 

    // 1. Corazones flotantes para el fondo
    function createHeart(x = Math.random() * 100, y = Math.random() * 100) {
        const heart = document.createElement('div');
        heart.classList.add('heart');

        const size = Math.random() * 20 + 10;
        heart.style.width = size + 'px';
        heart.style.height = size + 'px';

        heart.style.left = x + 'vw';
        heart.style.top = y + 'vh';

        heart.style.animationDuration = Math.random() * 8 + 5 + 's';
        heart.style.animationDelay = Math.random() * 3 + 's';

        background.appendChild(heart);
        corazones.push(heart);

        setTimeout(() => {
            corazones = corazones.filter(h => h !== heart);
            heart.remove();
        }, parseFloat(heart.style.animationDuration) * 1000 + 3000);
    }

    for (let i = 0; i < NUM_HEARTS; i++) {
        createHeart();
    }
    
    setInterval(createHeart, 100); 

    // 2. Detección de movimiento del dispositivo
    window.addEventListener('deviceorientation', (event) => {
        const gamma = event.gamma ? event.gamma : 0;
        const beta = event.beta ? event.beta : 0;

        const translateX = gamma * 0.5;
        const translateY = beta * 0.3;

        corazones.forEach(heart => {
            heart.style.transform = `translate(${translateX}px, ${translateY}px) rotate(-45deg)`;
        });
    });

    // 3. Efecto de máquina de escribir con reinicio
    let i = 0;
    function typeWriter() {
        if (i < originalMessage.length) {
            mainMessage.textContent += originalMessage.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        } else {
            // El mensaje ha terminado de escribirse.
            // Espera un segundo y reinicia el ciclo
            setTimeout(() => {
                mainMessage.textContent = '';
                i = 0;
                typeWriter();
            }, 2000); 
        }
    }

    // 4. Apodos que aparecen secuencialmente y con interacción
    function showNicknames() {
        nicknames.forEach((nickname, index) => {
            setTimeout(() => {
                nickname.style.opacity = '1';
                nickname.style.animation = 'bounceIn 1.5s ease-in-out';
            }, index * 400);
        });
    }

    nicknames.forEach(nickname => {
        nickname.addEventListener('click', () => {
            nickname.classList.add('clicked');
            const audio = new Audio('pop.mp3'); 
            audio.play().catch(e => console.error("Error al reproducir el audio:", e));
            setTimeout(() => {
                nickname.classList.remove('clicked');
            }, 500); 
        });
    });

    // 5. Configurar el botón de WhatsApp
    const phoneNumber = '573155055971';
    const message = '¡Hola, mi amor! Acabo de ver la página que me hiciste y quedo fea wakala jajajaja.';
    const encodedMessage = encodeURIComponent(message);

    if (whatsappButton) {
        whatsappButton.href = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    }

    // Inicia las animaciones y el efecto de escritura después de que todo esté cargado
    setTimeout(() => {
        showNicknames();
    }, 1000);

    setTimeout(() => {
        typeWriter();
    }, 2500);

});