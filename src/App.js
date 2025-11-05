// src/App.js
import React from 'react';
// Importe os componentes do React Router
import { BrowserRouter as Router, Route, Switch, Link } from 'react-router-dom';
// Importe nossas futuras páginas
import Home from './pages/Home';
import AddTask from './pages/AddTask';
import EditTask from './pages/EditTask'; // Já vamos deixar a de editar pronta
// Importe nosso Provider
import { TaskProvider } from './context/TaskContext';
import './App.css'; // Um pouco de estilo não faz mal

const App = () => {
  return (
    // O Router é o componente principal para o roteamento
    <Router>
      {/* O TaskProvider envolve tudo, assim todas as páginas têm acesso ao contexto */}
      <TaskProvider>
        <div className="app-container">
          <h1>Gerenciador de Tarefas</h1>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/add-task">Adicionar Tarefa</Link>
          </nav>
          {/* O Switch garante que apenas UMA rota seja renderizada por vez */}
          <Switch>
            {/* Rota para a página de Adicionar Tarefa */}
            <Route path="/add-task" component={AddTask} />

            {/* Rota para a página de Editar Tarefa. :id é um parâmetro dinâmico */}
            <Route path="/edit-task/:id" component={EditTask} />

            {/* Rota para a página inicial. 'exact' garante que só funcione com "/" */}
            <Route exact path="/" component={Home} />
          </Switch>
        </div>
      </TaskProvider>
    </Router>
  );
};

export default App;