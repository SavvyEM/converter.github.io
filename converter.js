const RATES = {

}

fetch('https://www.cbr-xml-daily.ru/daily_json.js').then(function (result) {
  return result.json();
}).then(function (data) {
  RATES.USD = data.Valute.USD.Value;
  RATES.EUR = data.Valute.EUR.Value;
  RATES.BYN = data.Valute.BYN.Value;
  RATES.GBP = data.Valute.GBP.Value;
  RATES.AED = data.Valute.AED.Value;
  RATES.KZT = data.Valute.KZT.Value;
  RATES.CNY = data.Valute.CNY.Value;
  RATES.TRY = data.Valute.TRY.Value;
  RATES.UAH = data.Valute.UAH.Value;
})

function convert(rub, currently) {
  if (!RATES[currently]) {
    return null;
  }

  if (rub === 0) {
    return null;
  }

  return (rub * RATES[currently]).toFixed(4)
}

function convertToInt(noRub, currency) {
  if (!RATES[currency]) {
    return null;
  }

  if (noRub === 0) {
    return null;
  }

  return (noRub / RATES[currency]).toFixed(4)
}