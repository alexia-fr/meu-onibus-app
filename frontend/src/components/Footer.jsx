
import { Link } from "react-router-dom";

import {
    BusFront,
    MapPin,
    Info
} from "lucide-react";

export default function Footer() {

    return (

        <footer className="footer">

            <div className="container">

                <div className="footer-content">

                    <div className="footer-about">

                        <div className="footer-brand">

                            <BusFront size={26} />

                            <span>Meu Ônibus App</span>

                        </div>

                        <p>
                            Informação comunitária para
                            melhorar a mobilidade urbana
                            e facilitar o dia a dia dos
                            passageiros.
                        </p>

                        <div className="footer-location">

                            <MapPin size={16} />

                            Sacomã e Região — São Paulo, SP

                        </div>

                    </div>

                    <div className="footer-links">

                        <h3>Navegação</h3>

                        <Link to="/">
                            Início
                        </Link>

                        <Link to="/enviar-alerta">
                            Enviar alerta
                        </Link>

                        <Link to="/sobre">
                            Sobre o projeto
                        </Link>

                    </div>

                    <div className="footer-disclaimer">

                        <h3>
                            <Info size={18} />
                            Informação importante
                        </h3>

                        <p>
                            Esta é uma iniciativa comunitária
                            independente. Não é um serviço
                            oficial da SPTrans ou da
                            Prefeitura de São Paulo.
                        </p>

                    </div>

                </div>

                <div className="footer-bottom">

                    <span>
                        © {new Date().getFullYear()}
                        {" "}Meu Ônibus App.
                    </span>

                    <span>
                        Projeto de Extensão Universitária
                    </span>

                </div>

            </div>

        </footer>

    );
}
