/* js/lobby.js - CasinoProba Lobby Logic */

document.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash-screen');
    const btnStart = document.getElementById('btn-start-casino');
    const viewBtns = document.querySelectorAll('.btn-view');
    let selectedMode = 'desktop';

    // Manejo de selección de vista
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedMode = btn.dataset.view;
        });
    });

    // Iniciar Casino
    btnStart.addEventListener('click', () => {
        if (selectedMode === 'mobile') {
            document.body.classList.add('mobile-mode');
        } else {
            document.body.classList.remove('mobile-mode');
        }

        splash.classList.add('fade-out');
        setTimeout(() => {
            splash.style.display = 'none';
        }, 800);
    });

    const gameCards = document.querySelectorAll('.game-card');
    const lobby = document.getElementById('lobby');
    const gameView = document.getElementById('game-view');
    const gameTitle = document.getElementById('game-title');
    const btnBack = document.getElementById('btn-back');
    const gameContainer = document.getElementById('game-container');
    
    // Nuevos elementos
    const btnResetSplash = document.getElementById('btn-reset-splash');
    const btnHelp = document.getElementById('btn-help');
    const modalHelp = document.getElementById('modal-help');
    const helpTitle = document.getElementById('help-title');
    const helpBody = document.getElementById('help-body');
    const closeModal = document.querySelector('.close-modal');
    let currentGameId = null;

    // Instrucciones de los juegos
    const gameInstructions = {
        '1': '<h3>Cara o Cruz</h3><p>Apuesta a cara o cruz. Este juego demuestra que aunque salga cara 10 veces seguidas, la probabilidad del siguiente lanzamiento sigue siendo 50/50.</p><ul><li>Selecciona tu apuesta.</li><li>Elige CARA o CRUZ.</li><li>Gana x2 tu apuesta.</li></ul>',
        '2': '<h3>Ruleta Europea</h3><p>La ruleta clásica con un solo cero (0). La casa tiene una ventaja del 2.7%.</p><ul><li>Apuesta al Rojo, Negro o Verde (0).</li><li>Rojo/Negro pagan x2.</li><li>Verde paga x14.</li></ul>',
        '3': '<h3>Mayor o Menor</h3><p>Adivina si la siguiente carta será mayor o menor que la actual.</p><ul><li>Usa la lógica de las cartas restantes en la baraja.</li><li>Aciertos consecutivos aumentan tu multiplicador.</li></ul>',
        '4': '<h3>Red de Contagio</h3><p>Un juego de probabilidad condicional. Elige un nodo y observa cómo se propaga el "contagio" basado en probabilidades fijas por conexión.</p>',
        '5': '<h3>Tómbola de Premios</h3><p>Extrae bolas de la tómbola. Hay una cantidad fija de premios y bolas vacías.</p><ul><li>Cada extracción vacía aumenta ligeramente la probabilidad de la siguiente.</li></ul>',
        '6': '<h3>Blackjack 21</h3><p>Llega lo más cerca posible a 21 sin pasarte. El crupier debe plantarse con 17.</p><ul><li>AS vale 1 u 11.</li><li>Figuras valen 10.</li><li>Blackjack natural paga 3 a 2.</li></ul>',
        '10': '<h3>Cofres de Botín</h3><p>Simulador de cajas de recompensa (Gacha). Intenta obtener el objeto LEGENDARIO.</p><ul><li>Probabilidad Legendaria: 0.1%</li><li>Probabilidad Épica: 5%</li><li>Probabilidad Rara: 20%</li></ul>',
        '7': '<h3>Patrones del Azar</h3><p>Observa una secuencia de números aleatorios e intenta predecir el siguiente. Verás que no hay patrones reales, solo azar puro.</p>',
        '8': '<h3>Tragamonedas (Slots)</h3><p>Consigue 3 símbolos iguales en línea.</p><ul><li>777 paga el premio mayor.</li><li>Casi ganar (2 símbolos iguales) es una táctica psicológica para seguir jugando.</li></ul>',
        '9': '<h3>Carreras de Caballos</h3><p>Elige un caballo. Cada uno tiene una probabilidad distinta basada en su historial (ficticio).</p><ul><li>El favorito paga menos, el "outsider" paga mucho más.</li></ul>'
    };

    // Volver al Inicio (Splash)
    btnResetSplash.addEventListener('click', () => {
        splash.style.display = 'flex';
        requestAnimationFrame(() => {
            splash.classList.remove('fade-out');
        });
    });

    // Manejo del Modal de Ayuda
    btnHelp.addEventListener('click', () => {
        if (currentGameId && gameInstructions[currentGameId]) {
            helpTitle.textContent = gameNames[currentGameId];
            helpBody.innerHTML = gameInstructions[currentGameId];
            modalHelp.style.display = 'flex';
        }
    });

    closeModal.addEventListener('click', () => {
        modalHelp.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modalHelp) modalHelp.style.display = 'none';
    });

    // Nombres de los juegos
    const gameNames = {
        '1': 'Cara o Cruz',
        '2': 'Ruleta Europea',
        '3': 'Mayor o Menor',
        '4': 'Red de Contagio',
        '5': 'Tómbola de Premios',
        '6': 'Blackjack 21',
        '10': 'Cofres de Botín (Lootbox)',
        '7': 'Patrones del Azar',
        '8': 'Tragamonedas (Slots)',
        '9': 'Carreras de Caballos'
    };

    // Mapeo de archivos de juego e inicializadores
    const gameRegistry = {
        '1': { file: 'js/game1_moneda.js', init: 'initGame1' },
        '2': { file: 'js/game2_ruleta.js', init: 'initGame2' },
        '3': { file: 'js/game3_cartas.js', init: 'initGame3' },
        '4': { file: 'js/game4_contagio.js', init: 'initGame4' },
        '5': { file: 'js/game5_tombola.js', init: 'initGame5' },
        '6': { file: 'js/game6_blackjack.js', init: 'initGame6' },
        '10': { file: 'js/game6_lootbox.js', init: 'initGame6' },
        '7': { file: 'js/game7_patrones.js', init: 'initGame7' },
        '8': { file: 'js/game8_precision.js', init: 'initGame8' },
        '9': { file: 'js/game9_carreras.js', init: 'initGame9' }
    };

    // Manejar clics en las tarjetas de juego
    gameCards.forEach(card => {
        card.addEventListener('click', () => {
            const gameId = card.getAttribute('data-game');
            switchToGame(gameId);
        });
    });

    // Manejar clic en botón volver
    btnBack.addEventListener('click', () => {
        switchToLobby();
    });

    /**
     * Cambia la vista del Lobby al Juego seleccionado.
     * @param {string} id - El ID del juego.
     */
    function switchToGame(id) {
        currentGameId = id;
        lobby.style.opacity = '0';
        lobby.style.transform = 'translateY(-20px)';
        lobby.style.transition = 'all 0.4s ease-out';

        setTimeout(() => {
            lobby.classList.remove('active');
            gameTitle.textContent = gameNames[id] || 'Juego Desconocido';
            gameContainer.innerHTML = '<div class="placeholder-msg">Preparando mesa de juego...</div>';
            
            gameView.classList.add('active');
            gameView.style.opacity = '0';
            gameView.style.transform = 'translateY(20px)';
            
            requestAnimationFrame(() => {
                gameView.style.transition = 'all 0.6s ease-out';
                gameView.style.opacity = '1';
                gameView.style.transform = 'translateY(0)';
            });

            loadGameLogic(id);
        }, 400);
    }

    /**
     * Regresa al Lobby desde la vista de juego.
     */
    function switchToLobby() {
        gameView.style.opacity = '0';
        gameView.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            gameView.classList.remove('active');
            lobby.classList.add('active');
            
            requestAnimationFrame(() => {
                lobby.style.opacity = '1';
                lobby.style.transform = 'translateY(0)';
            });
        }, 400);
    }

    /**
     * Carga dinámicamente el script y la UI del juego.
     * @param {string} id - ID del juego.
     */
    function loadGameLogic(id) {
        const entry = gameRegistry[id];
        if (!entry) {
            gameContainer.innerHTML = `<div class="placeholder-msg">Mecánica del Juego ${id} en desarrollo.</div>`;
            return;
        }

        const scriptUrl = entry.file;
        let existingScript = document.querySelector(`script[src="${scriptUrl}"]`);
        
        const runInit = () => {
            if (typeof window[entry.init] === 'function') {
                window[entry.init](gameContainer);
            } else {
                gameContainer.innerHTML = `<div class="placeholder-msg">Error: No se encontró la función ${entry.init}.</div>`;
            }
        };

        if (existingScript) {
            runInit();
        } else {
            const script = document.createElement('script');
            script.src = scriptUrl;
            script.onload = runInit;
            script.onerror = () => {
                gameContainer.innerHTML = '<div class="placeholder-msg">Error al cargar el archivo del juego.</div>';
            };
            document.body.appendChild(script);
        }
    }
});
