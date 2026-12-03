
import { Link } from "react-router-dom";

import {
    BusFront,
    MapPin,
    Clock,
    ChevronRight,
    CircleCheck,
    CircleAlert
} from "lucide-react";

import { ALERT_TYPES } from "../data/alerts";

function formatarData(data) {

    const date = new Date(data);

    if (Number.isNaN(date.getTime())) {
        return "Data indisponível";
    }

    return new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "America/Sao_Paulo"
    }).format(date);

}

export default function AlertCard({ alert }) {

    const resolvido = alert.status === "resolvido";

    const tipo = ALERT_TYPES[alert.tipo] || {
        label: "Outros",
        color: "neutral"
    };

    const label = resolvido
        ? "Normalizado"
        : tipo.label;

    const color = resolvido
        ? "success"
        : tipo.color;

    return (

        <article className="alert-card">

            <div className="alert-card-header">

                <div className="alert-bus-icon">

                    <BusFront size={27} />

                </div>

                <div className="alert-line">

                    <h3>
                        {alert.numero_linha}
                    </h3>

                    <p>
                        {alert.nome_linha}
                    </p>

                </div>

                <Link
                    to={`/alerta/${alert.id}`}
                    className="alert-arrow"
                    aria-label={
                        `Ver detalhes da linha ${alert.numero_linha}`
                    }
                >

                    <ChevronRight size={24} />

                </Link>

            </div>

            <div className="alert-card-body">

                <div className={`alert-badge ${color}`}>

                    {resolvido
                        ? <CircleCheck size={15} />
                        : <CircleAlert size={15} />
                    }

                    {label}

                </div>

                {alert.demonstrativo && (

                    <span className="demo-label">
                        Dados demonstrativos
                    </span>

                )}

                <p className="alert-description">

                    {alert.descricao}

                </p>

            </div>

            <div className="alert-card-footer">

                <div className="alert-location">

                    <MapPin size={16} />

                    <span>{alert.bairro}</span>

                </div>

                <div className="alert-time">

                    <Clock size={15} />

                    <time dateTime={alert.criado_em}>
                        {formatarData(alert.criado_em)}
                    </time>

                </div>

            </div>

            <Link
                to={`/alerta/${alert.id}`}
                className="alert-details-link"
            >

                Ver detalhes

                <ChevronRight size={17} />

            </Link>

        </article>

    );
}
