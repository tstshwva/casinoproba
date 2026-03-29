/* js/game5_tombola.js - ¿La suerte mejora? con Animación Premium */

function initGame5(container) {
    let isSpinning = false;

    container.innerHTML = `
        <div class="tombola-game">
            <div class="myth-info">
                <h3 class="gold-text">LUCKY TOMBOLA - BY SECLON COMPANY</h3>
                <p>La probabilidad es fija (5%). Intentarlo más veces no aumenta tu suerte individual.</p>
            </div>

            <div class="game-main-area" style="display:flex; flex-direction:column; align-items:center">
                <div class="tombola-visual">
                    <div id="tombola-balls" class="tombola-balls"></div>
                </div>

                <div class="bet-panel-universal">
                    <div class="bet-header">
                        <span>CONFIGURAR APUESTA</span>
                        <span style="color:white">X10.0</span>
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

                    <button id="btn-spin-tomb" class="btn-play" style="width:100%">GIRAR TOMBOLA</button>
                </div>

                <div id="game-result" class="game-result-overlay"></div>
            </div>
        </div>
    `;

    const ballsContainer = document.getElementById('tombola-balls');
    const betInput = document.getElementById('input-bet-amount');
    const btnSpin = document.getElementById('btn-spin-tomb');
    const resultEl = document.getElementById('game-result');

    // Generar bolas
    for (let i = 0; i < 30; i++) {
        const ball = document.createElement('div');
        ball.className = 'tomb-ball';
        ball.style.left = Math.random() * 80 + 10 + '%';
        ball.style.top = Math.random() * 80 + 10 + '%';
        ball.style.backgroundColor = i === 0 ? 'var(--accent-gold)' : (Math.random() > 0.5 ? '#ff3131' : '#1a1a1a');
        ball.style.border = "1px solid rgba(255,255,255,0.1)";
        ballsContainer.appendChild(ball);
    }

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
        
        ballsContainer.classList.add('shaking');

        await new Promise(r => setTimeout(r, 2000));
        
        ballsContainer.classList.remove('shaking');

        const win = Math.random() < 0.05;
        if (win) {
            const winAmount = amount * 10;
            Bank.addFunds(winAmount);
            resultEl.textContent = `¡PREMIO MAYOR! GANASTE $${winAmount}`;
            resultEl.style.color = "var(--accent-green)";
            
            // Efecto de bola ganadora
            const winnerBall = ballsContainer.querySelector('.tomb-ball');
            winnerBall.style.transition = "all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
            winnerBall.style.transform = "scale(8) translate(-50%, -50%)";
            winnerBall.style.left = "50%";
            winnerBall.style.top = "50%";
            winnerBall.style.zIndex = "100";
            winnerBall.style.boxShadow = "0 0 50px var(--accent-gold), inset 0 0 20px #fff";
            
            setTimeout(() => {
                winnerBall.style.transform = "";
                winnerBall.style.left = Math.random() * 80 + 10 + '%';
                winnerBall.style.top = Math.random() * 80 + 10 + '%';
                winnerBall.style.boxShadow = "inset -2px -2px 5px rgba(0,0,0,0.4)";
                winnerBall.style.zIndex = "1";
            }, 3000);
        } else {
            resultEl.textContent = `SIGUE INTENTANDO (-$${amount})`;
            resultEl.style.color = "var(--accent-red)";
        }

        resultEl.style.opacity = "1";
        resultEl.style.transition = "opacity 0.5s ease";

        isSpinning = false;
        btnSpin.disabled = false;
    });
}
