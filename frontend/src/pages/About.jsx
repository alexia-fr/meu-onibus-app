
import { Link } from "react-router-dom";

import {
    BusFront,
    Users,
    MapPin,
    ShieldCheck,
    Info,
    ArrowLeft,
    PlusCircle
} from "lucide-react";

export default function About() {

    return (

        <section className="container inner-page">

            <Link to="/" className="back-link">

                <ArrowLeft size={19} />

                Voltar ao início

            </Link>

            <div className="about-panel">

                <div className="about-heading">

                    <div className="about-icon">

                        <BusFront size={42} />

                    </div>

                    <h1>Sobre o Meu Ônibus App</h1>

                    <p>
                        Informação que conecta pessoas
                        e melhora a mobilidade urbana.
                    </p>

                </div>

                <div className="about-section">

                    <h2>Nosso propósito</h2>

                    <p>

                        O Meu Ônibus App é um projeto de
                        extensão universitária desenvolvido
                        para facilitar o acesso às informações
                        sobre alterações no transporte público.

                    </p>

                    <p>

                        A plataforma permite que passageiros
                        compartilhem informações sobre desvios,
                        interrupções, atrasos e alterações
                        nas linhas de ônibus da região.

                    </p>

                </div>

                <div className="about-features">

                    <article className="about-feature">

                        <Users size={28} />

                        <h3>Colaboração comunitária</h3>

                        <p>
                            Passageiros compartilham informações
                            para ajudar outros moradores.
                        </p>

                    </article>

                    <article className="about-feature">

                        <MapPin size={28} />

                        <h3>Atuação regional</h3>

                        <p>
                            Sacomã, Ipiranga e bairros
                            próximos, em São Paulo.
                        </p>

                    </article>

                    <article className="about-feature">

                        <ShieldCheck size={28} />

                        <h3>Moderação de conteúdo</h3>

                        <p>
                            Os relatos passam por análise
                            antes de serem publicados.
                        </p>

                    </article>

                </div>

                <div className="about-section">

                    <h2>Como funciona?</h2>

                    <ol className="about-steps">

                        <li>
                            O passageiro identifica uma
                            ocorrência no transporte público.
                        </li>

                        <li>
                            Envia um relato por meio
                            do formulário da plataforma.
                        </li>

                        <li>
                            O relato é analisado pela
                            administração do projeto.
                        </li>

                        <li>
                            Após aprovação, a informação
                            fica disponível para a comunidade.
                        </li>

                    </ol>

                </div>

                <div className="information-notice">

                    <Info size={22} />

                    <p>

                        O Meu Ônibus App é uma iniciativa
                        independente e não possui vínculo
                        oficial com a SPTrans ou com a
                        Prefeitura de São Paulo.

                        Consulte os canais oficiais para
                        confirmar informações sobre o
                        transporte público.

                    </p>

                </div>

                <Link
                    to="/enviar-alerta"
                    className="btn btn-primary about-button"
                >

                    <PlusCircle size={20} />

                    Contribuir com a comunidade

                </Link>

            </div>

        </section>

    );

}
