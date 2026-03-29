/* js/game7_patrones.js - ¿Qué número saldrá? con Animación Premium */

function initGame7(container) {
    let counts = Array(10).fill(0);
    let chart = null;
    let isRolling = false;

    container.innerHTML = `
        <div class="patterns-game">
            <div class="myth-info">
                <h3 class="gold-text">PATTERN ANALYZER - BY SECLON COMPANY</h3>
                <p>¿Ves un patrón en los datos? Apuesta a tu predicción y mira cómo se actualiza el gráfico real.</p>
            </div>

            <div class="game-main-area" style="display:grid; grid-template-columns: 1.2fr 1fr; gap:20px; align-items:start">
                <div class="chart-section" style="background:rgba(0,0,0,0.2); padding:20px; border-radius:12px; border:1px solid rgba(255,255,255,0.05)">
                    <div class="chart-container" style="height:350px"><canvas id="patternsChart"></canvas></div>
                </div>

                <div class="bet-panel-universal" style="margin:0">
                    <div class="bet-header">
                        <span>PREDICCIÓN NUMÉRICA</span>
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

                    <p style="font-size:0.7rem; color:gray; margin-bottom:10px; text-align:center; font-weight:700">TU NÚMERO (1-10):</p>
                    <div style="position:relative; margin-bottom:20px">
                        <input type="number" id="input-prediction" value="1" min="1" max="10" 
                               style="width:100%; background:rgba(0,0,0,0.5); border:1px solid rgba(255,255,255,0.1); color:var(--accent-gold); padding:12px; border-radius:8px; text-align:center; font-family:'Bebas Neue'; font-size:1.8rem; transition:var(--transition-smooth)">
                    </div>

                    <button id="btn-roll" class="btn-play" style="width:100%">GENERAR NÚMERO</button>
                </div>
            </div>
            <div id="game-result" class="game-result-overlay"></div>
        </div>
    `;

    // Estilo para el input de predicción
    const predInput = document.getElementById('input-prediction');
    predInput.addEventListener('focus', () => {
        predInput.style.borderColor = 'var(--accent-gold)';
        predInput.style.boxShadow = '0 0 10px var(--accent-gold-glow)';
    });
    predInput.addEventListener('blur', () => {
        predInput.style.borderColor = 'rgba(255,255,255,0.1)';
        predInput.style.boxShadow = 'none';
    });

    const ctx = document.getElementById('patternsChart').getContext('2d');
    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['1','2','3','4','5','6','7','8','9','10'],
            datasets: [{ 
                label: 'Frecuencia', 
                data: counts, 
                backgroundColor: 'rgba(229, 185, 95, 0.4)', 
                borderColor: '#e5b95f', 
                borderWidth: 2,
                borderRadius: 4
            }]
        },
        options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            scales: { 
                y: { 
                    beginAtZero: true, 
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: { color: '#8b949e', font: { family: 'Montserrat' } } 
                }, 
                x: { 
                    grid: { display: false },
                    ticks: { color: '#8b949e', font: { family: 'Montserrat', weight: 'bold' } } 
                } 
            }, 
            plugins: { 
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    titleFont: { family: 'Montserrat' },
                    bodyFont: { family: 'Montserrat' }
                }
            } 
        }
    });

    const betInput = document.getElementById('input-bet-amount');
    const btnRoll = document.getElementById('btn-roll');
    const resultEl = document.getElementById('game-result');

    document.querySelectorAll('.btn-quick').forEach(btn => {
        btn.addEventListener('click', () => {
            if(btn.id === 'btn-max-bet') betInput.value = Bank.getBalance();
            else betInput.value = (parseInt(betInput.value)||0) + parseInt(btn.dataset.val);
        });
    });

    btnRoll.addEventListener('click', async () => {
        if (isRolling) return;

        const amount = parseInt(betInput.value);
        const pred = parseInt(predInput.value);
        if(!amount || amount < 10) return alert("Mínimo $10");
        if(pred < 1 || pred > 10) return alert("Número entre 1 y 10");
        if(!Bank.spendFunds(amount)) return alert("Fondos insuficientes");

        isRolling = true;
        btnRoll.disabled = true;
        resultEl.textContent = "";
        resultEl.style.opacity = "0";

        // Animación visual en el gráfico
        let tempCounts = [...counts];
        for(let i=0; i<10; i++) {
            const tempResult = Math.floor(Math.random()*10);
            tempCounts[tempResult]++;
            chart.data.datasets[0].data = tempCounts;
            chart.update('none');
            await new Promise(r => setTimeout(r, 100));
        }

        const result = Math.floor(Math.random()*10)+1;
        counts[result-1]++;
        chart.data.datasets[0].data = counts;
        chart.update();

        if(result === pred) {
            const win = amount * 10;
            Bank.addFunds(win);
            resultEl.textContent = `¡ACIERTO! SALIÓ EL ${result}. GANASTE $${win}`;
            resultEl.style.color = "var(--accent-green)";
        } else {
            resultEl.textContent = `SALIÓ EL ${result}. PERDISTE $${amount}`;
            resultEl.style.color = "var(--accent-red)";
        }

        resultEl.style.opacity = "1";
        resultEl.style.transition = "opacity 0.5s ease";

        isRolling = false;
        btnRoll.disabled = false;
    });
}
