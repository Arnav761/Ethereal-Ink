const toggleLangButton = document.getElementById('toggleLang');
const englishElements = document.querySelectorAll('.en');
const hindiElements = document.querySelectorAll('.hi');

let isHindi = false;

toggleLangButton.addEventListener('click', () => {
    isHindi = !isHindi; // Toggle the language state

    if (isHindi) {
        toggleLangButton.textContent = "Switch to English"; // Update button text
        englishElements.forEach(el => el.style.display = 'none'); // Hide English
        hindiElements.forEach(el => el.style.display = 'block'); // Show Hindi
    } else {
        toggleLangButton.textContent = "Switch to Hindi"; // Update button text
        englishElements.forEach(el => el.style.display = 'block'); // Show English
        hindiElements.forEach(el => el.style.display = 'none'); // Hide Hindi
    }
});
