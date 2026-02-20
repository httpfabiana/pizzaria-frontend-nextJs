# 🍕 Pizzaria Dashboard + API

Projeto Fullstack com autenticação, gerenciamento de pizzas, categorias e pedidos, utilizando arquitetura moderna com Next.js no frontend e API REST no backend integrada ao PostgreSQL.

---

## 🚀 Sobre o Projeto

Este projeto foi desenvolvido com o objetivo de praticar e aplicar conceitos essenciais de Backend como:

* Autenticação com Token (JWT)
* Integração com API REST
* Upload de arquivos (imagens)
* Relacionamento entre entidades
* Regras de negócio
* Comunicação Frontend ↔ Backend

A aplicação permite:

✅ Cadastro e Login de usuários
✅ Criação de categorias de pizzas
✅ Criação de pizzas com imagem
✅ Associação de pizzas a categorias
✅ Criação de pedidos
✅ Proteção de rotas privadas
✅ Dashboard autenticado

---

## 🛠️ Tecnologias Utilizadas

### Frontend

* Next.js
* React
* TypeScript
* TailwindCSS
* Radix UI
* Lucide Icons

### Backend (API)

* Node.js
* API REST
* JWT Authentication
* PostgreSQL

---

## 🔐 Funcionalidades de Autenticação

* Registro de usuário
* Login com geração de Token
* Armazenamento de Token
* Logout
* Middleware de autenticação
* Proteção de rotas privadas

---

## 🧱 Arquitetura Utilizada

A aplicação segue o padrão:

* Actions (Server Actions)
* API Client
* Componentes Client/Server
* Separação de responsabilidades

---

## 📂 Estrutura de Pastas

```
src/
 ├── actions/
 │    ├── auth
 │    ├── categories
 │    └── products
 │
 ├── components/
 │    ├── dashboard
 │    └── ui
 │
 ├── lib/
 │    ├── api.ts
 │    ├── auth.ts
 │    └── types.ts
 │
 └── app/
      ├── login
      ├── dashboard
      └── register
```

---

## 🌐 Comunicação com API

A comunicação com a API é realizada através do arquivo:

```
lib/api.ts
```

O `apiClient` é responsável por:

* Enviar requisições HTTP
* Anexar Token de autenticação
* Definir Content-Type
* Tratar erros de requisição

---

## 📸 Upload de Imagens

O sistema permite upload de imagens para produtos utilizando:

* FormData
* Input File
* Preview da imagem antes do envio
* Validação de tamanho máximo (5MB)

---

## ⚙️ Pré-requisitos

Antes de iniciar, você precisa ter instalado:

* Node.js
* PostgreSQL
* npm ou yarn

---

## 🔑 Fluxo de Autenticação

1. Usuário realiza cadastro
2. Usuário realiza login
3. API retorna Token JWT
4. Token é armazenado
5. Token é enviado nas próximas requisições protegidas

---

## 📌 Funcionalidades do Dashboard

* Criar Categorias de Pizza
* Criar Pizzas
* Upload de imagem
* Criar Pedidos
* Atualização automática de dados
* Proteção por autenticação

---

## 🧠 Conceitos Aplicados

* API REST
* JWT
* Upload de arquivos
* Server Actions
* Middleware
* Separação de responsabilidades
* Tratamento de erros

---

## 📈 Melhorias Futuras

* Paginação
* Filtros de busca
* Edição de produtos
* Exclusão de categorias
* Testes automatizados
* Deploy

## ▶️ Como Executar o Projeto

### 1️⃣ Clonar o Repositório

```
git clone https://github.com/seu-usuario/seu-repo.git
```

---

### 2️⃣ Instalar Dependências

```
npm install
```

---

### 3️⃣ Configurar URL da API

No arquivo:

```
lib/api.ts
```

Altere a constante:

```
const API_URL = "http://localhost:3333";
```

---

### 4️⃣ Executar Projeto

```
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:3000
```

---

## 👩‍💻 Autora

Desenvolvido por Fabiana Silva durante os estudos de Backend com PostgreSQL e APIs REST.

---

## 📄 Licença

Este projeto está sob a licença MIT.
