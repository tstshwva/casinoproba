/* js/bank.js - Sistema de Banco Central y Rescate */

const Bank = {
    initialAmount: 100000,
    minThreshold: 100,
    rescueTime: 24 * 60 * 60 * 1000, // 24 horas en ms

    init() {
        if (!localStorage.getItem('casino_balance')) {
            localStorage.setItem('casino_balance', this.initialAmount);
        }
        this.updateUI();
        this.checkRescueStatus();
        setInterval(() => this.checkRescueStatus(), 1000);
    },

    getBalance() {
        return parseFloat(localStorage.getItem('casino_balance'));
    },

    addFunds(amount) {
        let current = this.getBalance();
        localStorage.setItem('casino_balance', current + amount);
        this.updateUI();
        
        const el = document.getElementById('global-balance');
        if (el) {
            el.classList.remove('update-glow');
            void el.offsetWidth; // trigger reflow
            el.classList.add('update-glow');
            setTimeout(() => el.classList.remove('update-glow'), 500);
        }
    },

    spendFunds(amount) {
        let current = this.getBalance();
        if (current >= amount) {
            localStorage.setItem('casino_balance', current - amount);
            this.updateUI();
            return true;
        }
        return false;
    },

    updateUI() {
        const display = document.getElementById('global-balance');
        if (display) {
            const balance = this.getBalance();
            display.textContent = `$${balance.toLocaleString()}`;
            display.style.color = balance < this.minThreshold ? "var(--accent-red)" : "var(--accent-gold)";
        }
    },

    checkRescueStatus() {
        const balance = this.getBalance();
        const timerEl = document.getElementById('rescue-timer');
        const clockEl = document.getElementById('timer-clock');

        if (balance < this.minThreshold) {
            let rescueDate = localStorage.getItem('rescue_date');
            
            if (!rescueDate) {
                // Iniciar cuenta regresiva si no existe
                const targetDate = Date.now() + this.rescueTime;
                localStorage.setItem('rescue_date', targetDate);
                rescueDate = targetDate;
            }

            const now = Date.now();
            const distance = rescueDate - now;

            if (distance <= 0) {
                // TIEMPO CUMPLIDO: Entregar rescate
                localStorage.setItem('casino_balance', this.initialAmount);
                localStorage.removeItem('rescue_date');
                timerEl.classList.add('hidden');
                this.updateUI();
                alert("🎁 ¡BANCO CENTRAL: Has recibido tu rescate de $100,000!");
            } else {
                // Mostrar reloj
                timerEl.classList.remove('hidden');
                clockEl.textContent = this.formatTime(distance);
            }
        } else {
            timerEl.classList.add('hidden');
            localStorage.removeItem('rescue_date');
        }
    },

    formatTime(ms) {
        const hours = Math.floor(ms / (1000 * 60 * 60));
        const mins = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((ms % (1000 * 60)) / 1000);
        return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
};

// Auto-inicializar
document.addEventListener('DOMContentLoaded', () => Bank.init());
