const valueInputNode = document.querySelector('.js-input');
const currencySelectorNode = document.querySelector('.js-currency-selector');
const outputNode = document.querySelector('.js-output');
const valueInputNode1 = document.querySelector('.js-input-1');
const currencySelectorNode1 = document.querySelector('.js-currency-selector-1');
const outputNode1 = document.querySelector('.js-output-1');


valueInputNode.addEventListener('input', function () {
  const rub = Number(valueInputNode.value);
  const currency = currencySelectorNode.value;
  const result = convert(rub, currency);

  outputNode.innerText = result;
});

currencySelectorNode.addEventListener('change', function () {
  const rub = Number(valueInputNode.value);
  const currency = currencySelectorNode.value;
  const result = convert(rub, currency);

  outputNode.innerText = result;
})

valueInputNode1.addEventListener('input', function () {
  const noRub = Number(valueInputNode1.value);
  const currency = currencySelectorNode1.value;
  const result = convertToInt(noRub, currency);

  outputNode1.innerText = result;
})

currencySelectorNode1.addEventListener('change', function () {
  const noRub = Number(valueInputNode1.value);
  const currency = currencySelectorNode1.value;
  const result = convertToInt(noRub, currency);

  outputNode1.innerText = result;
})