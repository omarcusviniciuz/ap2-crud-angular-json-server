# AP2 - Aplicações Front-End

## Identificação

Nome: Marcus Vinicius  
Curso: Análise e Desenvolvimento de Sistemas  
Disciplina: Aplicações Front-End  
Instituição: ULBRA  

## Tema do projeto

CRUD de Veículos com Angular e JSON Server.

## Descrição

Aplicação desenvolvida em Angular para cadastro, listagem, edição e exclusão de veículos (AutoManager), utilizando JSON Server como API simulada de banco de dados.

A interface foi projetada com foco em usabilidade (UX/UI premium) em CSS puro, contendo controle de fluxo reativo, tratamento de estados de carregamento (spinner), feedbacks visuais para listas vazias, formulários dinâmicos e de dupla finalidade (cadastro/edição inline) e validações completas dos campos obrigatórios.

## Tecnologias utilizadas

- Angular (v21)
- TypeScript
- HTML5
- CSS3 (Aesthetic Premium & Layout Responsivo)
- JSON Server
- Concurrently
- Git e GitHub

## Como executar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/usuario/nome-do-repositorio.git
```

2. Acesse a pasta do projeto:

```bash
cd nome-do-repositorio
```

3. Instale as dependências:

```bash
npm install
```

4. Execute o projeto completo (Angular + API do JSON Server simultaneamente):

```bash
npm run start:all
```

5. Acesse no navegador:

```txt
http://localhost:4200
```

*Nota: Caso prefira executar em terminais separados:*
- *Para rodar apenas a API fake na porta 3000:* `npm run api`
- *Para rodar apenas o servidor Angular:* `npm run start`

## Link do vídeo demonstrativo

[Insira aqui o link público do seu vídeo no YouTube, Google Drive ou OneDrive]

## Funcionalidades

- **Cadastro de Veículos**: Campos validados para Marca, Modelo, Ano, Preço, Cor e Status de Disponibilidade.
- **Listagem de Veículos**: Tabela interativa com contador de registros, visualização clara dos dados e badges de disponibilidade coloridos.
- **Edição Inline de Veículos**: Ao clicar em Editar, os dados são carregados de volta ao formulário principal com transição visual elegante, permitindo atualização e cancelamento das alterações de forma simplificada.
- **Exclusão de Veículos**: Ação com confirmação de segurança nativa antes de deletar o item permanentemente do banco fake (`db.json`).
- **Estados Dinâmicos**: Feedback animado de carregamento de dados e tratamento customizado caso não haja veículos cadastrados.
