(() => {
  const figure = document.querySelector('[data-model]');
  if (!figure) return;
  const slider = figure.querySelector('input');
  const output = figure.querySelector('output');
  const caption = figure.querySelector('.result');
  const description = figure.querySelector('desc');
  function draw() {
    const value = slider.valueAsNumber;
    output.value = value.toFixed(2);
    if (figure.dataset.model === 'relu') {
      const u = Math.min(value, 1 / 3);
      const edge = 138 - 120 * u;
      const peak = 18 + 240 * u;
      figure.querySelector('.fit').setAttribute('d', 'M38 ' + edge + 'L184 ' + peak + 'L330 ' + edge);
      caption.textContent = value >= 1 / 3 ? 'No corner · Constant fit of 1/3' :
        'Slope jump −' + (2 - 6 * u).toFixed(2) + ' · One corner';
      description.textContent = 'Fitted heights from left to right are ' +
        [u, 1 - 2 * u, u].map(x => x.toFixed(3)).join(', ') + '.';
    } else {
      const recovered = 1 / (value * value);
      const lost = 1 - recovered;
      const percent = (lost * 100).toFixed(2) + '%';
      figure.querySelector('.lost').setAttribute('width', String(354 * lost));
      figure.querySelector('.label-lost').textContent = percent + ' unrecovered';
      figure.querySelector('.label-found').textContent = (100 * recovered).toFixed(2) + '% recovered';
      caption.textContent = 'One missing direction · Root at −' + (1 / value).toFixed(3);
      description.textContent = 'At θ = ' + value.toFixed(2) + ', ' + percent + ' of the current shock variance remains unrecovered.';
    }
    slider.setAttribute('aria-valuetext', output.value + '. ' + description.textContent);
  }
  slider.addEventListener('input', draw);
  draw();
})();
