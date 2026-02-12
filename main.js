const numbersContainer = document.querySelector('.numbers-container');
const generateBtn = document.getElementById('generate-btn');

const generateUniqueNumbers = (count, min, max) => {
    const numbers = new Set();
    while (numbers.size < count) {
        const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
        numbers.add(randomNumber);
    }
    return Array.from(numbers);
};

const displayNumbers = (numbers) => {
    numbersContainer.innerHTML = '';
    numbers.forEach(number => {
        const numberElement = document.createElement('div');
        numberElement.classList.add('number');
        numberElement.textContent = number;
        numbersContainer.appendChild(numberElement);
    });
};

const generateAndDisplayNumbers = () => {
    const totoNumbers = generateUniqueNumbers(6, 1, 49);
    displayNumbers(totoNumbers);
};

generateBtn.addEventListener('click', generateAndDisplayNumbers);

// Initial generation on page load
generateAndDisplayNumbers();
