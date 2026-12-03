
import jwt from "jsonwebtoken";

import {
    createHash,
    timingSafeEqual
} from "node:crypto";

function compararCredenciais(valor, esperado) {

    const hashValor = createHash("sha256")
        .update(valor)
        .digest();

    const hashEsperado = createHash("sha256")
        .update(esperado)
        .digest();

    return timingSafeEqual(
        hashValor,
        hashEsperado
    );

}

export function login(req, res, next) {

    try {

        const { email, senha } = req.body ?? {};

        if (
            typeof email !== "string" ||
            typeof senha !== "string" ||
            !email.trim() ||
            !senha
        ) {

            return res.status(400).json({
                mensagem: "Informe o e-mail e a senha."
            });

        }

        const adminEmail = process.env.ADMIN_EMAIL
            .trim()
            .toLowerCase();

        const adminPassword = process.env.ADMIN_PASSWORD;

        const emailValido = compararCredenciais(
            email.trim().toLowerCase(),
            adminEmail
        );

        const senhaValida = compararCredenciais(
            senha,
            adminPassword
        );

        if (!emailValido || !senhaValida) {

            return res.status(401).json({
                mensagem: "Credenciais inválidas."
            });

        }

        const token = jwt.sign(

            {
                sub: "admin",
                email: adminEmail,
                perfil: "administrador"
            },

            process.env.JWT_SECRET,

            {
                algorithm: "HS256",
                expiresIn: "2h",
                issuer: "meu-onibus-app",
                audience: "meu-onibus-admin"
            }

        );

        return res.json({

            mensagem: "Login realizado com sucesso.",

            token,

            usuario: {
                email: adminEmail,
                perfil: "administrador"
            }

        });

    } catch (error) {
        next(error);
    }

}
