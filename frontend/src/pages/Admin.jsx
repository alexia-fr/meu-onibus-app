
import { useState, useEffect } from "react";

import {
    ShieldCheck,
    LogOut,
    Clock,
    CircleCheck,
    CircleX,
    BellRing,
    BusFront,
    MapPin,
    RefreshCw,
    LockKeyhole
} from "lucide-react";

import { ALERT_TYPES } from "../data/alerts";

import {
    login,
    listarAlertasAdmin,
    aprovarAlerta,
    rejeitarAlerta,
    resolverAlerta
} from "../services/api";

const TOKEN_KEY = "meu_onibus_admin_token";

const STATUS_LABELS = {
    pendente: "Pendente",
    publicado: "Publicado",
    rejeitado: "Rejeitado",
    resolvido: "Normalizado"
};

const FILTROS = [
    { value: "todos", label: "Todos" },
    { value: "pendente", label: "Pendentes" },
    { value: "publicado", label: "Publicados" },
    { value: "rejeitado", label: "Rejeitados" },
    { value: "resolvido", label: "Normalizados" }
];

export default function Admin() {

    const [token, setToken] = useState(
        () => sessionStorage.getItem(TOKEN_KEY) || ""
    );

    const [email, setEmail] = useState("");

    const [senha, setSenha] = useState("");

    const [alertas, setAlertas] = useState([]);

    const [filtro, setFiltro] = useState("pendente");

    const [carregando, setCarregando] = useState(false);

    const [processando, setProcessando] = useState(null);

    const [erro, setErro] = useState("");

    const [mensagem, setMensagem] = useState("");


    // ENCERRAR SESSÃO

    function sair() {

        sessionStorage.removeItem(TOKEN_KEY);

        setToken("");
        setAlertas([]);
        setSenha("");
        setErro("");
        setMensagem("");

    }


    // TRATAR ERROS DA API

    function tratarErro(error) {

        if (error.status === 401) {

            sair();

            setErro(
                "Sua sessão expirou. Entre novamente."
            );

            return;

        }

        setErro(error.message);

    }


    // REALIZAR LOGIN

    async function handleLogin(event) {

        event.preventDefault();

        setCarregando(true);
        setErro("");

        try {

            const dados = await login(email, senha);

            sessionStorage.setItem(
                TOKEN_KEY,
                dados.token
            );

            setToken(dados.token);
            setSenha("");

        } catch (error) {

            setErro(error.message);

        } finally {

            setCarregando(false);

        }

    }


    // CARREGAR ALERTAS

    async function carregarAlertas() {

        if (!token) return;

        setCarregando(true);
        setErro("");

        try {

            const dados = await listarAlertasAdmin(token);

            setAlertas(dados);

        } catch (error) {

            tratarErro(error);

        } finally {

            setCarregando(false);

        }

    }


    useEffect(() => {

        if (token) {
            carregarAlertas();
        }

    }, [token]);


    // MODERAR OCORRÊNCIA

    async function executarAcao(id, acao) {

        const acoes = {

            aprovar: {
                executar: aprovarAlerta,
                pergunta: "Deseja publicar este alerta?",
                sucesso: "Alerta publicado com sucesso."
            },

            rejeitar: {
                executar: rejeitarAlerta,
                pergunta: "Deseja rejeitar este alerta?",
                sucesso: "Alerta rejeitado."
            },

            resolver: {
                executar: resolverAlerta,
                pergunta: "Deseja normalizar esta ocorrência?",
                sucesso: "Ocorrência normalizada."
            }

        };

        const configuracao = acoes[acao];

        if (!configuracao) return;

        if (!window.confirm(configuracao.pergunta)) {
            return;
        }

        setProcessando(id);
        setErro("");
        setMensagem("");

        try {

            const dados = await configuracao.executar(
                id,
                token
            );

            setAlertas((anteriores) =>

                anteriores.map((alerta) =>

                    alerta.id === id
                        ? dados.alerta
                        : alerta

                )

            );

            setMensagem(configuracao.sucesso);

        } catch (error) {

            tratarErro(error);

        } finally {

            setProcessando(null);

        }

    }


    // TELA DE LOGIN

    if (!token) {

        return (

            <section className="container admin-login-page">

                <div className="form-panel admin-login">

                    <div className="admin-login-icon">

                        <LockKeyhole size={34} />

                    </div>

                    <div className="form-heading">

                        <h1>Painel administrativo</h1>

                        <p>
                            Área restrita aos responsáveis
                            pela moderação.
                        </p>

                    </div>

                    <form
                        className="alert-form"
                        onSubmit={handleLogin}
                    >

                        <div className="form-field">

                            <label htmlFor="email">
                                E-mail
                            </label>

                            <input
                                id="email"
                                type="email"
                                autoComplete="username"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                required
                            />

                        </div>

                        <div className="form-field">

                            <label htmlFor="senha">
                                Senha
                            </label>

                            <input
                                id="senha"
                                type="password"
                                autoComplete="current-password"
                                value={senha}
                                onChange={(event) =>
                                    setSenha(event.target.value)
                                }
                                required
                            />

                        </div>

                        {erro && (

                            <div
                                className="admin-message error"
                                role="alert"
                            >
                                {erro}
                            </div>

                        )}

                        <button
                            type="submit"
                            className="btn btn-primary submit-button"
                            disabled={carregando}
                        >

                            {carregando
                                ? "Entrando..."
                                : "Entrar"
                            }

                        </button>

                    </form>

                </div>

            </section>

        );

    }


    // ESTATÍSTICAS

    const estatisticas = {

        pendentes: alertas.filter(
            (a) => a.status === "pendente"
        ).length,

        publicados: alertas.filter(
            (a) => a.status === "publicado"
        ).length,

        rejeitados: alertas.filter(
            (a) => a.status === "rejeitado"
        ).length,

        resolvidos: alertas.filter(
            (a) => a.status === "resolvido"
        ).length

    };

    const alertasFiltrados = alertas.filter(

        (alerta) => filtro === "todos" ||
            alerta.status === filtro

    );


    // PAINEL ADMINISTRATIVO

    return (

        <section className="container admin-page">

            <div className="admin-heading">

                <div>

                    <div className="admin-eyebrow">

                        <ShieldCheck size={18} />

                        Administração

                    </div>

                    <h1>Painel de alertas</h1>

                    <p>
                        Gerencie as ocorrências enviadas
                        pela comunidade.
                    </p>

                </div>

                <button
                    className="btn btn-outline"
                    onClick={sair}
                >

                    <LogOut size={18} />

                    Sair

                </button>

            </div>

            <div className="admin-stats">

                <article className="admin-stat">

                    <Clock size={24} color="#A15C00" />

                    <span>Pendentes</span>

                    <strong>
                        {estatisticas.pendentes}
                    </strong>

                </article>

                <article className="admin-stat">

                    <BellRing size={24} color="#E30613" />

                    <span>Publicados</span>

                    <strong>
                        {estatisticas.publicados}
                    </strong>

                </article>

                <article className="admin-stat">

                    <CircleCheck size={24} color="#15803D" />

                    <span>Normalizados</span>

                    <strong>
                        {estatisticas.resolvidos}
                    </strong>

                </article>

                <article className="admin-stat">

                    <CircleX size={24} color="#666666" />

                    <span>Rejeitados</span>

                    <strong>
                        {estatisticas.rejeitados}
                    </strong>

                </article>

            </div>

            <div className="admin-toolbar">

                <div className="alert-filters">

                    {FILTROS.map((item) => (

                        <button
                            key={item.value}
                            type="button"
                            className={
                                `filter-button ${
                                    filtro === item.value
                                        ? "active"
                                        : ""
                                }`
                            }
                            onClick={() => setFiltro(item.value)}
                            aria-pressed={filtro === item.value}
                        >

                            {item.label}

                        </button>

                    ))}

                </div>

                <button
                    className="btn btn-outline"
                    onClick={carregarAlertas}
                    disabled={carregando || processando !== null}
                >

                    <RefreshCw size={17} />

                    Atualizar

                </button>

            </div>

            {erro && (

                <div className="admin-message error" role="alert">
                    {erro}
                </div>

            )}

            {mensagem && (

                <div className="admin-message success" role="status">
                    {mensagem}
                </div>

            )}

            {carregando ? (

                <div className="empty-state">
                    <p>Carregando ocorrências...</p>
                </div>

            ) : alertasFiltrados.length === 0 ? (

                <div className="empty-state">

                    <BellRing size={42} />

                    <h3>Nenhuma ocorrência</h3>

                    <p>
                        Não existem alertas neste filtro.
                    </p>

                </div>

            ) : (

                <div className="admin-alert-list">

                    {alertasFiltrados.map((alerta) => (

                        <article
                            className="admin-alert"
                            key={alerta.id}
                        >

                            <div className="admin-alert-header">

                                <div className="admin-line">

                                    <BusFront size={26} />

                                    <div>

                                        <h3>
                                            {alerta.numero_linha}
                                        </h3>

                                        <p>
                                            {alerta.nome_linha}
                                        </p>

                                    </div>

                                </div>

                                <span className={
                                    `admin-status ${alerta.status}`
                                }>

                                    {STATUS_LABELS[alerta.status]}

                                </span>

                            </div>

                            <div className="admin-alert-body">

                                <strong>

                                    {ALERT_TYPES[alerta.tipo]?.label
                                        || "Outros"}

                                </strong>

                                <p>{alerta.descricao}</p>

                                <div className="admin-location">

                                    <MapPin size={17} />

                                    {alerta.bairro} — {alerta.local}

                                </div>

                                <small>

                                    Registrado em:{" "}

                                    {new Date(
                                        alerta.criado_em
                                    ).toLocaleString("pt-BR", {
                                        timeZone: "America/Sao_Paulo"
                                    })}

                                </small>

                            </div>

                            {alerta.status === "pendente" && (

                                <div className="admin-actions">

                                    <button
                                        className="btn admin-approve"
                                        disabled={processando !== null}
                                        onClick={() =>
                                            executarAcao(
                                                alerta.id,
                                                "aprovar"
                                            )
                                        }
                                    >

                                        <CircleCheck size={18} />

                                        Aprovar

                                    </button>

                                    <button
                                        className="btn admin-reject"
                                        disabled={processando !== null}
                                        onClick={() =>
                                            executarAcao(
                                                alerta.id,
                                                "rejeitar"
                                            )
                                        }
                                    >

                                        <CircleX size={18} />

                                        Rejeitar

                                    </button>

                                </div>

                            )}

                            {alerta.status === "publicado" && (

                                <div className="admin-actions">

                                    <button
                                        className="btn admin-approve"
                                        disabled={processando !== null}
                                        onClick={() =>
                                            executarAcao(
                                                alerta.id,
                                                "resolver"
                                            )
                                        }
                                    >

                                        <CircleCheck size={18} />

                                        Normalizar ocorrência

                                    </button>

                                </div>

                            )}

                        </article>

                    ))}

                </div>

            )}

        </section>

    );

}
