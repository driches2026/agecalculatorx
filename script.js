document.addEventListener('DOMContentLoaded', function() {
    const birthdateInput = document.getElementById('birthdate');
    const calculateBtn = document.getElementById('calculate');
    const resetBtn = document.getElementById('reset');
    const warning = document.getElementById('warning');
    const result = document.getElementById('result');
    const ageDisplay = document.getElementById('age-display');
    const status = document.getElementById('status');

    calculateBtn.addEventListener('click', calculateAge);
    resetBtn.addEventListener('click', resetForm);
    birthdateInput.addEventListener('change', hideWarning);

    function calculateAge() {
        const birthdateStr = birthdateInput.value;
        
        if (!birthdateStr) {
            showWarning();
            return;
        }

        const birthdate = new Date(birthdateStr);
        const today = new Date();

        // Validate: no future date
        if (birthdate > today) {
            showWarning('Please select a valid past date.');
            return;
        }

        const ageInMs = today - birthdate;
        const ageDate = new Date(ageInMs);

        // Calculate years, months, days
        let years = today.getFullYear() - birthdate.getFullYear();
        let months = today.getMonth() - birthdate.getMonth();
        let days = today.getDate() - birthdate.getDate();

        if (days < 0) {
            months--;
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        const ageText = `${years} years, ${months} months, ${days} days`;
        ageDisplay.textContent = ageText;

        // Check adult status
        const isAdult = years >= 18;
        status.textContent = isAdult ? '✅ You are an adult (18+)' : '⚠️ You are under 18';
        status.className = `status ${isAdult ? 'adult' : 'underage'}`;

        // Show result, hide warning
        result.classList.remove('hidden');
        warning.classList.add('hidden');
    }

    function showWarning(message = 'Please select a date of birth.') {
        warning.textContent = message;
        warning.classList.remove('hidden');
        result.classList.add('hidden');
    }

    function hideWarning() {
        warning.classList.add('hidden');
    }

    function resetForm() {
        birthdateInput.value = '';
        result.classList.add('hidden');
        warning.classList.add('hidden');
    }
});
