<<<<<<< HEAD

# Árvore de Diretórios

**Acesse a aplicação: [directory-tree.vercel.app](https://directory-tree.vercel.app)**

Aplicação web desenvolvida para visualizar a estrutura de arquivos e diretórios de uma pasta selecionada no computador. O sistema organiza os elementos em uma estrutura hierárquica de árvore e permite visualizar o resultado em diferentes formatos.

## Sobre o projeto

Este projeto foi desenvolvido como parte da atividade **PRJ.ED.16**, cujo objetivo é construir um sistema web capaz de representar graficamente a estrutura de arquivos e diretórios a partir de uma pasta escolhida pelo usuário.

A aplicação permite selecionar uma pasta do computador e visualizar seus arquivos e subdiretórios de três maneiras diferentes:

- **Lista:** apresenta os arquivos e diretórios em formato de lista hierárquica.
- **Árvore:** representa visualmente a estrutura de diretórios e seus respectivos níveis.
- **Markdown:** apresenta a estrutura em formato de texto, utilizando a sintaxe Markdown.

A organização dos dados utiliza uma estrutura de árvore, na qual cada nó representa um arquivo ou diretório.

## Tecnologias utilizadas

- **HTML5:** estrutura da aplicação.
- **CSS3:** estilização e apresentação visual.
- **TypeScript:** implementação da lógica e manipulação da estrutura de dados.
- **Vite:** ferramenta utilizada para executar o ambiente de desenvolvimento e gerar a versão de produção.

## Requisitos

Antes de executar o projeto, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- npm (gerenciador de pacotes, instalado junto com o Node.js).

## Como executar o projeto

**1. Clone o repositório**

```bash
git clone <URL_DO_REPOSITORIO>
```

**2. Acesse a pasta do projeto**

```bash
cd diretory_tree
```

**3. Instale as dependências**

```bash
npm install
```

**4. Inicie o servidor de desenvolvimento**

```bash
npm run dev
```

**5. Acesse a aplicação**

Após iniciar o servidor, o terminal exibirá um endereço local, geralmente:

```text
http://localhost:5173
```

Abra esse endereço no navegador para utilizar o sistema.

## Manual de utilização

### 1. Selecionar uma pasta

Ao abrir a aplicação, será apresentada a tela inicial com o título **Árvore de Diretórios**.

Clique no campo de seleção de arquivos e escolha uma pasta do seu computador.

O navegador solicitará a seleção de um diretório. Após confirmar, o sistema utilizará os arquivos selecionados para construir a representação hierárquica da pasta.

### 2. Visualizar a estrutura

Após selecionar a pasta, é possível alternar entre três modos de visualização:

| Modo     | Descrição                                                                                          |
| -------- | -------------------------------------------------------------------------------------------------- |
| Lista    | Exibe os diretórios e arquivos em uma lista hierárquica.                                           |
| Árvore   | Desenha a estrutura em formato de árvore, facilitando a visualização dos níveis e relacionamentos. |
| Markdown | Apresenta a estrutura em formato textual, utilizando marcadores e níveis de indentação.            |

Basta clicar no botão correspondente ao formato desejado.

### 3. Limpar a seleção

Para limpar a seleção atual e iniciar uma nova consulta, clique no botão **Limpar**.

Em seguida, selecione outra pasta para visualizar sua estrutura.

## Estrutura de dados

O sistema utiliza uma estrutura de dados do tipo **árvore** para representar a organização dos arquivos e diretórios.

Cada elemento é representado por um nó (`TreeNode`), que possui três propriedades principais:

| Propriedade    | Descrição                                                              |
| -------------- | ---------------------------------------------------------------------- |
| `name`         | Nome do arquivo ou diretório.                                          |
| `is_directory` | Indica se o elemento é um diretório ou arquivo.                        |
| `children`     | Lista de nós filhos, representando os elementos contidos no diretório. |

A classe `TreeNode` também possui o método `insert()`, responsável por inserir os elementos na estrutura hierárquica, utilizando recursão para percorrer os segmentos do caminho.

Dessa forma, diretórios podem possuir outros diretórios e arquivos, formando uma estrutura de níveis.

## Organização do projeto

A estrutura **principal** do projeto está organizada da seguinte maneira:

```text
diretory_tree
├── index.html
├── src
│   ├── directory.ts
│   ├── tree_node.ts
│   ├── tree_view.ts
```

**Descrição dos arquivos:**

- `index.html`: estrutura principal da interface e componentes de interação.
- `directory.ts`: lógica responsável pelo processamento dos diretórios e apresentação dos dados.
- `style.css`: estilos visuais da aplicação.
- `package.json`: configurações do projeto e scripts de execução.

## Scripts disponíveis

O projeto possui os seguintes comandos:

| Comando           | Descrição                                                 |
| ----------------- | --------------------------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento.                     |
| `npm run build`   | Verifica os tipos TypeScript e gera a versão de produção. |
| `npm run preview` | Executa uma prévia local da versão de produção.           |

Para gerar a versão de produção:

```bash
npm run build
```

## Observações

- Pastas vazias não aparecem, porque o navegador informa somente os caminhos dos arquivos.
- A seleção de pastas depende do atributo `webkitdirectory`, disponível nos navegadores modernos.

## Objetivo acadêmico

O projeto atende à proposta da atividade PRJ.ED.16, aplicando o conceito de estruturas de dados em árvore para representar a hierarquia de arquivos e diretórios de um computador.

Além da construção da estrutura de dados, a aplicação permite explorar diferentes formas de representação da mesma informação, facilitando a compreensão da organização hierárquica de diretórios.

---

**Desenvolvido para fins acadêmicos.**
