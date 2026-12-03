
const API_URL = (
    import.meta.env.VITE_API_URL || "/api"
).replace(/\/+$/, "");

async function request(
    endpoint,
    {
        method = "GET",
        body,
        token
    } = {}
) {

    const headers = {
        Accept: "application/json"
    };

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(
        `${API_URL}${endpoint}`,
        {
            method,
            headers,
            body: body !== undefined
                ? JSON.stringify(body)
                : undefined
        }
    );

    const dados = await response.json()
        .catch(() => null);

    if (!response.ok) {

        const error = new Error(
            dados?.mensagem ||
            "Não foi possível concluir a operação."
        );

        error.status = response.status;

        throw error;

    }

    return dados;

}


// ALERTAS PÚBLICOS

export function listarAlertas() {

    return request("/alertas");

}

export function buscarAlerta(id) {

    return request(
        `/alertas/${encodeURIComponent(id)}`
    );

}

export function criarAlerta(dados) {

    return request("/alertas", {
        method: "POST",
        body: dados
    });

}


// AUTENTICAÇÃO

export function login(email, senha) {

    return request("/auth/login", {
        method: "POST",
        body: { email, senha }
    });

}


// ADMINISTRAÇÃO

export function listarAlertasAdmin(token) {

    return request("/admin/alertas", {
        token
    });

}

export function aprovarAlerta(id, token) {

    return request(
        `/admin/alertas/${encodeURIComponent(id)}/aprovar`,
        {
            method: "PATCH",
            token
        }
    );

}

export function rejeitarAlerta(id, token) {

    return request(
        `/admin/alertas/${encodeURIComponent(id)}/rejeitar`,
        {
            method: "PATCH",
            token
        }
    );

}

export function resolverAlerta(id, token) {

    return request(
        `/admin/alertas/${encodeURIComponent(id)}/resolver`,
        {
            method: "PATCH",
            token
        }
    );

}
