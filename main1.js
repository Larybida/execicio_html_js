const form = document.getElementById('form');
const inputA = document.getElementById('A');
const inputB = document.getElementById('B');
const successMessage = document.querySelector('.success-message');
const errorMessage = document.querySelector('.error-message');

form.addEventListener('submit', function(event) {
    event.preventDefault(); //Evita o envio do formulário

    const valorA = parseFloat(inputA.value);
    const valorB = parseFloat(inputB.value);

    if (valorB > valorA) {
        successMessage.style.display = 'block';
        errorMessage.style.display = 'none'

        //limpas os campos após sucesso
        inputA.value = '';
        inputB.value = '';

        //esconda a mensagem após 5 segundos 
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);

    } else {
        errorMessage.style.display = 'block';
        successMessage.style.display = 'none';
    }
});