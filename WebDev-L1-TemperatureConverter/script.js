const input = document.getElementById('temperature');
const unit = document.getElementById('unit');
const message = document.getElementById('message');
const outputs = {
  C: document.getElementById('celsius'),
  F: document.getElementById('fahrenheit'),
  K: document.getElementById('kelvin')
};

function format(value) {
  return `${value.toFixed(2)}°`;
}

function convertTemperature() {
  const rawValue = input.value.trim();
  if (rawValue === '') {
    message.textContent = 'Please enter a temperature value.';
    clearResults();
    return;
  }
  const value = Number(rawValue);
  if (!Number.isFinite(value)) {
    message.textContent = 'Please enter a valid numeric value.';
    clearResults();
    return;
  }

  let celsius;
  if (unit.value === 'C') celsius = value;
  else if (unit.value === 'F') celsius = (value - 32) * 5 / 9;
  else celsius = value - 273.15;

  if (celsius < -273.15 - 1e-10) {
    message.textContent = 'That value is below absolute zero. Please enter a physically valid temperature.';
    clearResults();
    return;
  }

  const fahrenheit = (celsius * 9 / 5) + 32;
  const kelvin = celsius + 273.15;
  outputs.C.textContent = `${celsius.toFixed(2)} °C`;
  outputs.F.textContent = `${fahrenheit.toFixed(2)} °F`;
  outputs.K.textContent = `${kelvin.toFixed(2)} K`;
  message.textContent = 'Conversion completed successfully.';
}

function clearResults() {
  Object.values(outputs).forEach(output => output.textContent = '—');
}

document.getElementById('convert').addEventListener('click', convertTemperature);
input.addEventListener('keydown', event => {
  if (event.key === 'Enter') convertTemperature();
});
