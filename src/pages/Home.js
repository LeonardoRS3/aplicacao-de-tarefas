import React, { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { Link } from 'react-router-dom'; // Para criar links de navegação

const Home = () => {
  //  função de remover
  const { tasks, removeTask } = useContext(TaskContext);

  return (
    <div>
      <h2>Minhas Tarefas</h2>
      {tasks.length === 0 ? (
        <p>Nenhuma tarefa na lista. Que tal adicionar uma?</p>
      ) : (
        <ul>
          {/* Usamos .map() para transformar cada item do array de tarefas em um elemento <li> */}
          {tasks.map(task => (
            <li key={task.id}>
              <span>{task.text}</span>
              <div>
                {/* Link para a página de edição, passando o ID da tarefa na URL */}
                <Link to={`/edit-task/${task.id}`}>
                  <button>Editar</button>
                </Link>
                {/* Botão que, ao ser clicado, chama a função removeTask com o ID da tarefa */}
                <button onClick={() => removeTask(task.id)}>Excluir</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Home;