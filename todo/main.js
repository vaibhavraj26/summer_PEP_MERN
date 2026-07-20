    const title = document.getElementById("title");
        const description = document.getElementById("description");
        const button = document.querySelector("button");
        const todoList = document.querySelector(".todo-list"); 

        button.addEventListener("click", function() {
            const taskTitle = title.value.trim();
            const taskDescription = description.value.trim();

            if (taskTitle && taskDescription) {
                const listItem = document.createElement("li");
                listItem.innerHTML = `<strong>${taskTitle}</strong>: ${taskDescription}`;
                todoList.appendChild(listItem);

                title.value = "";
                description.value = "";
            }
        });