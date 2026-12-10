const form = document.querySelector('form');
const val1 = document.getElementById('first');
const val2 = document.getElementById('second');
const Result = document.getElementById('result');
form.addEventListener('submit',(e) => {
    e.preventDefault();

    const number1 =  Number(val1.value);
    const number2 =  Number(val2.value);

    Result.textContent = `Result is: ${number1+number2}`;
});