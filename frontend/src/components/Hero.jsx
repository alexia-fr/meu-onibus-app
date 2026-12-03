
import { Link } from "react-router-dom";

import {
    MapPin,
    PlusCircle,
    BusFront,
    Route,
    BellRing
} from "lucide-react";

export default function Hero() {

    return (

        <section className="hero">

            <div className="container hero-content">

                <div className="hero-information">

                    <div className="hero-location">

                        <MapPin size={18} />

                        <span>
                            Sacomã e Região, SP
                        </span>

                    </div>

                    <h1>

                        Sua viagem começa com
                        {" "}
                        <span>informação.</span>

                    </h1>

                    <p>

                        Acompanhe desvios, interrupções
                        e alterações nas linhas de ônibus
                        da sua região antes de sair de casa.

                    </p>

                    <Link
                        to="/enviar-alerta"
                        className="btn btn-primary hero-button"
                    >

                        <PlusCircle size={21} />

                        Enviar um alerta

                    </Link>

                </div>

                <div
                    className="hero-visual"
                    aria-hidden="true"
                >

                    <div className="hero-decoration">

                        <div className="hero-bus">

                            <BusFront
                                size={110}
                                strokeWidth={1.5}
                            />

                        </div>

                        <div className="hero-floating hero-route">

                            <Route size={27} />

                        </div>

                        <div className="hero-floating hero-notification">

                            <BellRing size={27} />

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );
}
