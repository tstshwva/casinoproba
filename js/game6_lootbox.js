/* js/game6_lootbox.js - Loot box simulator con Animación Premium */

function initGame6(container) {
    let totalCards = 0;
    let decksBought = 0;
    let inventory = { common: 0, rare: 0, epic: 0, legendary: 0 };
    let isOpening = false;

    container.innerHTML = `
        <div class="lootbox-game">
            <div class="myth-info">
                <h3 class="gold-text">LUXURY LOOTBOX - BY SECLON COMPANY</h3>
                <p>La probabilidad acumulada es una ilusión. Cada carta tiene un 5% fijo de ser Legendaria.</p>
            </div>

            <div class="game-top" style="display:flex; justify-content:space-between; margin-bottom:2rem; background:rgba(0,0,0,0.2); padding:1.5rem; border-radius:12px; border:1px solid rgba(255,255,255,0.05)">
                <div class="progress-card" style="text-align:left">
                    <p style="font-size:0.7rem; color:var(--text-muted); font-weight:700">COLECCIÓN TOTAL</p>
                    <p style="font-family:'Bebas Neue'; font-size:1.5rem; color:var(--accent-gold)"><span id="loot-total">0</span> CARTAS</p>
                </div>
                <div class="deck-stats" style="text-align:right">
                    <p style="font-size:0.7rem; color:var(--text-muted); font-weight:700">MAZOS ABIERTOS</p>
                    <p style="font-family:'Bebas Neue'; font-size:1.5rem; color:var(--text-main)"><span id="loot-decks">0</span></p>
                </div>
            </div>

            <div id="gacha-display" class="gacha-display">
                <div class="pack-visual">📦</div>
                <p id="loot-status" style="margin-top:15px; font-family:'Montserrat'; font-weight:700; letter-spacing:1px">¡SUERTE CON TU APUESTA!</p>
            </div>

            <div class="inventory-grid">
                <div class="inv-item common">COMÚN (80%) <span id="inv-common">0</span></div>
                <div class="inv-item rare">RARO (50%) <span id="inv-rare">0</span></div>
                <div class="inv-item epic">ÉPICO (20%) <span id="inv-epic">0</span></div>
                <div class="inv-item legendary">LEGENDARIO (5%) <span id="inv-legendary">0</span></div>
            </div>

            <div class="bet-panel-universal">
                <div class="bet-header">
                    <span>COSTO POR MAZO (10 CARTAS)</span>
                    <span style="color:white">$100</span>
                </div>

                <div class="bet-input-group">
                    <p style="font-family:'Bebas Neue'; font-size:1.2rem; color:var(--accent-gold); text-align:center">1 MAZO = $100</p>
                </div>

                <div class="quick-bet-btns">
                    <button class="btn-quick" id="btn-buy-1">COMPRAR 1</button>
                    <button class="btn-quick" id="btn-buy-10" style="background:rgba(229,185,95,0.1); border-color:var(--accent-gold); color:var(--accent-gold)">COMPRAR 10 (AHORRA 10%)</button>
                </div>
            </div>

            <div id="game-result" class="game-result-overlay"></div>
        </div>
    `;

    const deckDisplay = document.getElementById('loot-decks');
    const totalDisplay = document.getElementById('loot-total');
    const gachaDisplay = document.getElementById('gacha-display');
    const statusMsg = document.getElementById('loot-status');
    const resultEl = document.getElementById('game-result');

    async function openPacks(count) {
        if (isOpening) return;
        
        const cost = count === 1 ? 100 : 900;
        if (!Bank.spendFunds(cost)) return alert("Fondos insuficientes");

        isOpening = true;
        decksBought += count;
        deckDisplay.textContent = decksBought;
        resultEl.textContent = "";

        gachaDisplay.classList.add('opening');
        statusMsg.textContent = count === 1 ? "ABRIENDO MAZO..." : "ABRIENDO 10 MAZOS...";

        await new Promise(r => setTimeout(r, 2500));
        
        let foundLegendary = 0;
        for (let i = 0; i < count * 10; i++) {
            const rand = Math.random() * 100;
            totalCards++;

            if (rand < 5) {
                inventory.legendary++;
                foundLegendary++;
                // Bonus por legendaria
                Bank.addFunds(500); 
            } else if (rand < 25) { 
                inventory.epic++;
            } else if (rand < 75) { 
                inventory.rare++;
            } else {
                inventory.common++;
            }
        }

        gachaDisplay.classList.remove('opening');

        if (foundLegendary > 0) {
            gachaDisplay.classList.add('legendary-glow');
            statusMsg.innerHTML = `¡INCREÍBLE! ¡${foundLegendary} LEGENDARIAS! ✨`;
            statusMsg.style.color = "var(--accent-gold)";
            resultEl.textContent = `BONUS: +$${foundLegendary * 500}`;
            resultEl.style.color = "var(--accent-green)";
        } else {
            gachaDisplay.classList.remove('legendary-glow');
            statusMsg.textContent = "ABIERTO CON ÉXITO";
            statusMsg.style.color = "var(--text-main)";
        }

        updateUI();

        setTimeout(() => {
            isOpening = false;
        }, 500);
    }

    function updateUI() {
        totalDisplay.textContent = totalCards;
        document.getElementById('inv-common').textContent = inventory.common;
        document.getElementById('inv-rare').textContent = inventory.rare;
        document.getElementById('inv-epic').textContent = inventory.epic;
        document.getElementById('inv-legendary').textContent = inventory.legendary;
    }

    document.getElementById('btn-buy-1').addEventListener('click', () => openPacks(1));
    document.getElementById('btn-buy-10').addEventListener('click', () => openPacks(10));
}
