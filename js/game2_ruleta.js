/* js/game2_ruleta.js - Ruleta Europea con Animación Premium */

function initGame2(container) {
    let selectedColor = null;
    const debtLimit = -1000;
    let isSpinning = false;

    // Números de la ruleta en orden (Europea)
    const rouletteNumbers = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
    
    const getNumberColor = (num) => {
        if (num === 0) return 'green';
        const reds = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
        return reds.includes(num) ? 'red' : 'black';
    };

    // Generar el SVG de la ruleta
    const generateWheelSVG = () => {
        const size = 300;
        const center = size / 2;
        const radius = size / 2 - 5;
        const innerRadius = radius * 0.6;
        const totalSegments = 37;
        const anglePerSegment = 360 / totalSegments;

        let segments = '';
        rouletteNumbers.forEach((num, i) => {
            const startAngle = i * anglePerSegment - 90 - (anglePerSegment / 2);
            const endAngle = (i + 1) * anglePerSegment - 90 - (anglePerSegment / 2);
            
            const x1 = center + radius * Math.cos(Math.PI * startAngle / 180);
            const y1 = center + radius * Math.sin(Math.PI * startAngle / 180);
            const x2 = center + radius * Math.cos(Math.PI * endAngle / 180);
            const y2 = center + radius * Math.sin(Math.PI * endAngle / 180);
            
            const ix1 = center + innerRadius * Math.cos(Math.PI * startAngle / 180);
            const iy1 = center + innerRadius * Math.sin(Math.PI * startAngle / 180);
            const ix2 = center + innerRadius * Math.cos(Math.PI * endAngle / 180);
            const iy2 = center + innerRadius * Math.sin(Math.PI * endAngle / 180);

            const color = getNumberColor(num) === 'green' ? '#00ff41' : (getNumberColor(num) === 'red' ? '#ff3131' : '#1a1a1a');
            
            segments += `
                <path d="M ${ix1} ${iy1} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} L ${ix2} ${iy2} A ${innerRadius} ${innerRadius} 0 0 0 ${ix1} ${iy1}" 
                      fill="${color}" stroke="rgba(255,255,255,0.1)" stroke-width="0.5" />
                <text x="${center + (radius - 15) * Math.cos(Math.PI * (startAngle + anglePerSegment/2) / 180)}" 
                      y="${center + (radius - 15) * Math.sin(Math.PI * (startAngle + anglePerSegment/2) / 180)}" 
                      fill="white" font-size="8" font-weight="bold" text-anchor="middle" alignment-baseline="middle"
                      transform="rotate(${(startAngle + anglePerSegment/2) + 90}, ${center + (radius - 15) * Math.cos(Math.PI * (startAngle + anglePerSegment/2) / 180)}, ${center + (radius - 15) * Math.sin(Math.PI * (startAngle + anglePerSegment/2) / 180)})">
                    ${num}
                </text>
            `;
        });

        return `
            <svg viewBox="0 0 ${size} ${size}" class="roulette-wheel-svg" id="wheel-svg">
                <circle cx="${center}" cy="${center}" r="${radius + 2}" fill="#222" stroke="#e5b95f" stroke-width="2" />
                ${segments}
                <circle cx="${center}" cy="${center}" r="${innerRadius}" fill="#111" stroke="#e5b95f" stroke-width="1" />
                <circle cx="${center}" cy="${center}" r="${innerRadius * 0.8}" fill="#222" />
                <text x="${center}" y="${center}" fill="#e5b95f" font-family="Bebas Neue" font-size="24" text-anchor="middle" alignment-baseline="middle">CASINO</text>
            </svg>
        `;
    };

    container.innerHTML = `
        <div class="roulette-game">
            <div class="myth-info">
                <h3 class="gold-text">RULETA ELITE - BY SECLON COMPANY</h3>
                <p>La ventaja de la casa es del 2.7%. ¿Podrás vencer a la estadística?</p>
            </div>

            <div class="game-main-area" style="display:flex; flex-direction:column; align-items:center">
                <div class="roulette-container">
                    <div id="roulette-wheel-wrapper">
                        ${generateWheelSVG()}
                    </div>
                    <div id="roulette-ball" class="roulette-ball" style="display:none"></div>
                    <div style="position:absolute; top:-10px; left:50%; transform:translateX(-50%); z-index:20; color:#e5b95f; font-size:2rem">▼</div>
                </div>

                <div class="bet-panel-universal">
                    <div class="bet-header">
                        <span>APUESTA DE RULETA</span>
                        <span id="mult-display" style="color:white">X2.0 / X14</span>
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

                    <p style="font-size:0.7rem; color:gray; margin-bottom:10px; text-align:center; font-weight:700">ELEGIR COLOR:</p>
                    <div class="color-selector" style="display:flex; gap:10px; margin-bottom:20px">
                        <button class="btn-color color-red" style="flex:1" data-color="red">ROJO</button>
                        <button class="btn-color color-black" style="flex:1" data-color="black">NEGRO</button>
                        <button class="btn-color color-green" style="flex:1" data-color="green">VERDE</button>
                    </div>

                    <button id="btn-spin" class="btn-play" style="width:100%">GIRAR RULETA</button>
                </div>

                <div id="game-result" class="game-result-overlay"></div>
            </div>
        </div>
    `;

    const wheelSvg = document.getElementById('wheel-svg');
    const ball = document.getElementById('roulette-ball');
    const betInput = document.getElementById('input-bet-amount');
    const btnSpin = document.getElementById('btn-spin');
    const resultEl = document.getElementById('game-result');
    const colorButtons = document.querySelectorAll('.btn-color');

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

    // Selección de color
    colorButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            colorButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedColor = btn.dataset.color;
        });
    });

    btnSpin.addEventListener('click', async () => {
        if (isSpinning) return;
        
        const amount = parseInt(betInput.value);
        if (!amount || amount < 10) return alert("Apuesta mínima: $10");
        if (!selectedColor) return alert("Selecciona un color");
        
        const balance = Bank.getBalance();
        if (balance - amount < debtLimit) return alert("Límite de deuda excedido (-$1000)");
        if (!Bank.spendFunds(amount)) return alert("Fondos insuficientes");

        isSpinning = true;
        btnSpin.disabled = true;
        resultEl.textContent = "";
        resultEl.style.opacity = "0";

        // Lógica del resultado: Selección de número aleatorio real (0-36)
        const winningNumber = Math.floor(Math.random() * 37);
        const winningColor = getNumberColor(winningNumber);

        // Animación de rotación corregida
        // Para que el índice 'i' quede arriba (-90deg), debemos rotar el disco:
        // R = 360*N - (i * anglePerSegment)
        const anglePerSegment = 360 / 37;
        const wheelRotation = 1440 + (360 - (rouletteNumbers.indexOf(winningNumber) * anglePerSegment));
        const ballRotation = -1440 * 2; // Gira en sentido contrario para efecto visual premium

        wheelSvg.classList.add('blur-spin');
        wheelSvg.style.transition = 'transform 5s cubic-bezier(0.05, 0.9, 0.1, 1)';
        wheelSvg.style.transform = `rotate(${wheelRotation}deg)`;

        ball.style.display = 'block';
        ball.style.transition = 'none';
        ball.style.transform = 'translate(-50%, -50%) rotate(0deg) translateY(-140px)';
        
        // Pequeño delay para que el navegador registre el reset de la bola
        setTimeout(() => {
            ball.style.transition = 'transform 5s cubic-bezier(0.1, 0.8, 0.2, 1)';
            ball.style.transform = `translate(-50%, -50%) rotate(${ballRotation}deg) translateY(-80px)`;
        }, 50);

        await new Promise(r => setTimeout(r, 4500));
        wheelSvg.classList.remove('blur-spin');

        // Mostrar resultado
        if (selectedColor === winningColor) {
            const mult = winningColor === 'green' ? 14 : 2;
            const win = amount * mult;
            Bank.addFunds(win);
            resultEl.textContent = `¡NÚMERO ${winningNumber} (${winningColor.toUpperCase()})! GANASTE $${win}`;
            resultEl.style.color = "var(--accent-green)";
        } else {
            resultEl.textContent = `¡NÚMERO ${winningNumber} (${winningColor.toUpperCase()})! PERDISTE $${amount}`;
            resultEl.style.color = "var(--accent-red)";
        }
        
        resultEl.style.opacity = "1";
        resultEl.style.transition = "opacity 0.5s ease";

        // Reset para siguiente giro
        setTimeout(() => {
            isSpinning = false;
            btnSpin.disabled = false;
            // Quitamos la transición para resetear sin que se vea el giro de vuelta
            wheelSvg.style.transition = 'none';
            const currentRotation = wheelRotation % 360;
            wheelSvg.style.transform = `rotate(${currentRotation}deg)`;
        }, 500);
    });
}
