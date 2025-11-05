import React, { useState, useContext, useEffect } from 'react';
import { TaskContext } from '../context/TaskContext';
import { useHistory, useParams } from 'react-router-dom';

const EditTask = () => {
  const { tasks, editTask } = useContext(TaskContext);
  const [text, setText] = useState('');
  const history = useHistory();
  const { id } = useParams(); // Pega o 'id' da URL (ex: /edit-task/123)

  // Encontra a tarefa específica que estamos editando
  const taskToEdit = tasks.find(task => task.id === id);

  // Efeito para preencher o input com o texto da tarefa quando a página carrega
  useEffect(() => {
    if (taskToEdit) {
      setText(taskToEdit.text);
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      // Cria o objeto da tarefa atualizada
      const updatedTask = { ...taskToEdit, text: text };
      editTask(updatedTask); // Chama a função de edição do contexto
      history.push('/'); // Volta para a Home
    }
  };

  if (!taskToEdit) {
    return <p>Tarefa não encontrada!</p>;
  }

  return (
    <div>
      <h2>Editar Tarefa</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Salvar Alterações</button>
      </form>
    </div>
  );
};

export default EditTask;