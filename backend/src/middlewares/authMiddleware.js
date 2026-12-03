
import jwt from "jsonwebtoken";

export function exigirAdministrador(req, res, next) {

    const authorization = req.headers.authorization;

    if (!authorization) {

        return res.status(401).json({
            mensagem: "Autenticação necessária."
        });

    }

    const partes = authorization.split(" ");

    if (
        partes.length !== 2 ||
        partes[0] !== "Bearer" ||
        !partes[1]
    ) {

        return res.status(401).json({
            mensagem: "Token inválido."
        });

    }

    try {

        const payload = jwt.verify(

            partes[1],

            process.env.JWT_SECRET,

            {
                algorithms: ["HS256"],
                issuer: "meu-onibus-app",
                audience: "meu-onibus-admin"
            }

        );

        if (
            payload.perfil !== "administrador" ||
            payload.sub !== "admin"
        ) {

            return res.status(403).json({
                mensagem: "Acesso não autorizado."
            });

        }

        req.usuario = payload;

        next();

    } catch {

        return res.status(401).json({
            mensagem: "Sessão inválida ou expirada."
        });

    }

}
