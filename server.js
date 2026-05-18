import "dotenv/config";
import routes from "./routes/routes.js";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// Configuração CORS correta
app.use(
  cors({
    origin: "/",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);


app.options("/", cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Pega o caminho completo do arquivo atual (server.js)
const __filename = fileURLToPath(import.meta.url);
// Pega apenas a pasta onde o arquivo está localizado
const __dirname = path.dirname(__filename);

// Define uma rota pública para arquivos estáticos
// Tudo dentro de src/uploads poderá ser acessado pelo navegador usando /uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Rotas da API
app.use("/", routes);

const PORT = process.env.SERVER_PORT || 8081;

// "0.0.0.0" permite acesso pela rede local também
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor rodando em: http://localhost:${PORT}`);
});