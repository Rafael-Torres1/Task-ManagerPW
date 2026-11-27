const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');


taskForm.addEventListener('submit', (e)=>{
    e.preventDefault();

    const textoTarefa = taskInput.value.trim();

    if(textoTarefa === '')return;

    const novaTarefa = document.createElement('li');
    novaTarefa.classList.add('task-item');


    const spanTexto = document.createElement('span');
    spanTexto.textContent = textoTarefa;
    spanTexto.classList.add('task-text');

    
    const divAcoes = document.createElement('div');
    divAcoes.classList.add('task-actions');

    const btnConcluir = document.createElement('button');
    btnConcluir.type = 'button';
    btnConcluir.textContent = 'Concluir';
    btnConcluir.classList.add('btn-complete');
    btnConcluir.addEventListener('click', ()=>{
        novaTarefa.classList.toggle('concluida');
    });

    const btnApagar = document.createElement('button');
    btnApagar.type = 'button';
    btnApagar.textContent = 'Apagar';
    btnApagar.classList.add('btn-delete');
    btnApagar.addEventListener('click', ()=>{
        novaTarefa.remove();
    })

    divAcoes.appendChild(btnConcluir);
    divAcoes.appendChild(btnApagar);

    novaTarefa.appendChild(spanTexto);
    novaTarefa.appendChild(divAcoes);

    taskList.appendChild(novaTarefa);

    taskInput.value = '';
    taskInput.focus();
})