const amountInput = document.getElementById('amount');
const fromSelect = document.getElementById('from-currency');
const toSelect = document.getElementById('to-currency');
const convertBtn = document.getElementById('convert-btn');
const swapBtn = document.getElementById('swap-btn');
const resultDiv = document.getElementById('result');
const rateInfoDiv = document.getElementById('rate-info');
const errorDiv = document.getElementById('error-msg');

const API_URL = 'https://api.exchangerate-api.com/v4/latest/';

async function populateCurrencies() {
  try {
    const response = await fetch(API_URL + 'USD');
    const data = await response.json();
    const currencies = Object.keys(data.rates);
    currencies.push('USD');
    currencies.sort();

    currencies.forEach(code => {
      const option1 = document.createElement('option');
      option1.value = code;
      option1.textContent = code;
      fromSelect.appendChild(option1);

      const option2 = document.createElement('option');
      option2.value = code;
      option2.textContent = code;
      toSelect.appendChild(option2);
    });

    fromSelect.value = 'USD';
    toSelect.value = 'INR';
  } catch (err) {
    errorDiv.textContent = 'Unable to load currency list. Check your internet connection.';
  }
}

async function convertCurrency() {
  const amount = parseFloat(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  errorDiv.textContent = '';
  resultDiv.textContent = '';
  rateInfoDiv.textContent = '';

  if (isNaN(amount) || amount < 0) {
    errorDiv.textContent = 'Please enter a valid amount.';
    return;
  }

  try {
    const response = await fetch(API_URL + from);
    const data = await response.json();
    const rate = data.rates[to];

    const converted = (amount * rate).toFixed(2);
    resultDiv.textContent = `${amount} ${from} = ${converted} ${to}`;
    rateInfoDiv.textContent = `1 ${from} = ${rate} ${to}`;
  } catch (err) {
    errorDiv.textContent = 'Conversion failed. Please try again.';
  }
}

swapBtn.addEventListener('click', () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
});

convertBtn.addEventListener('click', convertCurrency);

populateCurrencies();