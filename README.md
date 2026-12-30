<<<<<<< HEAD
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
    │   ├── proxy.js             // Protege as rotas /admin e renova a sessão do Supabase Auth.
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
        │   ├── server.js       // Configura o cliente Supabase para utilização no servidor.
        │   ├── admin-access.js // Regra que define quem é admin (app_metadata.role === "admin").
        │   └── auth.js         // getAdminUser / requireAdmin (validação da sessão no servidor).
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

## API da loja

| Método | Rota                 | Descrição                                                                                   |
| ------ | -------------------- | ------------------------------------------------------------------------------------------- |
| `GET`  | `/api/products`      | Lista os produtos ativos. Parâmetros: `q`, `category`, `sort` (`recent`, `price-asc`, `price-desc`, `name`), `page` e `pageSize`. |
| `GET`  | `/api/products/[id]` | Detalhes de um produto ativo.                                                               |
| `GET`  | `/api/categories`    | Categorias com produtos ativos.                                                             |
| `POST` | `/api/orders`        | Registra o pedido como `pendente` e retorna o link do WhatsApp com o pedido preenchido.     |

Os preços são inteiros em centavos (`18990` = R$ 189,90).

O carrinho fica no navegador e é usado pelo hook `useCart` (`src/lib/store/use-cart.js`), que expõe `items`, `count`, `subtotal`, `add`, `update`, `remove`, `clear` e `checkout`. Depois do `checkout`, basta abrir o `whatsappUrl` retornado.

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
WHATSAPP_NUMBER=
```

`WHATSAPP_NUMBER` é o número da loja que recebe os pedidos, com DDI e DDD (ex.: `5533999999999`).

### Autenticação do admin (Supabase Auth)

O login do painel usa o **Supabase Auth** (`signInWithPassword`). O cadastro público não é exposto pela aplicação: o usuário admin deve ser criado manualmente no painel do Supabase em **Authentication → Users → Add user** (com o e-mail confirmado). Recomenda-se também desativar o cadastro público em **Authentication → Sign In / Providers → Allow new users to sign up**.

Para autorizar o acesso ao painel, defina `app_metadata.role = "admin"` no usuário do Supabase Auth. Usuários autenticados sem essa role são desconectados e não conseguem acessar as rotas `/admin/*`.

Proteção das rotas:

- O `src/proxy.js` valida a sessão em todas as rotas `/admin/*`: sem um admin autenticado, redireciona para `/admin/login`; um admin logado que acessa `/admin/login` é enviado para `/admin/stock`.
- O layout do painel (`src/app/admin/(painel)/layout.js`), as server actions de produtos e a rota de exportação CSV (`/admin/stock/export`) revalidam a sessão no servidor.
- O logout encerra a sessão no Supabase e volta para `/admin/login`.

Para criar as tabelas no banco:

```bash
npx drizzle-kit push
```

### CRUD de produtos no Supabase

O painel (`/admin/stock`, cadastro e edição de peças) lê e grava a tabela `products` do Supabase usando a sessão do admin autenticado.

- Leitura: todas as peças, inclusive as não publicadas.
- Escrita (criar, editar, excluir): feita pelo servidor (Server Actions) com a sessão do admin.
- Fotos por arquivo: enviadas ao Supabase Storage no bucket público `products`; fotos por link continuam sendo salvas como URL.

### Vendas no Supabase

O painel (`/admin/sales` e a aba de vendas dos relatórios) lê as tabelas `orders` e `order_items` do Supabase. A edição de uma venda (situação e dados do cliente) é salva por Server Action com a sessão do admin; os itens e o total do pedido não são alterados nessa tela.

- Leitura e edição: somente admin (`app_metadata.role = "admin"`), via RLS.
- Os pedidos criados pela loja em `POST /api/orders` são gravados pelo Drizzle ORM (`DATABASE_URL`).

Rode o script `supabase/setup.sql` uma vez no **SQL Editor** do Supabase para liberar as permissões e políticas do admin (`app_metadata.role = "admin"`) nas tabelas `products`, `orders` e `order_items` e criar o bucket `products`.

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
=======
# CleitonFernandesJoiasEAcessorios
>>>>>>> main
