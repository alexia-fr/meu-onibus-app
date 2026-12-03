
import "dotenv/config";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import path from "node:path";
import { fileURLToPath } from "node:url";

import pool from "./config/database.js";

import alertasRoutes from "./routes/alertasRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();

const PORT = process.env.PORT || 3000;

const producao = process.env.NODE_ENV === "production";

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);


// VALIDAR CONFIGURAÇÕES

const variaveisObrigatorias = [
    "DATABASE_URL",
    "JWT_SECRET",
    "ADMIN_EMAIL",
    "ADMIN_PASSWORD"
];

for (const variavel of variaveisObrigatorias) {

    if (!process.env[variavel]?.trim()) {

        throw new Error(
            `Variável obrigatória ausente: ${variavel}`
        );

    }

}

if (
    process.env.JWT_SECRET.length < 64 ||
    process.env.JWT_SECRET.startsWith("SUBSTITUIR")
) {

    throw new Error(
        "JWT_SECRET precisa ser uma chave segura."
    );

}

if (
    process.env.ADMIN_PASSWORD.length < 12 ||
    process.env.ADMIN_PASSWORD.startsWith("SUBSTITUIR")
) {

    throw new Error(
        "Defina uma senha administrativa segura com pelo menos 12 caracteres."
    );

}


// CONFIGURAÇÕES DE SEGURANÇA

app.disable("x-powered-by");

if (process.env.RENDER === "true") {
    app.set("trust proxy", 1);
}

app.use(helmet({

    contentSecurityPolicy: {

        directives: {

            defaultSrc: ["'self'"],

            styleSrc: [
                "'self'",
                "https://fonts.googleapis.com"
            ],

            fontSrc: [
                "'self'",
                "https://fonts.gstatic.com"
            ],

            imgSrc: [
                "'self'",
                "data:"
            ],

            scriptSrc: ["'self'"],

            connectSrc: ["'self'"],

            upgradeInsecureRequests:
                producao ? [] : null

        }

    }

}));


// CORS PARA DESENVOLVIMENTO

if (!producao) {

    app.use(cors({

        origin: process.env.FRONTEND_URL
            || "http://localhost:5173",

        methods: [
            "GET",
            "POST",
            "PATCH",
            "OPTIONS"
        ],

        allowedHeaders: [
            "Content-Type",
            "Authorization"
        ]

    }));

}


// JSON

app.use(express.json({
    limit: "20kb"
}));


// LIMITE GERAL DA API

app.use("/api", rateLimit({

    windowMs: 15 * 60 * 1000,

    limit: 300,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        mensagem: "Muitas requisições. Tente novamente mais tarde."
    }

}));


// HEALTH CHECK

app.get("/api/health", async (req, res) => {

    try {

        await pool.query("SELECT 1");

        return res.json({

            status: "ok",

            aplicacao: "Meu Ônibus App",

            banco: "conectado"

        });

    } catch {

        return res.status(503).json({

            status: "indisponivel",

            banco: "desconectado"

        });

    }

});


// ROTAS

app.use("/api/alertas", alertasRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/admin", adminRoutes);


// ENDPOINT INEXISTENTE

app.use("/api", (req, res) => {

    return res.status(404).json({
        mensagem: "Endpoint não encontrado."
    });

});


// FRONTEND EM PRODUÇÃO

if (producao) {

    const frontendDist = path.resolve(
        __dirname,
        "../../frontend/dist"
    );

    app.use(express.static(frontendDist));

    app.get(/.*/, (req, res) => {

        res.sendFile(
            path.join(frontendDist, "index.html")
        );

    });

} else {

    app.get("/", (req, res) => {

        res.json({

            aplicacao: "Meu Ônibus App",

            ambiente: "development"

        });

    });

}


// TRATAMENTO GLOBAL DE ERROS

app.use((error, req, res, next) => {

    if (res.headersSent) {
        return next(error);
    }

    console.error(
        "Erro na aplicação:",
        error.code || error.name
    );

    if (error.type === "entity.parse.failed") {

        return res.status(400).json({
            mensagem: "JSON inválido."
        });

    }

    if (error.type === "entity.too.large") {

        return res.status(413).json({
            mensagem: "Requisição muito grande."
        });

    }

    return res.status(500).json({
        mensagem: "Erro interno do servidor."
    });

});


// INICIALIZAÇÃO

app.listen(PORT, "0.0.0.0", () => {

    console.log(
        `Meu Ônibus App executando na porta ${PORT}`
    );

    console.log(
        `Ambiente: ${process.env.NODE_ENV || "development"}`
    );

});
