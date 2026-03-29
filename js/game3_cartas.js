/* js/game3_cartas.js - La Carta que nunca sale con Animación Premium */

function initGame3(container) {
    let selectedCard = null;
    let frequency = Array(20).fill(0);
    let isDrawing = false;

    container.innerHTML = `
        <div class="cards-game">
            <div class="myth-info">
                <h3 class="gold-text">CARD DESTINY - BY SECLON COMPANY</h3>
                <p>El azar no tiene memoria. Elige una carta y apuesta por ella.</p>
            </div>

            <div class="game-main-area">
                <div class="cards-grid" id="cards-grid">
                    ${Array.from({length: 20}, (_, i) => `
                        <div class="card-item" data-id="${i + 1}">
                            <div class="card-front">${i + 1}</div>
                            <div class="card-freq">0</div>
                        </div>
                    `).join('')}
                </div>

                <div class="bet-panel-universal">
                    <div class="bet-header">
                        <span>CONFIGURAR APUESTA</span>
                        <span style="color:white">X20.0</span>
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

                    <p style="font-size:0.7rem; color:gray; margin-bottom:10px; text-align:center; font-weight:700" id="sel-msg">SELECCIONA UNA CARTA ARRIBA</p>
                    <button id="btn-draw" class="btn-play" style="width:100%">ROBAR CARTA</button>
                </div>

                <div id="game-result" class="game-result-overlay"></div>
            </div>
        </div>
    `;

    const betInput = document.getElementById('input-bet-amount');
    const btnDraw = document.getElementById('btn-draw');
    const resultEl = document.getElementById('game-result');
    const cardsGrid = document.getElementById('cards-grid');

    // Apuesta rápida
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

    // Selección de carta
    cardsGrid.querySelectorAll('.card-item').forEach(card => {
        card.addEventListener('click', () => {
            if (isDrawing) return;
            cardsGrid.querySelectorAll('.card-item').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedCard = parseInt(card.dataset.id);
            const msg = document.getElementById('sel-msg');
            msg.textContent = `CARTA SELECCIONADA: ${selectedCard}`;
            msg.style.color = "var(--accent-gold)";
        });
    });

    btnDraw.addEventListener('click', async () => {
        if (isDrawing) return;

        const amount = parseInt(betInput.value);
        if (!amount || amount < 10) return alert("Apuesta mínima: $10");
        if (!selectedCard) return alert("Selecciona una carta primero");
        if (!Bank.spendFunds(amount)) return alert("Fondos insuficientes");

        isDrawing = true;
        btnDraw.disabled = true;
        resultEl.textContent = "";
        resultEl.style.opacity = "0";
        
        // Animación de "mezclado" visual
        const items = cardsGrid.querySelectorAll('.card-item');
        items.forEach(item => item.style.opacity = "0.5");
        
        for(let i=0; i<10; i++) {
            const tempId = Math.floor(Math.random() * 20);
            items[tempId].classList.add('winner');
            await new Promise(r => setTimeout(r, 100));
            items[tempId].classList.remove('winner');
        }

        items.forEach(item => item.style.opacity = "1");
        
        const winningId = Math.floor(Math.random() * 20) + 1;
        const winningCard = cardsGrid.querySelector(`[data-id="${winningId}"]`);
        
        winningCard.classList.add('winner');
        
        frequency[winningId - 1]++;
        winningCard.querySelector('.card-freq').textContent = frequency[winningId - 1];

        if (selectedCard === winningId) {
            const win = amount * 20;
            Bank.addFunds(win);
            resultEl.textContent = `¡JACKPOT! CARTA ${winningId}. GANASTE $${win}`;
            resultEl.style.color = "var(--accent-green)";
        } else {
            resultEl.textContent = `SALIÓ EL ${winningId}. PERDISTE $${amount}`;
            resultEl.style.color = "var(--accent-red)";
        }

        resultEl.style.opacity = "1";
        resultEl.style.transition = "opacity 0.5s ease";

        setTimeout(() => {
            winningCard.classList.remove('winner');
            isDrawing = false;
            btnDraw.disabled = false;
        }, 2000);
    });
}
