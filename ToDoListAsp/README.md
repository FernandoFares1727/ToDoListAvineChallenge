# To-Do List - ASP Classic Application

Esta é uma aplicação completa de gerenciamento de tarefas desenvolvida em ASP Clássico com front-end integrado.

## Estrutura do Projeto

```
ToDoListAsp/
├── config.asp              # Configurações da aplicação e banco de dados
├── index.asp               # Página principal
├── api/
│   └── tasks.asp           # API REST para operações CRUD
├── includes/
│   ├── db.asp              # Funções de conexão com banco de dados
│   └── functions.asp       # Funções auxiliares e utilitários
├── assets/
│   ├── css/
│   │   └── style.css       # Estilos da aplicação
│   └── js/
│       └── app.js          # JavaScript da aplicação
└── README.md               # Este arquivo
```

## Requisitos

- **IIS (Internet Information Services)** com suporte a ASP Clássico
- **MySQL 5.7+** ou **MariaDB 10.2+**
- **MySQL ODBC Driver 8.0** instalado no servidor

## Configuração do Banco de Dados

1. Crie o banco de dados MySQL:

```sql
CREATE DATABASE todo_challenge CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Crie a tabela Tasks:

```sql
USE todo_challenge;

CREATE TABLE Tasks (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    Description TEXT,
    DueDate DATE,
    IsDone BOOLEAN DEFAULT FALSE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME NULL
);
```

## Configuração da Aplicação

1. **Edite o arquivo `config.asp`** e atualize as credenciais do banco de dados:

```asp
Const DB_SERVER = "localhost"
Const DB_NAME = "todo_challenge"
Const DB_USER = "root"
Const DB_PASSWORD = "sua_senha_aqui"
```

2. **Configure o IIS:**
   - Copie a pasta `ToDoListAsp` para `C:\inetpub\wwwroot\`
   - Abra o IIS Manager
   - Crie uma nova aplicação ou site apontando para a pasta
   - Certifique-se de que ASP está habilitado

3. **Instale o MySQL ODBC Driver:**
   - Baixe em: https://dev.mysql.com/downloads/connector/odbc/
   - Instale a versão 8.0 (64-bit ou 32-bit conforme seu IIS)

## Recursos

### API Endpoints

A aplicação fornece uma API REST completa:

- **GET /api/tasks.asp** - Lista todas as tarefas
- **GET /api/tasks.asp?id={id}** - Obtém uma tarefa específica
- **POST /api/tasks.asp** - Cria nova tarefa
- **PUT /api/tasks.asp?id={id}** - Atualiza tarefa existente
- **DELETE /api/tasks.asp?id={id}** - Remove tarefa

### Funcionalidades

- ✅ Criar novas tarefas
- ✅ Editar tarefas existentes
- ✅ Marcar tarefas como concluídas/pendentes
- ✅ Excluir tarefas
- ✅ Definir data de vencimento
- ✅ Adicionar descrição às tarefas
- ✅ Interface responsiva
- ✅ Validação de dados
- ✅ Notificações toast
- ✅ Modal para formulários

## Segurança

A aplicação implementa:

- **Escape de SQL** para prevenir SQL Injection
- **HTML Encoding** para prevenir XSS
- **Validação de entrada** no servidor e cliente
- **Limite de caracteres** nos campos
- **Tratamento de erros** adequado

## Uso

1. Acesse `http://localhost/ToDoListAsp/index.asp`
2. Clique em "Add Task" para criar uma nova tarefa
3. Preencha o título (obrigatório), descrição e data de vencimento
4. Use os botões de ação para completar, editar ou excluir tarefas

## Compatibilidade

- **Navegadores:** Chrome, Firefox, Safari, Edge (versões modernas)
- **Servidor:** Windows Server 2012+ com IIS 8.0+
- **Banco de Dados:** MySQL 5.7+, MariaDB 10.2+

## Notas Importantes

- Esta aplicação usa ASP Clássico (VBScript), não ASP.NET
- Certifique-se de que o pool de aplicação do IIS está configurado para "No Managed Code"
- O driver ODBC do MySQL deve corresponder à arquitetura do IIS (32-bit ou 64-bit)
- Para ambientes de produção, considere implementar HTTPS
- Ajuste as permissões NTFS da pasta para permitir que o IIS leia os arquivos

## Troubleshooting

### Erro de conexão com banco de dados
- Verifique se o MySQL ODBC Driver está instalado
- Confirme as credenciais no `config.asp`
- Teste a conexão ODBC no Windows (Painel de Controle > Ferramentas Administrativas > Fontes de Dados ODBC)

### Página em branco ou erro 500
- Habilite "Detailed errors" no IIS para ver mensagens de erro completas
- Verifique se ASP está habilitado nas Features do IIS
- Revise os logs de erro do IIS em `C:\inetpub\logs\LogFiles`

### API não responde
- Verifique se o CORS está configurado corretamente
- Confirme que o método HTTP está sendo enviado corretamente
- Use as ferramentas de desenvolvedor do navegador para inspecionar as requisições
