# ZenTask - Gerenciador de Tarefas Minimalista

Sistema completo de gerenciamento de tarefas com autenticação JWT, filtros por status e prioridade, e interface moderna.

## Stack Tecnológica

### Backend
- **FastAPI** (Python) - Framework web moderno e rápido
- **MongoDB** - Banco de dados NoSQL
- **JWT** - Autenticação com tokens
- **Bcrypt** - Hash de senhas

### Frontend
- **React 19** - Biblioteca UI
- **React Router** - Navegação
- **Axios** - Cliente HTTP
- **Shadcn/UI** - Componentes UI
- **Tailwind CSS** - Estilização
- **Sonner** - Notificações toast
- **Lucide React** - Ícones
- **date-fns** - Manipulação de datas

## Estrutura do Projeto

```
/app
├── backend/
│   ├── server.py           # API FastAPI com todos os endpoints
│   ├── .env                # Variáveis de ambiente
│   └── requirements.txt    # Dependências Python
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ui/         # Componentes base (Shadcn/UI)
    │   │   ├── TaskCard.js
    │   │   ├── TaskDialog.js
    │   │   ├── TaskFilters.js
    │   │   └── EmptyState.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── AuthPage.js
    │   │   └── Dashboard.js
    │   ├── utils/
    │   │   └── api.js      # Configuração Axios + interceptors
    │   ├── App.js
    │   ├── App.css
    │   └── index.css       # Estilos globais + design system
    ├── .env
    └── package.json
```

## Funcionalidades

### Autenticação
- ✅ Registro de usuário (nome, email, senha)
- ✅ Login com JWT
- ✅ Proteção de rotas
- ✅ Logout

### Gerenciamento de Tarefas
- ✅ Criar tarefa (título, descrição, status, prioridade, data de vencimento)
- ✅ Listar tarefas do usuário
- ✅ Editar tarefa
- ✅ Deletar tarefa
- ✅ Filtrar por status (pendente, em andamento, concluído)
- ✅ Filtrar por prioridade (baixa, média, alta)
- ✅ Dashboard com estatísticas

## Como Rodar no VS Code

### Pré-requisitos
- Python 3.8+
- Node.js 16+
- MongoDB rodando localmente na porta 27017
- Yarn (gerenciador de pacotes)

### 1. Backend

```bash
# Navegar para o diretório backend
cd /app/backend

# Instalar dependências
pip install -r requirements.txt

# Configurar variáveis de ambiente
# Edite o arquivo .env se necessário

# Rodar servidor (desenvolvimento)
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

O backend estará disponível em `http://localhost:8001`

### 2. Frontend

```bash
# Em outro terminal, navegar para o diretório frontend
cd /app/frontend

# Instalar dependências
yarn install

# Rodar aplicação React
yarn start
```

O frontend estará disponível em `http://localhost:3000`

## Variáveis de Ambiente

### Backend (.env)
```env
MONGO_URL="mongodb://localhost:27017"
DB_NAME="test_database"
CORS_ORIGINS="*"
JWT_SECRET="zentask-secret-key-change-in-production-2024"
```

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

## Endpoints da API

### Autenticação

**POST** `/api/auth/register`
```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha123"
}
```

**POST** `/api/auth/login`
```json
{
  "email": "joao@example.com",
  "password": "senha123"
}
```

**GET** `/api/auth/me` (requer token)

### Tarefas

**GET** `/api/tasks?status=todo&priority=high` (requer token)

**POST** `/api/tasks` (requer token)
```json
{
  "title": "Finalizar relatório",
  "description": "Relatório mensal de vendas",
  "status": "todo",
  "priority": "high",
  "due_date": "2024-12-31"
}
```

**GET** `/api/tasks/{task_id}` (requer token)

**PUT** `/api/tasks/{task_id}` (requer token)
```json
{
  "status": "done"
}
```

**DELETE** `/api/tasks/{task_id}` (requer token)

## Modelos de Dados

### User
```python
{
  "id": str,
  "email": str,
  "password_hash": str,
  "name": str,
  "created_at": str (ISO datetime)
}
```

### Task
```python
{
  "id": str,
  "title": str,
  "description": str,
  "status": str,  # "todo" | "in_progress" | "done"
  "priority": str,  # "low" | "medium" | "high"
  "due_date": str | null,
  "user_id": str,
  "created_at": str (ISO datetime),
  "updated_at": str (ISO datetime)
}
```

## Design System

O projeto segue diretrizes de design minimalista:

- **Tipografia**: Plus Jakarta Sans (headings), Inter (body), JetBrains Mono (data)
- **Cores**: Paleta neutra com acentos em indigo (#4338ca)
- **Background**: Tom "bone" (#FAF9F6) para reduzir fadiga visual
- **Espaçamento**: Generoso (3x o padrão)
- **Componentes**: Shadcn/UI com customização

## Testando a Aplicação

### Teste Manual

1. Acesse `http://localhost:3000`
2. Crie uma conta na tela de registro
3. Faça login
4. Crie algumas tarefas com diferentes status e prioridades
5. Use os filtros para visualizar subconjuntos de tarefas
6. Edite e delete tarefas

### Teste de API (com curl)

```bash
# Registrar usuário
curl -X POST http://localhost:8001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'

# Login (salve o token retornado)
curl -X POST http://localhost:8001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Criar tarefa (substitua SEU_TOKEN)
curl -X POST http://localhost:8001/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{"title":"Minha tarefa","status":"todo","priority":"high"}'

# Listar tarefas
curl -X GET http://localhost:8001/api/tasks \
  -H "Authorization: Bearer SEU_TOKEN"
```

## Tratamento de Erros

- **401 Unauthorized**: Token inválido ou expirado (redireciona para login)
- **404 Not Found**: Recurso não encontrado
- **400 Bad Request**: Dados inválidos na requisição
- **500 Internal Server Error**: Erro no servidor

## Segurança

- Senhas são hasheadas com bcrypt antes de serem armazenadas
- JWT tokens expiram em 30 dias
- CORS configurado para aceitar requisições do frontend
- Todas as rotas de tarefas requerem autenticação
- Usuários só podem acessar suas próprias tarefas

## Scripts Úteis

### Backend
```bash
# Instalar nova dependência e atualizar requirements.txt
pip install nome-pacote && pip freeze > requirements.txt
```

### Frontend
```bash
# Adicionar nova dependência
yarn add nome-pacote

# Build para produção
yarn build
```

## Melhorias Futuras

- [ ] Paginação para lista de tarefas
- [ ] Busca por texto
- [ ] Tags/categorias customizadas
- [ ] Compartilhamento de tarefas entre usuários
- [ ] Notificações de tarefas próximas ao vencimento
- [ ] Modo escuro
- [ ] Exportar tarefas (CSV/PDF)
- [ ] Atalhos de teclado
- [ ] Drag and drop para reordenar

## Licença

Este projeto foi criado para fins educacionais.
