const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

taskForm.addEventListener('submit', (e)=>{
    e.preventDefault();

    const textoTarefa = taskInput.value.trim();

    if(textoTarefa === '') return;

    const novaTarefa = document.createElement('li');
    novaTarefa.classList.add('task-item');

    const spanTexto = document.createElement('span');
    spanTexto.textContent = textoTarefa;
    spanTexto.classList.add('task-text');

    // 2. Cria container para os botões de ação
    const acoesDiv = document.createElement('div');
    acoesDiv.classList.add('task-actions');

    // 3. Botão de concluir (alterna entre concluída e pendente)
    const btnConcluir = document.createElement('button');
    btnConcluir.type = 'button';
    btnConcluir.textContent = 'Concluir';
    btnConcluir.classList.add('btn-complete');
    btnConcluir.addEventListener('click', () => {
        novaTarefa.classList.toggle('concluida');
    });

    // 4. Botão de apagar
    const btnApagar = document.createElement('button');
    btnApagar.type = 'button';
    btnApagar.textContent = 'Apagar';
    btnApagar.classList.add('btn-delete');
    btnApagar.addEventListener('click', () => {
        novaTarefa.remove();
    });

    // 5. Monta a estrutura dentro do <li>
    acoesDiv.appendChild(btnConcluir);
    acoesDiv.appendChild(btnApagar);

    novaTarefa.appendChild(spanTexto);
    novaTarefa.appendChild(acoesDiv);

    taskList.appendChild(novaTarefa);

    taskInput.value = '';
    taskInput.focus();
});