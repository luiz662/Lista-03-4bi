Projetos React ES6 — Lista de Exercícios

Este repositório reúne 6 projetos desenvolvidos em JavaScript e React com base em exercícios de revisão sobre ES6, ReactJS e Arrow Functions. Os projetos foram organizados em duas pastas principais, cada uma contendo três aplicações independentes, prontas para instalação, execução e compilação.

Objetivo

O objetivo deste conjunto de projetos é demonstrar, de forma prática, conceitos fundamentais e intermediários de JavaScript moderno aplicados em componentes React. Cada projeto aborda um tema específico, como retorno implícito de objetos, manipulação de arrays, ordenação, closures, funções de alta ordem, map, filter, reduce, contexto com this, setInterval e renderização dinâmica de dados.

Estrutura do repositório

.
├── grupo-01
│   ├── projeto-01-usuarios-ativos
│   ├── projeto-02-ordenacao-produtos
│   └── projeto-03-contador-reduce
│
├── grupo-02
│   ├── projeto-04-gerador-multiplicadores
│   ├── projeto-05-medias-alunos
│   └── projeto-06-temporizador-contexto
│
└── README.md

Cada projeto é uma aplicação React independente, contendo sua própria configuração, dependências e pasta de build.

Tecnologias utilizadas

JavaScript ES6+

O JavaScript moderno foi utilizado como linguagem principal dos projetos. Foram aplicados recursos como arrow functions, template literals, destructuring, spread operator, funções de alta ordem, callbacks, closures e manipulação funcional de arrays.

React

React foi utilizado para criação das interfaces dos projetos. Os componentes foram construídos com funções, utilizando estado com useState, efeitos com useEffect e memorização simples com useMemo quando necessário.

Vite

Vite foi utilizado como ferramenta de criação, desenvolvimento e build das aplicações React. Ele oferece inicialização rápida, hot reload em ambiente de desenvolvimento e geração otimizada dos arquivos finais para produção.

HTML5

Cada projeto possui um arquivo index.html responsável por carregar a aplicação React no navegador.

CSS3

A estilização foi feita com CSS puro, utilizando layout responsivo, cards, grids, cores modernas, sombras e espaçamentos adequados para uma apresentação visual limpa.

Node.js e npm

Node.js e npm foram utilizados para instalar dependências, executar o ambiente de desenvolvimento e gerar os builds de produção.

Lista dos projetos

Grupo 01

O grupo-01 contém os três primeiros projetos:

- projeto-01-usuarios-ativos: demonstra filtragem de usuários ativos e retorno implícito de objetos com arrow functions.

- projeto-02-ordenacao-produtos: demonstra ordenação de produtos por preço usando sort e closures.

- projeto-03-contador-reduce: demonstra contagem de ocorrências de palavras usando split e reduce.

Grupo 02

O grupo-02 contém os três últimos projetos:

- projeto-04-gerador-multiplicadores: demonstra uma função que retorna outra função para gerar multiplicadores.

- projeto-05-medias-alunos: demonstra cálculo de médias usando map e reduce.

- projeto-06-temporizador-contexto: demonstra uso de temporizador com setInterval, arrow functions, estado React e função de alta ordem.

Como executar um projeto

Entre na pasta do projeto desejado. Exemplo:

cd grupo-01/projeto-01-usuarios-ativos

Instale as dependências:

npm install

Execute em modo desenvolvimento:

npm run dev

Depois, acesse o endereço exibido no terminal, geralmente:

http://localhost:5173

Como compilar um projeto

Para gerar os arquivos finais de produção, execute:

npm run build

Após a compilação, será criada a pasta:

dist/

Essa pasta contém os arquivos otimizados para publicação.

Como visualizar o build

Após executar o build, é possível testar a versão compilada com:

npm run preview

Scripts disponíveis

Cada projeto possui os seguintes scripts no package.json:

{
  "dev": "vite --host 0.0.0.0",
  "build": "vite build",
  "preview": "vite preview --host 0.0.0.0"
}

Conceitos praticados

Os projetos praticam os seguintes conceitos:

- Componentes funcionais em React

- Estado com useState

- Efeitos com useEffect

- Arrow functions

- Retorno implícito de objetos

- Manipulação de arrays

- map

- filter

- sort

- reduce

- Closures

- Funções que retornam funções

- Funções de alta ordem

- Template literals

- Spread operator

- Renderização condicional e dinâmica

- Temporizadores com setInterval

- Organização de projetos React com Vite

Observação sobre os builds

Os seis projetos foram compilados com sucesso. Cada projeto possui sua pasta dist, gerada pelo comando npm run build.

Autor

Projeto desenvolvido para fins de estudo e revisão de JavaScript ES6 e ReactJS.
