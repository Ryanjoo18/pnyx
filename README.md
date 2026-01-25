# Pnyx

**Name**: Ryan Joo Rui An

## Description

This project is a sample web forum.
The frontend is written in React.js and TypeScript.
The backend is written in Go.
The relational database is written in PostgreSQL.

The forum consists of topics, posts, and comments.
Each topic consists of posts which revolve around that topic, and each post has a comment section where users can comment on a post.
Users are able to perform basic CRUD (Create, Read, Update, Delete) operations.

## Getting Started

### Running the app

Follow these steps to set up and run the application locally:

1. [Fork](https://docs.github.com/en/get-started/quickstart/fork-a-repo#forking-a-repository) this repository.

2. [Clone](https://docs.github.com/en/get-started/quickstart/fork-a-repo#cloning-your-forked-repository) your forked repository.

3. Open your terminal and navigate to the directory containing your cloned project.

4. Navigate to the `frontend` directory, and install dependencies for the frontend:

```bash
cd frontend
yarn install
```

5. Set up the database.

- Open pgAdmin and create a new database named `forum`.
- Run the schema script `ForumSchema.sql` located in the `sql` folder.
- Populate the database by running the following scripts in order: `ForumUsers.sql`, `ForumTopics.sql`, `ForumPosts.sql`, `ForumComments.sql`.
- To reset the database, run `ForumClean.sql` first, then rerun the population scripts above.

6. Open a terminal, navigate to the `backend` directory, and start the backend server:

```bash
cd backend
go run ./cmd/server/main.go
```

7. Open another terminal, navigate to the `frontend` directory, and start the frontend:

```bash
yarn start
```

8. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Navigating the code

The main file structure of this project was generated using the `tree-cli` package.

[comment]: # 'treee -l 4 --ignore "node_modules, .git" -o output.txt'

```
.
├── backend
|  ├── cmd
|  |  └── server
|  |     └── main.go
|  ├── go.mod
|  ├── go.sum
|  └── internal
|     ├── database
|     ├── handlers
|     ├── models
|     ├── router
|     └── routes
├── frontend
|  ├── package.json
|  ├── public
|  ├── src
|  |  ├── api
|  |  ├── App.tsx
|  |  ├── components
|  |  ├── css
|  |  ├── index.tsx
|  |  ├── pages
|  |  └── types
|  ├── tsconfig.json
|  └── yarn.lock
├── package.json
├── README.md
├── sql
└── yarn.lock
```

Main directories/files to note:

- `backend` is a Go-based REST API server.
  - `cmd/server/main.go` is the application entry point.
  - `internal` contains the core backend logic.

- `frontend` is a React + TypeScript web client.
  - `src` includes all the source code.
  - `package.json` contains important metadata, for example, the dependencies and available scripts in the project.
  - `.eslintrc.js` contains the configuration for ESLint. ESLint is a tool to help enforce code consistency.
  - `.prettierrc.js` contains the configuration for Prettier. Prettier is a tool to help format code.

- `sql` contains the database schema and scripts.

- `README.md` is the documentation of this project.

## Use of Artificial Intelligence

This project used ChatGPT to generate sample data for the database, and to assist in drafting the documentation of this project.

## Acknowledgements

This project uses [MUI](https://mui.com/),
[ESLint](https://eslint.org/), and
[Prettier](https://prettier.io/).

## To-Do List

The following features have yet to be implemented.

- Create comments.
- Edit topics, posts, comments.
- Favourite topics.
- Upvote or downvote posts and comments.
- Login and registration page.
- Profile page.
- A simple authentication system where users are authenticated solely by their username.
- Settings page.
