import "dotenv/config"; // Carrega as variáveis de ambiente do arquivo .env para process.env, permitindo que o Prisma acesse a URL do banco de dados e outras configurações sensíveis sem expor essas informações no código-fonte.
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
