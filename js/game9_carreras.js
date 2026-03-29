/* js/game9_carreras.js - Gran Derby de Caballos con Animación Premium */

function initGame9(container) {
    const horsesData = [
        { id: 0, name: "TRUENO", emoji: "🐎", color: "#ff3e3e" },
        { id: 1, name: "CENTELLA", emoji: "🏇", color: "#e5b95f" },
        { id: 2, name: "FURIA", emoji: "🐎", color: "#00ff6a" },
        { id: 3, name: "RAYO", emoji: "🏇", color: "#3182ce" },
        { id: 4, name: "SOMBRA", emoji: "🐎", color: "#805ad5" },
        { id: 5, name: "VELOZ", emoji: "🐕", color: "#ffa500" },
        { id: 6, name: "SALTARÍN", emoji: "🐇", color: "#fff" }
    ];
    
    let selectedHorse = null;
    let isRacing = false;

    container.innerHTML = `
        <div class="horse-racing-game">
            <div class="myth-info">
                <h3 class="gold-text">GRAN DERBY - BY SECLON COMPANY</h3>
                <p>Cada caballo tiene las mismas probabilidades. ¡Elige a tu campeón y apuesta!</p>
            </div>

            <div class="racing-track" id="racing-track">
                <div class="finish-line"></div>
                ${horsesData.map(h => `
                    <div class="race-lane" id="lane-${h.id}">
                        <div class="horse-visual" id="horse-${h.id}" style="left: 10px">
                            <span class="horse-name">${h.name}</span>
                            <span style="color: ${h.color}; font-size: 3rem">${h.emoji}</span>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="game-main-area">
                <div class="bet-panel-universal">
                    <div class="bet-header">
                        <span>APUESTA AL GANADOR</span>
                        <span style="color:white">X5.0</span>
                    </div>

                    <div class="bet-input-group">
                        <input type="number" id="input-bet-amount" placeholder="0.00" min="10">
                    </div>

                    <div class="quick-bet-btns" style="margin-bottom: 20px">
                        <button class="btn-quick" data-val="100">+100</button>
                        <button class="btn-quick" data-val="500">+500</button>
                        <button class="btn-quick" data-val="1000">+1k</button>
                        <button class="btn-quick" id="btn-max-bet">MAX</button>
                    </div>

                    <p style="font-size:0.7rem; color:gray; margin-bottom:10px; text-align:center; font-weight:700">ELIGE TU CABALLO:</p>
                    <div class="horse-selector" style="display:flex; gap:5px; margin-bottom:20px">
                        ${horsesData.map(h => `
                            <button class="btn-choice btn-horse" data-id="${h.id}" style="flex:1; padding: 10px 2px; font-size: 0.6rem">
                                ${h.name}
                            </button>
                        `).join('')}
                    </div>

                    <button id="btn-start-race" class="btn-play" style="width:100%">INICIAR CARRERA</button>
                </div>

                <div id="game-result" class="game-result-overlay"></div>
            </div>
        </div>
    `;

    const betInput = document.getElementById('input-bet-amount');
    const btnStart = document.getElementById('btn-start-race');
    const resultEl = document.getElementById('game-result');
    const horseButtons = document.querySelectorAll('.btn-horse');
    const track = document.getElementById('racing-track');

    // Selección de caballo
    horseButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (isRacing) return;
            horseButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedHorse = parseInt(btn.dataset.id);
        });
    });

    // Apuesta rápida
    document.querySelectorAll('.btn-quick').forEach(btn => {
        btn.addEventListener('click', () => {
            if (isRacing) return;
            if(btn.id === 'btn-max-bet') {
                betInput.value = Bank.getBalance();
            } else {
                let current = parseInt(betInput.value) || 0;
                betInput.value = current + parseInt(btn.dataset.val);
            }
        });
    });

    btnStart.addEventListener('click', async () => {
        const amount = parseInt(betInput.value);
        if (!amount || amount < 10) return alert("Apuesta mínima: $10");
        if (selectedHorse === null) return alert("Elige un caballo");
        if (!Bank.spendFunds(amount)) return alert("Fondos insuficientes");

        isRacing = true;
        btnStart.disabled = true;
        resultEl.textContent = "";
        resultEl.style.opacity = "0";

        // Reset posiciones
        const horses = horsesData.map(h => ({
            id: h.id,
            el: document.getElementById(`horse-${h.id}`),
            pos: 10,
            speed: 0
        }));
        
        horses.forEach(h => {
            h.el.style.left = "10px";
            h.el.classList.add('running');
        });

        const trackWidth = track.clientWidth - 100; // 100px para margen y meta
        let winner = null;

        const raceInterval = setInterval(() => {
            horses.forEach(h => {
                // Avance aleatorio más fluido
                h.speed += (Math.random() * 2 - 0.5); // Aceleración/Desaceleración
                if(h.speed < 0.5) h.speed = 0.5;
                if(h.speed > 5) h.speed = 5;
                
                h.pos += h.speed;
                h.el.style.left = h.pos + "px";

                if (h.pos >= trackWidth && winner === null) {
                    winner = h.id;
                    clearInterval(raceInterval);
                    finishRace(winner, amount);
                }
            });
        }, 30);
    });

    function finishRace(winnerId, amount) {
        const winnerObj = horsesData.find(h => h.id === winnerId);
        
        // Efecto cámara tiembla al cruzar la meta
        track.style.animation = "violent-shake 0.5s ease-out";
        setTimeout(() => track.style.animation = "", 500);

        // Detener animaciones
        horsesData.forEach(h => {
            document.getElementById(`horse-${h.id}`).classList.remove('running');
            if(h.id === winnerId) {
                const winEl = document.getElementById(`horse-${h.id}`);
                winEl.style.transform = "scale(1.5) translateZ(0)";
                winEl.style.filter = "drop-shadow(0 0 20px var(--accent-gold))";
                winEl.style.zIndex = "100";
            }
        });

        if (selectedHorse === winnerId) {
            const win = amount * 5;
            Bank.addFunds(win);
            resultEl.textContent = `¡${winnerObj.name} GANÓ! GANASTE $${win}`;
            resultEl.style.color = "var(--accent-green)";
        } else {
            resultEl.textContent = `¡${winnerObj.name} GANÓ! PERDISTE $${amount}`;
            resultEl.style.color = "var(--accent-red)";
        }

        resultEl.style.opacity = "1";
        resultEl.style.transition = "opacity 0.5s ease";

        setTimeout(() => {
            isRacing = false;
            btnStart.disabled = false;
        }, 3000);
    }
}
