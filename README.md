# Cleiton Fernandes — Joias e Acessórios

## Tecnologias utilizadas

- Frontend: Next.js, Tailwind CSS e
  Shadcn/UI.
- Backend: Next.js.
- Banco de dados: PostgreSQL (Supabase).
- ORM: Drizzle ORM.

## Estrutura do projeto

```CleitonFernandesJoiasEAcessorios
├── db                          // Configurações e definições do banco de dados (Drizzle ORM).
│   ├── index.js                // Inicializa e exporta a conexão com o banco de dados.
│   └── schema.js               // Define as tabelas, colunas, tipos e relacionamentos do banco.
│
├── drizzle                     // Armazena as migrations geradas pelo Drizzle Kit.
│
├── public                      // Armazena arquivos estáticos públicos, como imagens, ícones e fontes.
│
└── src
    ├── app                     // Gerencia as rotas, páginas e layouts utilizando o App Router do Next.js.
    │   ├── admin               // Agrupa as páginas da área administrativa.
    │   │   └── stock           // Representa a rota de gerenciamento de estoque (/admin/stock).
    │   │
    │   ├── catalog             // Agrupa as páginas relacionadas ao catálogo de produtos.
    │   │   └── page.js         // Página do catálogo de produtos (/catalog).
    │   │
    │   ├── layout.js            // Define o layout principal compartilhado entre as páginas.
    │   ├── page.js              // Define a página inicial da aplicação (/).
    │   │
    │   └── product             // Agrupa as páginas relacionadas aos produtos.
    │       └── [id]            // Define uma rota dinâmica para cada produto (/product/:id).
    │           ├── loading.js  // Define a interface exibida enquanto a página do produto carrega.
    │           └── page.js     // Página de detalhes do produto.
    │
    ├── components              // Armazena componentes reutilizáveis da interface.
    │   └── ui                  // Agrupa componentes do ShadcnUI
    │
    └── lib                     // Armazena configurações de bibliotecas e funções auxiliares.
        ├── supabase            // Agrupa as configurações de integração com o Supabase.
        │   ├── client.js       // Configura o cliente Supabase para utilização no navegador.
        │   └── server.js       // Configura o cliente Supabase para utilização no servidor.
        │
        └── utils.js            // Armazena funções utilitárias reutilizáveis na aplicação.
```

## Rotas da aplicação

| Rota            | Descrição                                          |
| --------------- | -------------------------------------------------- |
| `/`             | Página inicial da loja.                            |
| `/catalog`      | Catálogo de produtos disponíveis.                  |
| `/product/[id]` | Página de detalhes de um produto específico.       |
| `/admin/stock`  | Área administrativa para gerenciamento do estoque. |
| `/admin/login`  | Página de login da área administrativa.            |
| `/admin/stock`  | Área administrativa para gerenciamento do estoque. |

## Instalação e execução

### Pré-requisitos

Antes de começar, é necessário ter instalado:

- [Node.js]
- npm
- Git.

```bash
git clone https://github.com/ItaCodeProject/CleitonFernandesJoiasEAcessorios.git

cd CleitonFernandesJoiasEAcessorios

npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do
projeto e configure as variáveis necessárias
para a conexão com o Supabase e o banco de
dados.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
DATABASE_URL=
```

> Solicite os valores das variáveis ao
> responsável pelo projeto. Nunca compartilhe
> credenciais ou envie arquivos `.env.local`
> para o repositório.

### 5. Executar o projeto

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Após a inicialização, acesse:

```text
http://localhost:3000
```
