
import { useState, useEffect } from "react";

import { Link, useParams } from "react-router-dom";

import {
    ArrowLeft,
    BusFront,
    MapPin,
    CalendarDays,
    CircleAlert,
    CircleCheck,
    Info,
    SearchX,
    LoaderCircle
} from "lucide-react";

import { ALERT_TYPES } from "../data/alerts";

import { buscarAlerta } from "../services/api";

export default function AlertDetails() {

    const { id } = useParams();

    const [alerta, setAlerta] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {

        let ativo = true;

        async function carregarAlerta() {

            setCarregando(true);
            setErro("");
            setAlerta(null);

            try {

                const dados = await buscarAlerta(id);

                if (ativo) {
                    setAlerta(dados);
                }

            } catch (error) {

                if (ativo) {

                    setErro(
                        error.message ||
                        "Não foi possível consultar o alerta."
                    );

                }

            } finally {

                if (ativo) {
                    setCarregando(false);
                }

            }

        }

        carregarAlerta();

        return () => {
            ativo = false;
        };

    }, [id]);


    if (carregando) {

        return (

            <section className="container inner-page">

                <div className="empty-state">

                    <LoaderCircle
                        size={42}
                        className="loading-spinner"
                    />

                    <h3>Carregando ocorrência</h3>

                </div>

            </section>

        );

    }


    if (erro || !alerta) {

        return (

            <section className="container inner-page">

                <div className="empty-state">

                    <SearchX size={48} />

                    <h3>Ocorrência indisponível</h3>

                    <p>
                        {erro || "Alerta não encontrado."}
                    </p>

                    <Link
                        to="/"
                        className="btn btn-primary"
                    >

                        Voltar ao início

                    </Link>

                </div>

            </section>

        );

    }


    const resolvido = alerta.status === "resolvido";

    const tipo = ALERT_TYPES[alerta.tipo] || {
        label: "Outros",
        color: "neutral"
    };

    function formatarData(valor) {

        return new Intl.DateTimeFormat("pt-BR", {
            dateStyle: "long",
            timeStyle: "short",
            timeZone: "America/Sao_Paulo"
        }).format(new Date(valor));

    }

    return (

        <section className="container inner-page">

            <Link to="/" className="back-link">

                <ArrowLeft size={19} />

                Voltar aos alertas

            </Link>

            <div className="details-panel">

                <div className="details-header">

                    <div className="details-bus-icon">

                        <BusFront size={38} />

                    </div>

                    <div>

                        <span className="details-eyebrow">
                            Linha de ônibus
                        </span>

                        <h1>{alerta.numero_linha}</h1>

                        <p>{alerta.nome_linha}</p>

                    </div>

                </div>

                <div className="details-status">

                    <div className={
                        `alert-badge ${
                            resolvido ? "success" : tipo.color
                        }`
                    }>

                        {resolvido
                            ? <CircleCheck size={17} />
                            : <CircleAlert size={17} />
                        }

                        {resolvido
                            ? "Normalizado"
                            : tipo.label
                        }

                    </div>

                </div>

                <div className="details-section">

                    <h2>Sobre a ocorrência</h2>

                    <p>{alerta.descricao}</p>

                </div>

                <div className="details-section">

                    <h2>Localização</h2>

                    <div className="details-information">

                        <MapPin size={22} />

                        <div>

                            <strong>{alerta.bairro}</strong>

                            <p>{alerta.local}</p>

                            <p>São Paulo — SP</p>

                        </div>

                    </div>

                </div>

                <div className="details-section">

                    <h2>Registro da ocorrência</h2>

                    <div className="details-information">

                        <CalendarDays size={22} />

                        <div>

                            <strong>Registrado em</strong>

                            <p>
                                {formatarData(alerta.criado_em)}
                            </p>

                            {alerta.publicado_em && (

                                <>

                                    <strong>Publicado em</strong>

                                    <p>
                                        {formatarData(
                                            alerta.publicado_em
                                        )}
                                    </p>

                                </>

                            )}

                            {alerta.resolvido_em && (

                                <>

                                    <strong>Normalizado em</strong>

                                    <p>
                                        {formatarData(
                                            alerta.resolvido_em
                                        )}
                                    </p>

                                </>

                            )}

                        </div>

                    </div>

                </div>

                <div className="information-notice">

                    <Info size={22} />

                    <p>
                        Esta informação foi enviada pela
                        comunidade. Consulte os canais oficiais
                        da SPTrans para confirmar alterações
                        no transporte.
                    </p>

                </div>

            </div>

        </section>

    );

}

