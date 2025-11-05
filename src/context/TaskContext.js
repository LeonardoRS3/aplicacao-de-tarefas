

import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid'; // Vamos usar UUID para garantir IDs únicos

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  // Onde a lista de tarefas vai ficar.
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (storedTasks) {
      setTasks(storedTasks);
    }
  }, []);

  // Salvar tarefas no localStorage TODA VEZ que a lista 'tasks' mudar.
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // adicionar uma nova tarefa.
 
  const addTask = (taskText) => {
    setTasks([...tasks, { id: uuidv4(), text: taskText, done: false }]);
  };

  // remover uma tarefa.
  const removeTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // editar uma tarefa.
  const editTask = (updatedTask) => {
    setTasks(tasks.map(task => (task.id === updatedTask.id ? updatedTask : task)));
  };

  return (
   
    <TaskContext.Provider value={{ tasks, addTask, removeTask, editTask }}>
      {children}
    </TaskContext.Provider>
  );
};