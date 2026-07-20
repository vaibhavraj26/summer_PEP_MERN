const button = document.getElementById('fetchButton');
const dataContainer = document.getElementById('data');

button.addEventListener('click', async () => {
    try {
        dataContainer.innerHTML = '<p class="status">Loading todos...</p>';

        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        const data = await response.json();

        dataContainer.innerHTML = '';

        data.slice(0, 5).forEach((todo) => {
            const card = document.createElement('div');
            card.className = 'todo-card';

            const title = document.createElement('h2');
            title.textContent = todo.title;

            const meta = document.createElement('p');
            meta.textContent = `Task ID: ${todo.id} | User: ${todo.userId}`;

            const status = document.createElement('p');
            status.textContent = todo.completed ? 'Status: Completed' : 'Status: Pending';

            card.appendChild(title);
            card.appendChild(meta);
            card.appendChild(status);
            dataContainer.appendChild(card);
        });
    } catch (error) {
        dataContainer.innerHTML = '<p class="status">Something went wrong while loading todos.</p>';
        console.error(error);
    }
});