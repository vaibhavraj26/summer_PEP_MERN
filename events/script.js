const child = document.querySelector('#child');
const grandParent = document.querySelector('#grandParent');
const parent = document.querySelector('#parent');
const body = document.querySelector('body');
const log = document.querySelector('#log');

function addLog(message) {
    const item = document.createElement('li');
    item.textContent = message;
    log.appendChild(item);
}

function logEvent(elementName, phase) {
    return function () {
        const message = `${elementName} - ${phase}`;
        console.log(message);
        addLog(message);
    };
}

child.addEventListener('click', logEvent('Child', 'capturing'), true);
child.addEventListener('click', logEvent('Child', 'bubbling'));

grandParent.addEventListener('click', logEvent('Grand Parent', 'capturing'), true);
grandParent.addEventListener('click', logEvent('Grand Parent', 'bubbling'));

parent.addEventListener('click', logEvent('Parent', 'capturing'), true);
parent.addEventListener('click', logEvent('Parent', 'bubbling'));

body.addEventListener('click', logEvent('Body', 'capturing'), true);
body.addEventListener('click', logEvent('Body', 'bubbling'));

addLog('Click a box to start the event flow.');