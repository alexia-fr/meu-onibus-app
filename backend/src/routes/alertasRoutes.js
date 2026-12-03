
import { Router } from "express";

import rateLimit from "express-rate-limit";

import {
    listarAlertas,
    buscarAlerta,
    criarAlerta
} from "../controllers/alertasController.js";

const router = Router();

const limiteEnvio = rateLimit({

    windowMs: 60 * 60 * 1000,

    limit: 10,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        mensagem: "Limite de envios atingido. Tente novamente mais tarde."
    }

});

router.get("/", listarAlertas);

router.get("/:id", buscarAlerta);

router.post("/", limiteEnvio, criarAlerta);

export default router;
