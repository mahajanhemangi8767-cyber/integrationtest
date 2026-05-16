# integrationtest
STEP 1 -> 
  Go to D drive:
   - cd /mnt/d

  Create project folder:
  - mkdir integrationtest

  Go inside folder:
  - cd integrationtest

STEP 2 -> Initialize Git Repository
  -  git init

STEP 3 — Initialize Node.js Project
  - npm init -y
This creates: package.json

STEP 4 — Install PostgreSQL Package
 - npm install pg
   This installs PostgreSQL driver for Node.js.

STEP 5 — Create index.js File
- Create file:
- nano index.js

````bash
const { Client } = require('pg');

const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'postgres',
  port: 5432,
});

client.connect()
  .then(() => {
    console.log("Database connected successfully");
    client.end();
  })
  .catch(err => {
    console.error("Connection error", err.stack);
  });

````
STEP 6 - Create GitHub Actions Folder
- mkdir -p .github/workflows

STEP 7 — Create integration.yml File
 - nano .github/workflows/integration.yml

```` bash
name: Integration testing setup

on:
  push:
    branches:
      - main

jobs:
  test:
    runs-on: ubuntu-latest

    services:
      postgres:
        image: postgres
        env:
          POSTGRES_USER: postgres
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: postgres
        ports:
          - 5432:5432

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 18

      - name: Install dependencies
        run: npm install

      - name: Run integration test
        run: node index.js

`````

STEP 8 — Create GitHub Repository
- Go to GitHub and create repository:
  integrationtest

STEP 9 — Connect Local Repo to GitHub
- git remote add origin git@github.com:mahajanhemangi8767-cyber/integrationtest.git

STEP 10 — Add SSH Key
- Generate SSH key:
  
ssh-keygen -t ed25519 -C "mahajanhemangi8767@example.com"

1) Start SSH agent:   eval "$(ssh-agent -s)"
2) Add Key : ssh-add ~/.ssh/id_ed25519
3) Show Key : cat ~/.ssh/id_ed25519.pub

STEP 11 — Push Code
git add .
git commit -m "Initial integration testing setup"
git push -u origin main


STEP 12 — GitHub Actions Runs Automatically
Open:

GitHub Actions Page

You will see:

Integration testing setup

FINAL RESULT:
If everything works correctly:

Database connected successfully
