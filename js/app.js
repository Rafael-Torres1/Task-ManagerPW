const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

taskForm.addEventListener('submit', (e)=>{
    e.preventDefault();

    const textoTarefa = taskInput.value.trim();

    if(textoTarefa === '') return;

    const novaTarefa = document.createElement('li');

    novaTarefa.textContent = textoTarefa;

    taskList.appendChild(novaTarefa);

    taskInput.value = '';
    taskInput.focus();
})