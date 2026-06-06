import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
const usuarios = [
  { id: 1, username: "ana.dev", ativo: true },
  { id: 2, username: "bruno.js", ativo: false },
  { id: 3, username: "carla.react", ativo: true },
  { id: 4, username: "diego.node", ativo: true }
];
const criarResumo = ({ id, username }) => ({ id, username, perfil: `@${username}`, tipo: "aluno" });
const filtrarAtivos = lista => lista.filter(usuario => usuario.ativo).map(criarResumo);
function App(){
  const ativos = filtrarAtivos(usuarios);
  return <main className="page"><section className="card"><span className="pill">Projeto 01</span><h1>Usuários ativos com retorno implícito</h1><p className="lead">Exemplo de arrow function retornando objetos diretamente com parênteses, combinado com filter e map.</p><div className="grid">{ativos.map(usuario => <article className="item" key={usuario.id}><h2>{usuario.perfil}</h2><p>ID: {usuario.id}</p><p>Tipo: {usuario.tipo}</p></article>)}</div><pre className="code">{`const criarResumo = ({ id, username }) => ({ id, username });`}</pre></section></main>
}
createRoot(document.getElementById('root')).render(<App />);
