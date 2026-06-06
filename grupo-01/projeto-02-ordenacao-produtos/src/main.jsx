import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
const produtos = [
  { nome: "Notebook", preco: 4200 },
  { nome: "Mouse", preco: 89 },
  { nome: "Monitor", preco: 1290 },
  { nome: "Teclado", preco: 240 },
  { nome: "Webcam", preco: 310 }
];
const ordenarPorPreco = ordem => lista => [...lista].sort((a,b) => ordem === "crescente" ? a.preco - b.preco : b.preco - a.preco);
function App(){
  const [ordem,setOrdem] = React.useState("crescente");
  const ordenados = ordenarPorPreco(ordem)(produtos);
  return <main className="page"><section className="card"><span className="pill">Projeto 02</span><h1>Ordenação com sort e closures</h1><p className="lead">Uma função recebe a ordem desejada e retorna outra função que ordena a lista de produtos.</p><div className="controls"><button onClick={() => setOrdem("crescente")}>Crescente</button><button onClick={() => setOrdem("decrescente")}>Decrescente</button></div><div className="grid">{ordenados.map(produto => <article className="item" key={produto.nome}><h2>{produto.nome}</h2><p>R$ {produto.preco.toLocaleString("pt-BR")}</p></article>)}</div><p className="muted">Ordem atual: {ordem}</p></section></main>
}
createRoot(document.getElementById('root')).render(<App />);
