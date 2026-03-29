/* js/game1_moneda.js - La Falacia del Jugador con Animación Premium */

function initGame1(container) {
    let stats = { total: 0, caras: 0, cruces: 0, aciertos: 0 };
    let userSelection = null;
    let isFlipping = false;

    container.innerHTML = `
        <div class="myth-game">
            <div class="myth-info">
                <h3 class="gold-text">MONEY FLIP - BY SECLON COMPANY</h3>
                <p>¿Crees que el azar tiene memoria? Apuesta y descúbrelo.</p>
            </div>

            <div class="game-main-area">
                <div id="coin-visual" class="coin-visual">?</div>
                
                <div class="bet-panel-universal">
                    <div class="bet-header">
                        <span>CONFIGURAR APUESTA</span>
                        <span id="bet-display" style="color:white">X2.0</span>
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

                    <p style="font-size:0.7rem; color:gray; margin-bottom:10px; text-align:center; font-weight:700">SELECCIONA RESULTADO:</p>
                    <div class="choice-buttons" style="margin-bottom:20px">
                        <button id="btn-select-head" class="btn-choice" style="flex:1" data-choice="cara">CARA</button>
                        <button id="btn-select-tail" class="btn-choice" style="flex:1" data-choice="cruz">CRUZ</button>
                    </div>

                    <button id="btn-flip-bet" class="btn-play" style="width:100%">LANZAR MONEDA</button>
                </div>

                <div id="game-result" class="game-result-overlay"></div>
            </div>

            <div class="stats-footer" style="display:flex; justify-content:space-around; margin-top:20px; font-family:'Bebas Neue'; color:gray; background:rgba(0,0,0,0.2); padding:15px; border-radius:10px">
                <div>TOTAL: <span id="stat-total" class="gold-text">0</span></div>
                <div>CARAS: <span id="stat-caras" style="color:var(--accent-gold)">0</span></div>
                <div>CRUCES: <span id="stat-cruces" style="color:var(--text-muted)">0</span></div>
            </div>
        </div>
    `;

    const coinVisual = document.getElementById('coin-visual');
    const betInput = document.getElementById('input-bet-amount');
    const resultEl = document.getElementById('game-result');
    const btnFlip = document.getElementById('btn-flip-bet');

    // Manejo de botones de apuesta rápida
    document.querySelectorAll('.btn-quick').forEach(btn => {
        btn.addEventListener('click', () => {
            if(btn.id === 'btn-max-bet') {
                betInput.value = Bank.getBalance();
            } else {
                let current = parseInt(betInput.value) || 0;
                betInput.value = current + parseInt(btn.dataset.val);
            }
        });
    });

    // Seleccion de Cara/Cruz
    const btnHead = document.getElementById('btn-select-head');
    const btnTail = document.getElementById('btn-select-tail');
    [btnHead, btnTail].forEach(btn => {
        btn.addEventListener('click', () => {
            btnHead.classList.remove('selected');
            btnTail.classList.remove('selected');
            btn.classList.add('selected');
            userSelection = btn.dataset.choice;
        });
    });

    btnFlip.addEventListener('click', async () => {
        if (isFlipping) return;

        const amount = parseInt(betInput.value);
        if (!amount || amount < 10) return alert("Apuesta mínima: $10");
        if (!userSelection) return alert("Selecciona Cara o Cruz");
        if (!Bank.spendFunds(amount)) return alert("Fondos insuficientes");

        isFlipping = true;
        btnFlip.disabled = true;
        resultEl.textContent = "";
        resultEl.style.opacity = "0";
        
        coinVisual.classList.add('flipping');
        coinVisual.textContent = "?";
        
        await new Promise(r => setTimeout(r, 1500));

        const isHeads = Math.random() < 0.5;
        const result = isHeads ? 'cara' : 'cruz';
        
        coinVisual.classList.remove('flipping');
        coinVisual.textContent = isHeads ? "C" : "X";
        coinVisual.style.background = isHeads ? 'var(--accent-gold)' : '#555';
        coinVisual.style.borderColor = isHeads ? '#8a6d1d' : '#333';

        if (userSelection === result) {
            const win = amount * 2;
            Bank.addFunds(win);
            resultEl.textContent = `¡SALIÓ ${result.toUpperCase()}! GANASTE $${win}`;
            resultEl.style.color = "var(--accent-green)";
        } else {
            resultEl.textContent = `¡SALIÓ ${result.toUpperCase()}! PERDISTE $${amount}`;
            resultEl.style.color = "var(--accent-red)";
        }

        resultEl.style.opacity = "1";
        resultEl.style.transition = "opacity 0.5s ease";

        // Stats
        stats.total++;
        if(isHeads) stats.caras++; else stats.cruces++;
        document.getElementById('stat-total').textContent = stats.total;
        document.getElementById('stat-caras').textContent = stats.caras;
        document.getElementById('stat-cruces').textContent = stats.cruces;

        isFlipping = false;
        btnFlip.disabled = false;
    });
}
