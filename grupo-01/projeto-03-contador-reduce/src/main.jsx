import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
const fraseBase = "React com JavaScript moderno torna componentes reutilizáveis e expressivos";
const contarPalavras = texto => texto.toLowerCase().split(/\s+/).reduce((acc,palavra) => ({ ...acc, [palavra]: (acc[palavra] || 0) + 1 }), {});
function App(){
  const [frase,setFrase] = React.useState(fraseBase);
  const ocorrencias = contarPalavras(frase);
  return <main className="page"><section className="card"><span className="pill">Projeto 03</span><h1>Contador de ocorrências com reduce</h1><p className="lead">A frase é quebrada com split e transformada em um objeto de contagem usando reduce.</p><input style={{width:"100%"}} value={frase} onChange={e => setFrase(e.target.value)} /><div className="grid" style={{marginTop:16}}>{Object.entries(ocorrencias).map(([palavra,total]) => <article className="item" key={palavra}><h2>{palavra}</h2><p>{total} ocorrência(s)</p></article>)}</div></section></main>
}
createRoot(document.getElementById('root')).render(<App />);
