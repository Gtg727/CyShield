document.addEventListener('DOMContentLoaded', () => {
    
    // Tab Switching for Scanner
    const typeBtns = document.querySelectorAll('.type-btn');
    const inputGroups = {
        email: document.getElementById('email-input'),
        url: document.getElementById('url-input'),
        prompt: document.getElementById('prompt-input')
    };

    typeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update buttons
            typeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update inputs
            const type = btn.dataset.type;
            Object.values(inputGroups).forEach(group => group.classList.add('hidden'));
            inputGroups[type].classList.remove('hidden');
            
            // Focus the visible input
            const inputElement = inputGroups[type].querySelector('input, textarea');
            if(inputElement) inputElement.focus();
        });
    });

    // Scan Execution Simulation
    const scanBtn = document.getElementById('scan-btn');
    const overlay = document.getElementById('scan-overlay');
    const resultsPanel = document.getElementById('results-panel');

    scanBtn.addEventListener('click', () => {
        // Show scan overlay
        overlay.classList.remove('hidden');
        resultsPanel.classList.add('hidden');

        // Simulate network/AI processing delay
        setTimeout(() => {
            overlay.classList.add('hidden');
            showResults();
        }, 2500);
    });

    function showResults() {
        resultsPanel.classList.remove('hidden');
        // Small delay to allow display:block to apply before animating opacity/transform if added in CSS
        
        // Animate circular progress
        const circle = document.querySelector('.progress-ring-circle');
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = `${circumference}`;

        const progress = 92; // Simulated risk score
        const offset = circumference - (progress / 100) * circumference;
        
        // Trigger reflow
        circle.getBoundingClientRect();
        
        circle.style.strokeDashoffset = offset;

        // Animate count up
        const scoreVal = document.querySelector('.score-value');
        let current = 0;
        const interval = setInterval(() => {
            if(current >= progress) {
                clearInterval(interval);
                scoreVal.textContent = progress;
            } else {
                current += 2;
                scoreVal.textContent = current;
            }
        }, 20);
        
        // Smooth scroll to results
        resultsPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});
