# Lista de Tarefas (To-Do List)

## Sobre o Projeto

Aplicação web de gerenciamento de tarefas construída com React, TypeScript e Tailwind CSS. Permite criar, editar, completar e excluir tarefas com interface moderna e responsiva.

## Como executar o projeto

### Requisitos

- Node.js e npm instalados - [instalar com nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Passos para execução

```sh
# Passo 1: Clone o repositório
git clone <URL_DO_GIT>

# Passo 2: Navegue até o diretório do projeto
cd <NOME_DO_PROJETO>

# Passo 3: Instale as dependências
npm i

# Passo 4: Inicie o servidor de desenvolvimento
npm run dev
```

## Tecnologias Utilizadas

- **Vite**: Build tool e dev server
- **TypeScript**: Tipagem estática para JavaScript
- **React**: Biblioteca para interfaces de usuário
- **Shadcn-ui**: Componentes UI acessíveis e customizáveis
- **Tailwind CSS**: Framework CSS utility-first

## Documentação do Código e Decisões de Design

### Arquitetura

A aplicação segue uma arquitetura React moderna com clara separação de responsabilidades:

- **Componentes** (`src/components/`):
  - `Header.tsx`: Cabeçalho da aplicação com logo e botão de adicionar tarefa
  - `TaskList.tsx`: Componente container para exibir lista de tarefas
  - `TaskItem.tsx`: Card individual de tarefa com ações (completar, editar, deletar)
  - `TaskForm.tsx`: Formulário reutilizável para criar e editar tarefas
  - `ui/`: Componentes Shadcn UI para design system consistente

- **Páginas** (`src/pages/`):
  - `Index.tsx`: Página principal com lógica de gerenciamento de tarefas
  - `NotFound.tsx`: Página de erro 404

- **Gerenciamento de Estado**: React hooks para estado local
  - `useState` para tarefas, estados de loading e dados do formulário
  - `useEffect` para carregamento inicial de dados

### Decisões de Design

1. **Sistema de Design**:
   - Usa tokens semânticos de `src/index.css` e `tailwind.config.ts`
   - Todas as cores são baseadas em HSL para tematização consistente
   - Variáveis CSS para suporte a modo claro/escuro
   - Gradientes customizados para apelo visual

2. **Estrutura de Componentes**:
   - Componentes pequenos e focados para melhor manutenibilidade
   - Comunicação baseada em props entre componentes
   - TaskForm reutilizável para operações de criar e editar

3. **Experiência do Usuário**:
   - Notificações toast para feedback ao usuário
   - Modal de diálogo para criação/edição de tarefas
   - Design responsivo para mobile e desktop
   - Distinção visual para tarefas completadas
   - Mensagem de estado vazio quando não há tarefas

4. **Fluxo de Dados**:
   - Gerenciamento centralizado de tarefas em Index.tsx
   - Chamadas API para operações CRUD
   - Atualizações otimistas de UI com tratamento de erros
   - Estados de loading para melhor performance percebida

5. **Abordagem de Estilização**:
   - Tailwind CSS para estilização utility-first
   - Shadcn UI para componentes acessíveis e customizáveis
   - Espaçamento e tipografia consistentes
   - Gradientes e sombras para profundidade visual

### Funcionalidades Principais

- ✅ Criar, ler, atualizar e deletar tarefas
- ✅ Marcar tarefas como completas/incompletas
- ✅ Rastreamento de data de vencimento
- ✅ Descrições de tarefas
- ✅ Design responsivo
- ✅ Notificações toast
- ✅ Edição baseada em modal
- ✅ Tratamento de estado vazio

## Build para Produção

```sh
npm run build
```

Os arquivos de produção serão gerados na pasta `dist/`.

## Estrutura do Projeto

```
src/
├── components/          # Componentes React reutilizáveis
│   ├── ui/             # Componentes Shadcn UI
│   ├── Header.tsx
│   ├── TaskList.tsx
│   ├── TaskItem.tsx
│   └── TaskForm.tsx
├── pages/              # Páginas da aplicação
│   ├── Index.tsx
│   └── NotFound.tsx
├── hooks/              # Custom React hooks
├── lib/                # Utilitários e helpers
├── App.tsx             # Componente raiz
├── main.tsx            # Ponto de entrada
└── index.css           # Estilos globais e tokens de design
```

## Licença

Este projeto é de código aberto e está disponível sob a licença MIT.
