import React, { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { useHistory } from 'react-router-dom'; // Para redirecionar o usuário

const AddTask = () => {
  // Estado local para guardar o que o usuário digita no input
  const [text, setText] = useState('');
  // Pegando a função addTask do nosso contexto
  const { addTask } = useContext(TaskContext);
  // Hook para nos permitir navegar para outras páginas
  const history = useHistory();

  const handleSubmit = (e) => {
    // Previne o comportamento padrão do formulário (recarregar a página)
    e.preventDefault();
    if (text.trim()) { // Verifica se o texto não está vazio
      addTask(text); // Chama a função do contexto para adicionar a tarefa
      history.push('/'); // Redireciona o usuário de volta para a Home
    }
  };

  return (
    <div>
      <h2>Adicionar Nova Tarefa</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)} // Atualiza o estado a cada letra digitada
          placeholder="Digite sua tarefa..."
        />
        <button type="submit">Adicionar</button>
      </form>
    </div>
  );
};

export default AddTask;