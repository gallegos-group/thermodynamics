(() => {
  "use strict";

  const temperature = document.getElementById("temperature");
  const volume = document.getElementById("volume");
  const temperatureValue = document.getElementById("temperature-value");
  const volumeValue = document.getElementById("volume-value");
  const readout = document.getElementById("pressure");
  const canvas = document.getElementById("isotherm");
  const context = canvas.getContext("2d");
  const gasConstant = 8.314462618; // kPa L / (mol K)

  function draw(temperatureK, volumeL) {
    if (!context) return;

    const { width, height } = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const left = 50;
    const top = 28;
    const right = width - 15;
    const bottom = height - 45;
    const x = liters => left + ((liters - 5) / 20) * (right - left);
    const y = kPa => bottom - (kPa / 1000) * (bottom - top);

    context.font = "13px system-ui, sans-serif";
    context.fillStyle = "#1d2230";
    context.fillText("Pressure (kPa)", 2, 15);
    context.textAlign = "right";
    for (let pressure = 0; pressure <= 1000; pressure += 250) {
      context.strokeStyle = "#e4e1d9";
      context.beginPath();
      context.moveTo(left, y(pressure));
      context.lineTo(right, y(pressure));
      context.stroke();
      context.fillText(String(pressure), left - 7, y(pressure) + 4);
    }
    context.strokeStyle = "#5b6170";
    context.beginPath();
    context.moveTo(left, top);
    context.lineTo(left, bottom);
    context.lineTo(right, bottom);
    context.stroke();

    context.textAlign = "center";
    for (let liters = 5; liters <= 25; liters += 5) {
      context.fillText(String(liters), x(liters), bottom + 17);
    }
    context.fillText("Volume (L)", (left + right) / 2, height - 6);

    context.strokeStyle = "#8c0b42";
    context.lineWidth = 2.5;
    context.beginPath();
    context.moveTo(x(5), y(gasConstant * temperatureK / 5));
    for (let liters = 5.25; liters <= 25; liters += 0.25) {
      context.lineTo(x(liters), y(gasConstant * temperatureK / liters));
    }
    context.stroke();
    context.fillStyle = "#8c0b42";
    context.beginPath();
    context.arc(x(volumeL), y(gasConstant * temperatureK / volumeL), 5, 0, 2 * Math.PI);
    context.fill();
  }

  function update() {
    const temperatureK = temperature.valueAsNumber;
    const volumeL = volume.valueAsNumber;
    temperatureValue.textContent = temperatureK;
    volumeValue.textContent = volumeL.toFixed(1);
    temperature.setAttribute("aria-valuetext", temperatureK + " kelvin");
    volume.setAttribute("aria-valuetext", volumeL.toFixed(1) + " liters");
    readout.value = (gasConstant * temperatureK / volumeL).toFixed(1) + " kPa";
    draw(temperatureK, volumeL);
  }

  if (context) {
    canvas.hidden = false;
    new ResizeObserver(() => draw(temperature.valueAsNumber, volume.valueAsNumber)).observe(canvas);
  }
  for (const control of [temperature, volume]) {
    control.disabled = false;
    control.addEventListener("input", update);
  }
  update();
})();
