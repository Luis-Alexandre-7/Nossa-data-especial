// Configuração da data inicial - 01/07/2025 às 17:50
const START_DATE = new Date('2025-07-01T17:50:00');

// Função para calcular o tempo decorrido
function calculateElapsedTime() {
    const now = new Date();
    const elapsed = now - START_DATE;
    
    // Converter milissegundos para unidades de tempo
    const totalSeconds = Math.floor(elapsed / 1000);
    const years = Math.floor(totalSeconds / (365.25 * 24 * 60 * 60));
    const remainingAfterYears = totalSeconds % (365.25 * 24 * 60 * 60);
    
    const months = Math.floor(remainingAfterYears / (30.44 * 24 * 60 * 60));
    const remainingAfterMonths = remainingAfterYears % (30.44 * 24 * 60 * 60);
    
    const days = Math.floor(remainingAfterMonths / (24 * 60 * 60));
    const remainingAfterDays = remainingAfterMonths % (24 * 60 * 60);
    
    const hours = Math.floor(remainingAfterDays / (60 * 60));
    const remainingAfterHours = remainingAfterDays % (60 * 60);
    
    const minutes = Math.floor(remainingAfterHours / 60);
    const seconds = remainingAfterHours % 60;
    
    return {
        years: Math.max(0, years),
        months: Math.max(0, months),
        days: Math.max(0, days),
        hours: Math.max(0, hours),
        minutes: Math.max(0, minutes),
        seconds: Math.max(0, seconds)
    };
}

// Função para formatar números com zero à esquerda
function formatNumber(num) {
    return Math.floor(num).toString().padStart(2, '0');
}

// Função para atualizar o display
function updateCounter() {
    const time = calculateElapsedTime();
    
    // Atualizar elementos do DOM
    document.getElementById('years').textContent = formatNumber(time.years);
    document.getElementById('months').textContent = formatNumber(time.months);
    document.getElementById('days').textContent = formatNumber(time.days);
    document.getElementById('hours').textContent = formatNumber(time.hours);
    document.getElementById('minutes').textContent = formatNumber(time.minutes);
    document.getElementById('seconds').textContent = formatNumber(time.seconds);
}

// Função para adicionar animação de pulsação aos números {
    const timeValues = document.querySelectorAll('.time-value');
    timeValues.forEach(value => {
        value.style.transform = 'scale(1.1)';
        setTimeout(() => {
            value.style.transform = 'scale(1)';
        }, 200);
    });

// Inicializar o contador
function initCounter() {
    updateCounter();
    
    // Atualizar a cada segundo
    setInterval(() => {
        updateCounter();
        addPulseAnimation();
    }, 1000);
    
    // Adicionar efeito de brilho suave
    setInterval(() => {
        const counterContainer = document.querySelector('.counter-container');
        counterContainer.style.boxShadow = '0 15px 35px rgba(255, 107, 157, 0.3)';
        setTimeout(() => {
            counterContainer.style.boxShadow = '0 15px 35px rgba(255, 107, 157, 0.2)';
        }, 1000);
    }, 5000);
}

// Adicionar efeitos visuais extras
function addVisualEffects() {
    // Adicionar partículas flutuantes
    const container = document.querySelector('.container');
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-heart';
        particle.innerHTML = '♥';
        particle.style.cssText = `
            position: absolute;
            color: #ff6b9d;
            font-size: 1.5rem;
            opacity: 0.3;
            animation: float ${5 + Math.random() * 5}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            z-index: -1;
        `;
        container.appendChild(particle);
    }
}

// CSS para animações adicionais
const additionalStyles = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.3;
        }
        50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 0.7;
        }
    }
    
    .time-value {
        transition: transform 0.3s ease, color 0.3s ease;
    }
    
    .counter-container {
        transition: box-shadow 1s ease;
    }
`;

// Adicionar estilos adicionais ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    initCounter();
    addVisualEffects();
    
    // Adicionar efeito de fade-in suave
    const counterContainer = document.querySelector('.counter-container');
    counterContainer.style.opacity = '0';
    counterContainer.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        counterContainer.style.transition = 'opacity 1s ease, transform 1s ease';
        counterContainer.style.opacity = '1';
        counterContainer.style.transform = 'translateY(0)';
    }, 500);
});

// Adicionar efeito de hover nos números
document.addEventListener('DOMContentLoaded', () => {
    const timeValues = document.querySelectorAll('.time-value');
    timeValues.forEach(value => {
        value.addEventListener('mouseenter', () => {
            value.style.color = '#ff1744';
            value.style.transform = 'scale(1.2)';
        });
        
        value.addEventListener('mouseleave', () => {
            value.style.color = '#ff4757';
            value.style.transform = 'scale(1)';
        });
    });
});

// Função para verificar se a data inicial já passou
function checkStartDate() {
    const now = new Date();
    if (now < START_DATE) {
        // Se ainda não chegou a data, mostrar contagem regressiva
        const countdown = document.createElement('div');
        countdown.className = 'countdown-message';
        countdown.innerHTML = `
            <h2>Em breve...</h2>
            <p>Nosso amor eterno começará em breve!</p>
        `;
        document.querySelector('.counter-display').appendChild(countdown);
    }
}

// Inicializar verificação
checkStartDate();
