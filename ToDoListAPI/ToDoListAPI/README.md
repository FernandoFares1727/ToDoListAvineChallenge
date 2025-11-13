# 🧠 ToDoList API (.NET + MySQL)

API RESTful construída com **ASP.NET Core 8**, **Entity Framework Core** e **MySQL** para gerenciamento de tarefas.  
O projeto segue arquitetura minimalista, priorizando clareza e facilidade de manutenção.

---

## 📁 Estrutura do Projeto

ToDoListAPI/
├── Controllers/
│ └── TasksController.cs
├── Data/
│ └── AppDbContext.cs
├── Models/
│ └── TaskItem.cs
├── appsettings.json
├── Program.cs
└── ToDoListAPI.csproj

---

## ⚙️ Requisitos

| Ferramenta                                                                    | Versão mínima   |
| ----------------------------------------------------------------------------- | --------------- |
| [.NET SDK](https://dotnet.microsoft.com/en-us/download)                       | 8.0             |
| [MySQL Server](https://dev.mysql.com/downloads/mysql/)                        | 8.0             |
| [MySQL Workbench / DBeaver](https://dbeaver.io/)                              | (opcional)      |
| [Entity Framework Core Tools](https://learn.microsoft.com/ef/core/cli/dotnet) | `dotnet-ef` CLI |

Instalar EF Core Tools (caso não tenha):

```bash
dotnet tool install --global dotnet-ef

🧩 Configuração do Banco de Dados

O banco é definido via connection string no appsettings.json:

{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=todo_challenge;User=root;Password=SUASENHA;"}
}

Criando o banco via EF Core

No terminal (pasta raiz do projeto):

dotnet ef migrations add InitialCreate
dotnet ef database update

Isso criará automaticamente:

O banco de dados todo_challenge

A tabela Tasks

🚀 Executando o Projeto

1️⃣ Restaurar dependências:

dotnet restore

2️⃣ Rodar o servidor:

dotnet run


Por padrão, a API iniciará em:

https://localhost:7041

Swagger UI disponível em:

https://localhost:7041/swagger

🌐 CORS e Integração com o Front-end

O Program.cs já está configurado para aceitar requisições de diferentes portas do front-end:

policy.WithOrigins(
    "http://localhost:8080",
    "https://localhost:8080",
    "http://localhost:8081",
    "https://localhost:8081"
)
.AllowAnyHeader()
.AllowAnyMethod()
.AllowCredentials();

🧱 Entidade Principal: TaskItem

public class TaskItem
{
    public int Id { get; set; }
    public string Title { get; set; }
    public string? Description { get; set; }
    public DateTime? DueDate { get; set; }
    public bool IsDone { get; set; } = false;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
}


| Campo         | Tipo      | Descrição                       |
| ------------- | --------- | ------------------------------- |
| `Id`          | int       | Identificador único             |
| `Title`       | string    | Título da tarefa (obrigatório)  |
| `Description` | string    | Descrição detalhada             |
| `DueDate`     | DateTime? | Data limite                     |
| `IsDone`      | bool      | Marca se a tarefa foi concluída |
| `CreatedAt`   | DateTime  | Data de criação                 |
| `UpdatedAt`   | DateTime? | Última atualização              |

🧭 Endpoints

Base URL:

https://localhost:7041/api/tasks

🔹 GET /api/tasks

Retorna todas as tarefas, ordenadas por data de criação (mais recentes primeiro).

Resposta (200 OK):

[
  {
    "id": 1,
    "title": "Finalizar relatório",
    "description": "Relatório de progresso do projeto",
    "dueDate": "2025-11-20T00:00:00Z",
    "isDone": false,
    "createdAt": "2025-11-10T23:22:00Z",
    "updatedAt": null
  }
]

🔹 GET /api/tasks/{id}

Retorna uma tarefa específica pelo ID.

Exemplo:

GET /api/tasks/1

Resposta (200 OK):

{
  "id": 1,
  "title": "Finalizar relatório",
  "description": "Relatório de progresso do projeto",
  "dueDate": "2025-11-20T00:00:00Z",
  "isDone": false,
  "createdAt": "2025-11-10T23:22:00Z",
  "updatedAt": null
}

Erro (404):

{ "message": "Task with ID 1 not found" }


🔹 POST /api/tasks

Cria uma nova tarefa.

Body (JSON):

{
  "title": "Reunião com cliente",
  "description": "Apresentar protótipo do sistema",
  "dueDate": "2025-11-12T00:00:00Z"
}


Resposta (201 Created):

{
  "id": 5,
  "title": "Reunião com cliente",
  "description": "Apresentar protótipo do sistema",
  "dueDate": "2025-11-12T00:00:00Z",
  "isDone": false,
  "createdAt": "2025-11-10T23:24:00Z",
  "updatedAt": null
}

Erro (400):

{ "message": "Invalid data" }


🔹 PUT /api/tasks/{id}

Atualiza uma tarefa existente.

Body (JSON):

{
  "id": 5,
  "title": "Reunião com cliente (adiada)",
  "description": "Remarcar para 13/11",
  "dueDate": "2025-11-13T00:00:00Z",
  "isDone": false
}


Resposta (204 No Content):
Nenhum conteúdo retornado em caso de sucesso.

Erros possíveis:

{ "message": "Task with ID 5 not found" }

ou

{ "message": "Route ID does not match task ID" }


🔹 DELETE /api/tasks/{id}

Remove uma tarefa existente.

Exemplo:

DELETE /api/tasks/5


Resposta (204 No Content):
Nenhum conteúdo retornado.

Erro (404):

{ "message": "Task with ID 5 not found" }

🧰 Logs e Erros

A API utiliza ILogger para registrar erros no console durante execuções (útil para depuração em ambiente de desenvolvimento).

Exemplo de log:

[Error] Error deleting task with ID 3: System.Exception: ...

🧪 Testes e Ferramentas

Você pode testar a API via:

🧭 Swagger UI → /swagger

💬 Postman / Insomnia

🌐 Front-end React apontando para https://localhost:7041/api/tasks

🛠️ Contribuição

Crie uma branch para sua feature:

git checkout -b feature/nome-da-feature

Faça o commit das alterações:

git commit -m "Implementa nova feature"


Envie para o repositório remoto:

git push origin feature/nome-da-feature

```
