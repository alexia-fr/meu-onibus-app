
import { Router } from "express";

import {
    exigirAdministrador
} from "../middlewares/authMiddleware.js";

import {
    listarAlertasAdmin,
    aprovarAlerta,
    rejeitarAlerta,
    resolverAlerta
} from "../controllers/alertasController.js";

const router = Router();

router.use(exigirAdministrador);

router.get(
    "/alertas",
    listarAlertasAdmin
);

router.patch(
    "/alertas/:id/aprovar",
    aprovarAlerta
);

router.patch(
    "/alertas/:id/rejeitar",
    rejeitarAlerta
);

router.patch(
    "/alertas/:id/resolver",
    resolverAlerta
);

export default router;
