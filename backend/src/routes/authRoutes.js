
import { Router } from "express";

import rateLimit from "express-rate-limit";

import {
    login
} from "../controllers/authController.js";

const router = Router();

const limiteLogin = rateLimit({

    windowMs: 15 * 60 * 1000,

    limit: 5,

    standardHeaders: true,

    legacyHeaders: false,

    skipSuccessfulRequests: true,

    message: {
        mensagem: "Muitas tentativas de login. Tente novamente em 15 minutos."
    }

});

router.post("/login", limiteLogin, login);

export default router;
