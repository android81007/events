const divElem = document.querySelector('.rect_div');
const pElem = document.querySelector('.rect_p');
const spanElem = document.querySelector('.rect_span');
const eventsListElem = document.querySelector('.events-list');

const clearBtn = document.querySelector('.clear-btn');
const removeHandlersBtn = document.querySelector('.remove-handlers-btn');
const attachHandlersBtn = document.querySelector('.attach-handlers-btn');

const logEvent = (text, color) => {
  const span = document.createElement('span');
  span.style.color = color;
  span.style.marginLeft = '8px';
  span.textContent = text;
  eventsListElem.append(span);
};
const logDivGreen = () => logEvent('div', 'green');
const logDivGrey = () => logEvent('div', 'grey');

const logPGreen = () => logEvent('p', 'green');
const logPGrey = () => logEvent('p', 'grey');

const logSpanGreen = () => logEvent('span', 'green');
const logSpanGrey = () => logEvent('span', 'grey');

function addHandlers() {
  divElem.addEventListener('click', logDivGrey, true);
  divElem.addEventListener('click', logDivGreen);

  pElem.addEventListener('click', logPGrey, true);
  pElem.addEventListener('click', logPGreen);

  spanElem.addEventListener('click', logSpanGrey, true);
  spanElem.addEventListener('click', logSpanGreen);
}

function removeHandlers() {
  divElem.removeEventListener('click', logDivGrey, true);
  divElem.removeEventListener('click', logDivGreen);

  pElem.removeEventListener('click', logPGrey, true);
  pElem.removeEventListener('click', logPGreen);

  spanElem.removeEventListener('click', logSpanGrey, true);
  spanElem.removeEventListener('click', logSpanGreen);
}

clearBtn.addEventListener('click', () => {
  eventsListElem.innerHTML = '';
});

removeHandlersBtn.addEventListener('click', removeHandlers);
attachHandlersBtn.addEventListener('click', addHandlers);

addHandlers();
