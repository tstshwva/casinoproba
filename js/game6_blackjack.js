/* js/game6_blackjack.js - Blackjack Premium con Animación Premium */

function initGame6(container) {
    let deck = [];
    let playerHand = [];
    let dealerHand = [];
    let currentBet = 0;
    let isGameOver = true;

    container.innerHTML = `
        <div class="blackjack-wrapper" style="display:flex; flex-direction:column; align-items:center; gap:30px; width:100%">
            <div class="blackjack-table">
                <div class="blackjack-shoe"></div>
                
                <div id="dealer-arm-container" class="dealer-arm-container">
                    <div class="dealer-arm"></div>
                    <div class="dealer-hand"></div>
                </div>
                
                <div class="myth-info">
                    <h3 class="gold-text">PRO BLACKJACK</h3>
                </div>

                <div class="dealer-area" style="width:100%; margin-top:20px">
                    <div class="hand-label">CRUPIER <span id="dealer-score"></span></div>
                    <div id="dealer-cards" class="cards-display"></div>
                </div>

                <div class="betting-zone">
                    <div id="chip-stack" class="chip-stack" style="position:relative; width:100%; height:100%"></div>
                </div>

                <div id="bj-status" class="bj-status" style="margin: 20px 0; font-weight: 800; font-size: 1.5rem; text-shadow: 0 0 10px #000">PREPARA TU APUESTA</div>

                <div class="player-area" style="width:100%">
                    <div id="player-cards" class="cards-display"></div>
                    <div class="hand-label">TU MANO <span id="player-score"></span></div>
                </div>
            </div>

            <!-- CONTROLES FUERA DE LA MESA -->
            <div id="bj-controls-external" style="width:100%; max-width:500px; background:rgba(0,0,0,0.4); padding:20px; border-radius:20px; border:1px solid var(--accent-gold-glow)">
                <div id="bet-area-bj">
                    <div class="bet-panel-universal" style="margin:0; background:none; border:none; box-shadow:none; padding:0">
                        <div class="bet-header" style="justify-content:center; margin-bottom:15px">
                            <span style="color:var(--accent-gold); font-size:1.2rem">APUESTA SELECCIONADA: $<span id="display-bet" style="font-size:1.5rem">0</span></span>
                        </div>

                        <div class="quick-bet-btns">
                            <button class="btn-quick" data-val="10">+10</button>
                            <button class="btn-quick" data-val="100">+100</button>
                            <button class="btn-quick" data-val="500">+500</button>
                            <button class="btn-quick" id="btn-clear-bet" style="border-color:var(--accent-red); color:var(--accent-red)">BORRAR</button>
                        </div>

                        <button id="btn-deal" class="btn-play" style="width:100%; padding:1.5rem; font-size:1.2rem">EMPEZAR JUEGO (DEAL)</button>
                    </div>
                </div>

                <div id="play-area-bj" style="display:none; gap:15px; justify-content:center">
                    <button id="btn-hit" class="btn-play" style="flex:1; background:rgba(255,255,255,0.1)">PEDIR (HIT)</button>
                    <button id="btn-stand" class="btn-play btn-gold" style="flex:1; border-color:var(--accent-gold); color:var(--accent-gold)">PLANTARSE (STAND)</button>
                </div>
            </div>
        </div>
    `;

    const dealerCardsEl = document.getElementById('dealer-cards');
    const playerCardsEl = document.getElementById('player-cards');
    const dealerScoreEl = document.getElementById('dealer-score');
    const playerScoreEl = document.getElementById('player-score');
    const statusEl = document.getElementById('bj-status');
    const displayBet = document.getElementById('display-bet');
    const chipStack = document.getElementById('chip-stack');
    const betArea = document.getElementById('bet-area-bj');
    const playArea = document.getElementById('play-area-bj');
    const dealerArmContainer = document.getElementById('dealer-arm-container');

    let currentBetValue = 0;

    function updateChips() {
        chipStack.innerHTML = '';
        const numChips = Math.min(Math.floor(currentBetValue / 10), 20);
        for(let i=0; i<numChips; i++) {
            const chip = document.createElement('div');
            const val = currentBetValue > 500 ? 'gold' : (currentBetValue > 100 ? 'blue' : 'red');
            chip.className = `casino-chip chip-${val}`;
            chip.style.bottom = `${i * 5}px`;
            chip.style.left = `calc(50% - 27px + ${Math.sin(i)*2}px)`;
            chip.textContent = currentBetValue >= 100 ? Math.floor(currentBetValue/numChips) : '10';
            chipStack.appendChild(chip);
        }
        displayBet.textContent = currentBetValue;
    }

    document.querySelectorAll('.btn-quick').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.id === 'btn-clear-bet') {
                currentBetValue = 0;
            } else {
                currentBetValue += parseInt(btn.dataset.val);
            }
            updateChips();
        });
    });

    function createDeck() {
        const suits = ['♠', '♥', '♦', '♣'];
        const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
        deck = [];
        for (let s of suits) {
            for (let v of values) {
                deck.push({ v, s, color: (s === '♥' || s === '♦') ? 'var(--accent-red)' : '#000' });
            }
        }
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
    }

    function getVal(c) {
        if (['J', 'Q', 'K'].includes(c.v)) return 10;
        if (c.v === 'A') return 11;
        return parseInt(c.v);
    }

    function getScore(hand) {
        let s = 0, a = 0;
        for (let c of hand) {
            s += getVal(c);
            if (c.v === 'A') a++;
        }
        while (s > 21 && a > 0) {
            s -= 10;
            a--;
        }
        return s;
    }

    async function addCardToEl(card, el, isHidden = false) {
        const shoe = document.querySelector('.blackjack-shoe');
        const shoeRect = shoe.getBoundingClientRect();
        
        const cardEl = document.createElement('div');
        cardEl.className = 'bj-card flying';
        if (isHidden) cardEl.classList.add('hidden-card');

        // 1. EL BRAZO SE MUEVE AL SHOE
        dealerArmContainer.classList.add('dealing');
        await new Promise(r => setTimeout(r, 500));

        // 2. AGARRA LA CARTA
        dealerArmContainer.classList.add('grabbing');
        
        cardEl.style.position = 'fixed';
        cardEl.style.top = `${shoeRect.top + 20}px`;
        cardEl.style.left = `${shoeRect.left + 10}px`;
        cardEl.style.zIndex = '3000';
        cardEl.style.transform = 'rotate(-10deg)';
        document.body.appendChild(cardEl);
        
        await new Promise(r => setTimeout(r, 250));

        // 3. TRANSPORTE
        const targetCount = el.children.length;
        const elRect = el.getBoundingClientRect();
        const destX = elRect.left + (elRect.width / 2) - 47 + (targetCount * 25);
        const destY = elRect.top;

        cardEl.style.transition = 'all 0.7s cubic-bezier(0.19, 1, 0.22, 1)';
        cardEl.style.top = `${destY}px`;
        cardEl.style.left = `${destX}px`;
        cardEl.style.transform = 'rotate(0deg)';

        await new Promise(r => setTimeout(r, 700));

        // 4. ASENTAR (Soltar)
        dealerArmContainer.classList.remove('grabbing');
        dealerArmContainer.classList.add('placing');
        
        cardEl.style.transform = 'scale(1.05)';
        setTimeout(() => cardEl.style.transform = 'scale(1)', 200);

        await new Promise(r => setTimeout(r, 300));

        // 5. REGRESAR Y FINALIZAR
        if (!isHidden) {
            cardEl.style.color = card.color;
            cardEl.innerHTML = `
                <div style="font-size: 1.2rem; padding: 8px">${card.v}</div>
                <div style="text-align:center; font-size:3rem">${card.s}</div>
                <div style="font-size: 1.2rem; padding: 8px; text-align: right; transform: rotate(180deg)">${card.v}</div>
            `;
        }

        cardEl.classList.remove('flying');
        cardEl.style.position = 'relative';
        cardEl.style.top = '0';
        cardEl.style.left = '0';
        cardEl.style.marginLeft = targetCount > 0 ? '-65px' : '0';
        el.appendChild(cardEl);
        
        dealerArmContainer.classList.remove('placing');
        // No quitamos 'dealing' aquí para que el brazo no desaparezca entre cartas
        await new Promise(r => setTimeout(r, 100));
    }

    document.getElementById('btn-deal').onclick = async () => {
        if (currentBetValue < 10) return alert("Apuesta mínima $10");
        if (!Bank.spendFunds(currentBetValue)) return alert("Fondos insuficientes");

        // MOVER FICHAS AL POZO
        chipStack.classList.add('moving-to-pot');
        await new Promise(r => setTimeout(r, 600));

        currentBet = currentBetValue;
        isGameOver = false;
        betArea.style.display = 'none';
        playArea.style.display = 'none';
        statusEl.textContent = "REPARTIENDO...";
        statusEl.style.color = "white";
        
        dealerCardsEl.innerHTML = '';
        playerCardsEl.innerHTML = '';
        dealerScoreEl.textContent = '';
        playerScoreEl.textContent = '';

        createDeck();
        playerHand = [deck.pop(), deck.pop()];
        dealerHand = [deck.pop(), deck.pop()];

        // El brazo baja una sola vez para el reparto inicial
        await addCardToEl(playerHand[0], playerCardsEl);
        await addCardToEl(dealerHand[0], dealerCardsEl);
        await addCardToEl(playerHand[1], playerCardsEl);
        await addCardToEl(dealerHand[1], dealerCardsEl, true);

        // Subir brazo al terminar el reparto inicial
        dealerArmContainer.classList.remove('dealing');

        playerScoreEl.textContent = getScore(playerHand);
        dealerScoreEl.textContent = "?";
        statusEl.textContent = "TU TURNO";
        playArea.style.display = 'flex';

        if (getScore(playerHand) === 21) stand();
    };

    document.getElementById('btn-hit').addEventListener('click', async () => {
        const card = deck.pop();
        playerHand.push(card);
        await addCardToEl(card, playerCardsEl);
        dealerArmContainer.classList.remove('dealing'); // Subir brazo después de cada HIT
        
        const score = getScore(playerHand);
        playerScoreEl.textContent = score;
        
        if (score > 21) {
            resolve('BUST');
        } else if (score === 21) {
            stand();
        }
    });

    document.getElementById('btn-stand').addEventListener('click', stand);

    async function stand() {
        playArea.style.display = 'none';
        statusEl.textContent = "TURNO DEL CRUPIER...";
        
        const hiddenCard = dealerCardsEl.querySelector('.hidden-card');
        const realCard = dealerHand[1];
        if (hiddenCard) {
            hiddenCard.classList.remove('hidden-card');
            hiddenCard.style.color = realCard.color;
            hiddenCard.innerHTML = `
                <div style="font-size: 1.2rem; line-height: 1; text-align: left">${realCard.v}</div>
                <div class="card-suit">${realCard.s}</div>
                <div style="font-size: 1.2rem; line-height: 1; text-align: right; transform: rotate(180deg)">${realCard.v}</div>
            `;
        }
        
        let ds = getScore(dealerHand);
        let ps = getScore(playerHand);
        dealerScoreEl.textContent = ds;
        await new Promise(r => setTimeout(r, 800));

        const shouldDealerHit = () => {
            if (ps > 21) return ds < 17;
            if (ds < 17) return true;
            if (ds < ps && ds < 21) return true;
            let hasAceAsEleven = false;
            let tempS = 0;
            for(let c of dealerHand) {
                if(c.v === 'A') { tempS += 11; hasAceAsEleven = true; }
                else tempS += getVal(c);
            }
            if (tempS === 17 && hasAceAsEleven) return true;
            return false;
        };

        while (shouldDealerHit()) {
            const card = deck.pop();
            dealerHand.push(card);
            await addCardToEl(card, dealerCardsEl);
            ds = getScore(dealerHand);
            dealerScoreEl.textContent = ds;
            await new Promise(r => setTimeout(r, 800));
        }

        dealerArmContainer.classList.remove('dealing'); // Subir brazo al terminar

        if (ds > 21) resolve('WIN');
        else if (ds > ps) resolve('LOSE');
        else if (ds < ps) resolve('WIN');
        else resolve('PUSH');
    }

    function resolve(res) {
        // RESET FICHAS
        chipStack.classList.remove('moving-to-pot');
        currentBetValue = 0;
        updateChips();

        if (res === 'WIN') {
            const win = currentBet * 2;
            Bank.addFunds(win);
            statusEl.textContent = `¡GANASTE $${win}!`;
            statusEl.style.color = "var(--accent-green)";
        } else if (res === 'LOSE' || res === 'BUST') {
            statusEl.textContent = res === 'BUST' ? "¡TE PASASTE! PERDISTE" : "PERDISTE";
            statusEl.style.color = "var(--accent-red)";
        } else {
            Bank.addFunds(currentBet);
            statusEl.textContent = "EMPATE (PUSH)";
            statusEl.style.color = "var(--accent-gold)";
        }
        
        isGameOver = true;
        setTimeout(() => {
            betArea.style.display = 'block';
            statusEl.textContent = "NUEVA APUESTA";
            statusEl.style.color = "white";
        }, 2500);
    }
}
