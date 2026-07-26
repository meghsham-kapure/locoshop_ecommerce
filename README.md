# E-Commerce Project Setup

## Create and Open the Project

```bash
mkdir e-commerce
cd e-commerce
```

* `mkdir e-commerce` creates a new folder named `e-commerce`.
* `cd e-commerce` moves the terminal into that folder.

## Initialize npm

```bash
npm init -y
```

Creates a `package.json` file using default values.

```JSON

{
  "name": "e-commerce",
  "version": "1.0.0",
  "description": "",
  "type": "module",
  "main": "dist/index.js",
  "scripts": {
    "dev": "nodemon --watch src --ext ts --exec tsx src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "devDependencies": {
    "@types/express": "^5.0.6",
    "@types/node": "^26.1.1",
    "nodemon": "^3.1.14",
    "ts-node": "^10.9.2",
    "tsx": "^4.23.1",
    "typescript": "^7.0.2"
  },
  "dependencies": {
    "cookie-parser": "^1.4.7",
    "express": "^5.2.1"
  }
}


```


## Install Runtime Dependencies

```bash
npm install express cookie-parser
```

* `express` is used to create the web server and API routes.
* `cookie-parser` is used to read cookies from incoming requests.

## Install Development Dependencies

```bash
npm install -D typescript @types/node @types/express @types/cookie-parser
npm install -D typescript  ts-node nodemon
```

* `-D` stores them under `devDependencies`.
* `typescript` adds TypeScript support and provides the `tsc` compiler.
* `@types/node` provides TypeScript definitions for Node.js APIs.
* `@types/express` provides TypeScript definitions for Express.
* `@types/cookie-parser` provides TypeScript definitions for `cookie-parser`.
* `ts-node` runs TypeScript files directly without compiling them first.
* `nodemon` restarts the application automatically when source files change.

## Create TypeScript Configuration

```bash
npx tsc --init
```

Creates a `tsconfig.json` file used to configure the TypeScript compiler.

## Create Project Files and Folder Structure

```bash
mkdir -p src/{config,controllers,middlewares,routes,services,utils,validators}
mkdir -p prisma

touch src/index.ts
touch src/app.ts

touch prisma/schema.prisma

touch .env
touch .env.example
touch .gitignore
```

Creates the basic structure for an Express, Node.js, TypeScript, and Prisma project.

```text
e-commerce/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── validators/
│   ├── app.ts
│   └── index.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

* `config` stores application and database configuration.
* `controllers` handles incoming requests and responses.
* `middlewares` stores authentication, validation, and error-handling middleware.
* `routes` defines API endpoints.
* `services` contains business logic.
* `utils` contains reusable helper functions.
* `validators` stores request validation schemas.
* `app.ts` configures the Express application.
* `index.ts` starts the server.
* `prisma/schema.prisma` contains Prisma models and database configuration.
* `.env` stores private environment variables.
* `.env.example` documents required environment variables.

## MySQL with Docker Compose

Create a `docker-compose.yml` file:

```yaml
services:
  mysql:
    image: mysql:8.4
    container_name: ecommerce-mysql
    restart: unless-stopped

    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: ecommerce
      MYSQL_USER: ecommerce_user
      MYSQL_PASSWORD: ecommerce_password

    ports:
      - "3306:3306"

    volumes:
      - mysql_data:/var/lib/mysql

    healthcheck:
      test:
        [
          "CMD",
          "mysqladmin",
          "ping",
          "-h",
          "localhost",
          "-uroot",
          "-prootpassword"
        ]
      interval: 10s
      timeout: 5s
      retries: 5

  adminer:
    image: adminer
    container_name: ecommerce-adminer
    restart: unless-stopped

    ports:
      - "8081:8080"

    depends_on:
      mysql:
        condition: service_healthy

volumes:
  mysql_data:
```

Start the containers:

```bash
docker compose up -d
```

Check the container status:

```bash
docker compose ps
```

Open Adminer:

```text
http://localhost:8081
```

Use the following Adminer credentials:

```text
System: MySQL
Server: mysql
Username: ecommerce_user
Password: ecommerce_password
Database: ecommerce
```

The Adminer server must be:

```text
mysql
```

Do not use:

```text
db
localhost
```

Docker Compose services communicate using the service name defined in `docker-compose.yml`.

Add the database connection URL to `.env`:

```env
DATABASE_URL="mysql://ecommerce_user:ecommerce_password@localhost:3306/ecommerce"
```

Use the following Prisma datasource configuration:

```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}
```

Stop the containers:

```bash
docker compose down
```

Stop the containers and delete MySQL data:

```bash
docker compose down -v
```





## Open in VS Code

```bash
code .
```
Opens the current project folder in Visual Studio Code.
