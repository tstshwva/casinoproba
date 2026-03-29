/* js/game8_precision.js - Ilusión de la Precisión con Animación Premium */

function initGame8(container) {
    const symbols = ['7', '💎', '🍒', '🔔', '⭐', '🍀'];
    let isSpinning = false;

    container.innerHTML = `
        <div class="slots-game">
            <div class="myth-info">
                <h3 class="gold-text">LUXURY SLOTS - BY SECLON COMPANY</h3>
                <p>El "casi ganar" es un sesgo cognitivo. La probabilidad real no cambia entre giros.</p>
            </div>

            <div class="game-main-area" style="display:flex; flex-direction:column; align-items:center">
                <div class="slots-machine">
                    <div class="reel-container">
                        <div id="reel-1" class="reel">7</div>
                        <div id="reel-2" class="reel">7</div>
                        <div id="reel-3" class="reel">7</div>
                    </div>
                </div>

                <div class="bet-panel-universal">
                    <div class="bet-header">
                        <span>CONFIGURAR APUESTA</span>
                        <span style="color:white">X50.0</span>
                    </div>

                    <div class="bet-input-group">
                        <input type="number" id="input-bet-amount" placeholder="0.00" min="10">
                    </div>

                    <div class="quick-bet-btns">
                        <button class="btn-quick" data-val="100">+100</button>
                        <button class="btn-quick" data-val="500">+500</button>
                        <button class="btn-quick" data-val="1000">+1k</button>
                        <button class="btn-quick" id="btn-max-bet">MAX</button>
                    </div>

                    <button id="btn-spin-slots" class="btn-play" style="width:100%">GIRAR Y APOSTAR</button>
                </div>

                <div id="game-result" class="game-result-overlay"></div>
            </div>
        </div>
    `;

    const reels = [document.getElementById('reel-1'), document.getElementById('reel-2'), document.getElementById('reel-3')];
    const betInput = document.getElementById('input-bet-amount');
    const btnSpin = document.getElementById('btn-spin-slots');
    const resultEl = document.getElementById('game-result');

    document.querySelectorAll('.btn-quick').forEach(btn => {
        btn.addEventListener('click', () => {
            if(btn.id === 'btn-max-bet') betInput.value = Bank.getBalance();
            else betInput.value = (parseInt(betInput.value)||0) + parseInt(btn.dataset.val);
        });
    });

    btnSpin.addEventListener('click', async () => {
        if (isSpinning) return;

        const amount = parseInt(betInput.value);
        if (!amount || amount < 10) return alert("Apuesta mínima: $10");
        if (!Bank.spendFunds(amount)) return alert("Fondos insuficientes");

        isSpinning = true;
        btnSpin.disabled = true;
        resultEl.textContent = "";
        resultEl.style.opacity = "0";

        reels.forEach(r => r.classList.add('spinning-reel'));

        await new Promise(r => setTimeout(r, 2500));
        
        const rand = Math.random();
        let result = [];
        if (rand < 0.3) {
            const s = symbols[Math.floor(Math.random()*symbols.length)];
            let os; do { os = symbols[Math.floor(Math.random()*symbols.length)]; } while(os===s);
            result = [s, s, os]; // Near miss logic
        } else if (rand < 0.35) {
            const s = symbols[Math.floor(Math.random()*symbols.length)];
            result = [s, s, s]; // Winner
        } else {
            result = [symbols[Math.floor(Math.random()*6)], symbols[Math.floor(Math.random()*6)], symbols[Math.floor(Math.random()*6)]];
        }

        reels.forEach((r, i) => {
            r.classList.remove('spinning-reel');
            r.textContent = result[i];
            r.style.transform = "scale(1.2)";
            setTimeout(() => r.style.transform = "scale(1)", 200);
        });

        if (result[0] === result[1] && result[1] === result[2]) {
            const win = amount * 50;
            Bank.addFunds(win);
            resultEl.textContent = `¡JACKPOT! GANASTE $${win}`;
            resultEl.style.color = "var(--accent-green)";
        } else if (result[0] === result[1] || result[1] === result[2] || result[0] === result[2]) {
            resultEl.textContent = "¡CASI! LA ILUSIÓN DE PROXIMIDAD";
            resultEl.style.color = "var(--accent-gold)";
        } else {
            resultEl.textContent = `SIN SUERTE (-$${amount})`;
            resultEl.style.color = "var(--accent-red)";
        }

        resultEl.style.opacity = "1";
        resultEl.style.transition = "opacity 0.5s ease";

        isSpinning = false;
        btnSpin.disabled = false;
    });
}
