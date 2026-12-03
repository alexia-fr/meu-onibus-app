

import pool from "../config/database.js";

const TIPOS_VALIDOS = [
    "desvio",
    "ponto_desativado",
    "interrupcao",
    "alteracao",
    "atraso",
    "outros"
];

const STATUS_VALIDOS = [
    "pendente",
    "publicado",
    "rejeitado",
    "resolvido"
];

function normalizar(valor) {
    return typeof valor === "string"
        ? valor.trim()
        : "";
}

function idValido(id) {
    return /^[1-9]\d{0,18}$/.test(id)
        && BigInt(id) <= 9223372036854775807n;
}


// LISTAR ALERTAS PÚBLICOS

export async function listarAlertas(req, res, next) {

    try {

        const resultado = await pool.query(`
            SELECT *
            FROM alertas
            WHERE status IN ('publicado', 'resolvido')
            ORDER BY criado_em DESC, id DESC
        `);

        return res.json(resultado.rows);

    } catch (error) {
        next(error);
    }

}


// BUSCAR ALERTA POR ID

export async function buscarAlerta(req, res, next) {

    try {

        const { id } = req.params;

        if (!idValido(id)) {

            return res.status(400).json({
                mensagem: "Identificador inválido."
            });

        }

        const resultado = await pool.query(`
            SELECT *
            FROM alertas
            WHERE id = $1
            AND status IN ('publicado', 'resolvido')
        `, [id]);

        if (resultado.rowCount === 0) {

            return res.status(404).json({
                mensagem: "Alerta não encontrado."
            });

        }

        return res.json(resultado.rows[0]);

    } catch (error) {
        next(error);
    }

}


// CADASTRAR ALERTA

export async function criarAlerta(req, res, next) {

    try {

        const numero_linha = normalizar(
            req.body?.numero_linha
        ).toUpperCase();

        const nome_linha = normalizar(req.body?.nome_linha);
        const tipo = normalizar(req.body?.tipo);
        const bairro = normalizar(req.body?.bairro);
        const local = normalizar(req.body?.local);
        const descricao = normalizar(req.body?.descricao);

        if (
            !numero_linha ||
            !nome_linha ||
            !tipo ||
            !bairro ||
            !local ||
            !descricao
        ) {

            return res.status(400).json({
                mensagem: "Preencha todos os campos obrigatórios."
            });

        }

        if (!TIPOS_VALIDOS.includes(tipo)) {

            return res.status(400).json({
                mensagem: "Tipo de ocorrência inválido."
            });

        }

        if (
            numero_linha.length > 20 ||
            nome_linha.length > 120 ||
            bairro.length > 100 ||
            local.length > 200 ||
            descricao.length < 10 ||
            descricao.length > 1000
        ) {

            return res.status(400).json({
                mensagem: "Um ou mais campos possuem tamanho inválido."
            });

        }

        const resultado = await pool.query(`

            INSERT INTO alertas (
                numero_linha,
                nome_linha,
                tipo,
                bairro,
                local,
                descricao,
                status
            )

            VALUES ($1, $2, $3, $4, $5, $6, 'pendente')

            RETURNING id, status, criado_em

        `, [
            numero_linha,
            nome_linha,
            tipo,
            bairro,
            local,
            descricao
        ]);

        return res.status(201).json({

            mensagem: "Alerta enviado para análise.",

            alerta: resultado.rows[0]

        });

    } catch (error) {
        next(error);
    }

}


// LISTAGEM ADMINISTRATIVA

export async function listarAlertasAdmin(req, res, next) {

    try {

        const { status } = req.query;

        if (status && status !== "todos") {

            if (!STATUS_VALIDOS.includes(status)) {

                return res.status(400).json({
                    mensagem: "Status inválido."
                });

            }

            const resultado = await pool.query(`

                SELECT *
                FROM alertas
                WHERE status = $1
                ORDER BY criado_em DESC, id DESC

            `, [status]);

            return res.json(resultado.rows);

        }

        const resultado = await pool.query(`

            SELECT *
            FROM alertas
            ORDER BY criado_em DESC, id DESC

        `);

        return res.json(resultado.rows);

    } catch (error) {
        next(error);
    }

}


// ALTERAR STATUS

async function alterarStatus(
    req,
    res,
    next,
    statusAtual,
    novoStatus
) {

    try {

        const { id } = req.params;

        if (!idValido(id)) {

            return res.status(400).json({
                mensagem: "Identificador inválido."
            });

        }

        const resultado = await pool.query(`

            UPDATE alertas

            SET
                status = $1,

                publicado_em = CASE
                    WHEN $1 = 'publicado' THEN NOW()
                    ELSE publicado_em
                END,

                resolvido_em = CASE
                    WHEN $1 = 'resolvido' THEN NOW()
                    ELSE resolvido_em
                END

            WHERE id = $2
            AND status = $3

            RETURNING *

        `, [
            novoStatus,
            id,
            statusAtual
        ]);

        if (resultado.rowCount === 0) {

            const existente = await pool.query(
                "SELECT id FROM alertas WHERE id = $1",
                [id]
            );

            if (existente.rowCount === 0) {

                return res.status(404).json({
                    mensagem: "Alerta não encontrado."
                });

            }

            return res.status(409).json({
                mensagem: "Alteração de status não permitida."
            });

        }

        return res.json({

            mensagem: "Alerta atualizado com sucesso.",

            alerta: resultado.rows[0]

        });

    } catch (error) {
        next(error);
    }

}


// APROVAR

export function aprovarAlerta(req, res, next) {

    return alterarStatus(
        req,
        res,
        next,
        "pendente",
        "publicado"
    );

}


// REJEITAR

export function rejeitarAlerta(req, res, next) {

    return alterarStatus(
        req,
        res,
        next,
        "pendente",
        "rejeitado"
    );

}


// NORMALIZAR

export function resolverAlerta(req, res, next) {

    return alterarStatus(
        req,
        res,
        next,
        "publicado",
        "resolvido"
    );

}
