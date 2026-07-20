const title = document.getElementById('title');
const message = document.getElementById('message');
const changeTextBtn = document.getElementById('changeTextBtn');
const toggleBoxBtn = document.getElementById('toggleBoxBtn');
const itemInput = document.getElementById('itemInput');
const addItemBtn = document.getElementById('addItemBtn');
const itemList = document.getElementById('itemList');
const box = document.getElementById('box');

changeTextBtn.addEventListener('click', function () {
    title.textContent = 'DOM Updated';
    message.textContent = 'This text was changed using JavaScript and DOM selection.';
});

toggleBoxBtn.addEventListener('click', function () {
    box.classList.toggle('highlight');
});

addItemBtn.addEventListener('click', function () {
    const value = itemInput.value.trim();

    if (!value) {
        return;
    }

    const li = document.createElement('li');
    li.textContent = value;
    itemList.appendChild(li);
    itemInput.value = '';
    itemInput.focus();
});