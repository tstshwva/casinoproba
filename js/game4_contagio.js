/* js/game4_contagio.js - Contagio en el Salón con Apuestas Premium */

function initGame4(container) {
    let grid = [];
    let gridSize = 10;
    let selectedCell = null;
    let gameInterval = null;
    let infectionProb = 0.3;

    container.innerHTML = `
        <div class="infection-game">
            <div class="myth-info">
                <h3 class="gold-text">VIRAL SPREAD - BY SECLON COMPANY</h3>
                <p>Apuesta a que una persona se contagiará. La probabilidad es condicional al contacto.</p>
            </div>

            <div class="game-main-area" style="display:grid; grid-template-columns: 1fr 1fr; gap:20px; align-items:start">
                <div class="infection-grid" id="inf-grid"></div>

                <div class="bet-panel-universal" style="margin:0">
                    <div class="bet-header">
                        <span>APUESTA DE CONTAGIO</span>
                        <span style="color:white">X3.0</span>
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

                    <p style="font-size:0.7rem; color:gray; margin-bottom:10px" id="inf-msg">TOCA A ALGUIEN EN LA RED</p>
                    <button id="btn-start-sim" class="btn-play" style="width:100%">INICIAR Y APOSTAR</button>
                    
                    <div class="sim-controls" style="margin-top:15px; text-align:left; font-size:0.7rem">
                        <label>VIRULENCIA: <input type="range" id="range-prob" value="30"></label>
                    </div>
                </div>
            </div>
            <div id="game-result" class="game-result-overlay"></div>
        </div>
    `;

    const gridEl = document.getElementById('inf-grid');
    const betInput = document.getElementById('input-bet-amount');
    const btnStart = document.getElementById('btn-start-sim');
    const resultEl = document.getElementById('game-result');

    function createGrid() {
        grid = []; gridEl.innerHTML = '';
        gridEl.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
        for (let i = 0; i < gridSize * gridSize; i++) {
            const cell = { id: i, infected: false };
            grid.push(cell);
            const cellEl = document.createElement('div');
            cellEl.className = 'inf-cell';
            cellEl.innerHTML = '👤';
            cellEl.addEventListener('click', () => {
                if(gameInterval) return;
                document.querySelectorAll('.inf-cell').forEach(c => c.classList.remove('selected'));
                cellEl.classList.add('selected');
                selectedCell = i;
                document.getElementById('inf-msg').textContent = `SUJETO ${i} SELECCIONADO`;
            });
            gridEl.appendChild(cellEl);
        }
        infectCell(Math.floor(Math.random()*grid.length));
    }

    function infectCell(id) {
        grid[id].infected = true;
        const el = gridEl.children[id];
        el.classList.add('infected');
        el.innerHTML = '🤢';
    }

    document.querySelectorAll('.btn-quick').forEach(btn => {
        btn.addEventListener('click', () => {
            if(btn.id === 'btn-max-bet') betInput.value = Bank.getBalance();
            else betInput.value = (parseInt(betInput.value)||0) + parseInt(btn.dataset.val);
        });
    });

    btnStart.addEventListener('click', async () => {
        const amount = parseInt(betInput.value);
        if (!amount || amount < 10) return alert("Apuesta mínima: $10");
        if (selectedCell === null) return alert("Selecciona una persona");
        if (!Bank.spendFunds(amount)) return alert("Fondos insuficientes");

        btnStart.disabled = true;
        resultEl.textContent = "";
        infectionProb = document.getElementById('range-prob').value / 100;

        gameInterval = setInterval(() => {
            let newly = [];
            grid.forEach((cell, i) => {
                if(cell.infected) {
                    [i-1, i+1, i-gridSize, i+gridSize].forEach(n => {
                        if(n>=0 && n<grid.length && !grid[n].infected && Math.random() < infectionProb) newly.push(n);
                    });
                }
            });
            newly.forEach(n => infectCell(n));

            if(grid[selectedCell].infected) {
                const win = amount * 3;
                Bank.addFunds(win);
                resultEl.textContent = `¡CONTAGIADO! GANASTE $${win}`;
                resultEl.style.color = "var(--accent-green)";
                clearInterval(gameInterval);
                setTimeout(createGrid, 3000);
                btnStart.disabled = false;
                gameInterval = null;
            } else if(grid.every(c => c.infected)) {
                resultEl.textContent = "SIMULACIÓN COMPLETADA";
                clearInterval(gameInterval);
                setTimeout(createGrid, 3000);
                btnStart.disabled = false;
                gameInterval = null;
            }
        }, 500);
    });

    createGrid();
}
