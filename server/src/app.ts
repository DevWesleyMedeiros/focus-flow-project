import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { connection } from "./db";
import { authRouter } from "./routes/authRoutes";
import { mutationOrigin } from "./middlewares/mutationOrigin";

void connection();

const app = express();
app.disabled("x-powered-by");
app.set("trust proxy", 1);

// Middlewares globais
app.use(helmet());

// CORS
let productionOrigin = "";
if (process.env["NODE_ENV"] === "production") {
  try {
    productionOrigin = new URL(process.env["FRONTEND_URL"] ?? "").origin;
  } catch {
    throw new Error("FRONTEND_URL inválida");
  }
}
const allowedOrigins =
  process.env["NODE_ENV"] === "production"
    ? [productionOrigin]
    : ["http://localhost:3000", "http://localhost:4000"];

app.use(mutationOrigin(allowedOrigins));
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Origem não permitida pelo CORS"));
      }
    },
    credentials: true, // permite envio de cookies do front-end para o back-end, obrigatório para autenticação
    optionsSuccessStatus: 200, // compatibilidade com navegadores antigos
  }),
);

app.use(cookieParser());
// app.use(
//   cors({
//     origin: process.env["CLIENT_ORIGIN"] || "http://localhost:4000",
//     credentials: true,
//   }),
// );
app.use(express.json());

// Rotas
app.use("/api/auth", authRouter);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export { app };
