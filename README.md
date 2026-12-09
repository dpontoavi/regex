# Regex em foco

Aplicação didática para demonstrar expressões regulares e autômatos finitos. A interface organiza exemplos em abas, exibe a expressão e seu autômato, e permite testar se uma cadeia pertence à linguagem descrita.

## Exemplos

- **E-mail:** formato simplificado de endereço.
- **Números:** inteiros e decimais com sinal negativo opcional.
- **Datas:** formato `DD/MM/AAAA`.
- **CEP:** oito dígitos, com hífen opcional.
- **Identificadores:** regra comum para nomes de variáveis.
- **Telefone:** formato simplificado de telefone brasileiro com DDD.

Os campos são validados ao vivo e cada exemplo inclui entradas aceitas e rejeitadas. Os autômatos são esquemáticos: rótulos como `\d{2}` resumem várias transições para facilitar a leitura. Alguns padrões são intencionalmente simplificados; por exemplo, a regex de data valida o formato, mas não verifica se a data existe no calendário.

## Tecnologias

- React
- Vite
- JavaScript e CSS

## Requisitos

- Node.js `20.19` ou superior, ou `22.12` ou superior.
- npm, incluído na instalação do Node.js.

## Instalação e execução local

Abra um terminal na pasta do projeto e instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra no navegador o endereço local informado pelo Vite no terminal (por padrão, `http://localhost:5173/`).

## Build de produção

Gere os arquivos otimizados:

```bash
npm run build
```

O resultado será salvo em `dist/`. Para visualizar localmente a versão gerada:

```bash
npm run preview
```

## Estrutura do projeto

- `index.html`: documento HTML de entrada do Vite.
- `src/main.jsx`: inicialização do React.
- `src/App.jsx`: componentes e interações da interface.
- `src/categories.jsx`: expressões, descrições, exemplos e dados dos autômatos.
- `src/styles.css`: estilos da aplicação.
