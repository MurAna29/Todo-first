(function() {

    function createAppTitle(title) {
        let appTitle = document.createElement('h2');
        appTitle.innerHTML = title;
        return appTitle;
    }

    function createTodoItemForm() {
        let form = document.createElement('form');
        let input = document.createElement('input');
        let buttonWrapper = document.createElement('div');
        let button = document.createElement('button');

        form.classList.add('input-group', 'mb-3');
        input.classList.add('form-control');
        input.placeholder = 'Введите название нового дела';
        buttonWrapper.classList.add('input-group-append');
        button.classList.add('btn', 'btn-primary');
        button.textContent = 'Добавить дело';

        buttonWrapper.append(button);
        form.append(input);
        form.append(buttonWrapper);

        return {
            input,
            form,
            button,
        };
    }

    function createTodoList() {
        let list = document.createElement('ul');
        list.classList.add('list-group');
        return list;
    }

    function createTodoItem(name) {
        let item = document.createElement('li');
        let buttonGroup = document.createElement('div');
        let buttonDone = document.createElement('button');
        let buttonDelete = document.createElement('button');  

        item.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
        item.textContent = name;

        buttonGroup.classList.add('btn-group', 'btn-group-sm');
        buttonDone.classList.add('btn', 'btn-success');
        buttonDone.textContent = 'Готово';
        buttonDelete.classList.add('btn', 'btn-danger');
        buttonDelete.textContent = 'Удалить';

        buttonGroup.append(buttonDone);
        buttonGroup.append(buttonDelete);
        item.append(buttonGroup);

        return {
            item,
            buttonDone,
            buttonDelete,
        }
    } 

    function createTodoApp (container, title = 'Список дел') {
        let todoAppTitle = createAppTitle(title);
        let todoItemForm = createTodoItemForm();
        let todoList = createTodoList();

        container.append(todoAppTitle);
        container.append(todoItemForm.form);
        container.append(todoList);

        todoItemForm.form.addEventListener('submit', async function(e) {
            e.preventDefault();

            if (!todoItemForm.input.value) {
                return;
            }

            const response = await fetch('http://localhost:3000/api/todos', {
                method: 'POST',
                body: JSON.stringify({
                    name: todoItemForm.input.value.trim(),
                    owner: 'Мурат',
                }),
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            const todoItem = await response.json();

            let todoItemElement = createTodoItem(todoItem.name);

            todoItemElement.buttonDone.addEventListener('click', function() {
                todoItemElement.item.classList.toggle('list-group-item-success');
            });

            todoItemElement.buttonDelete.addEventListener('click', function() {
                if (confirm('Вы уверены')) {
                    todoItemElement.item.remove();
                }
            });

            todoList.append(todoItemElement.item);

            todoItemForm.input.value = '';
            
        })
    }

    window.createTodoApp = createTodoApp;

})();