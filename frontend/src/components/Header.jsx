import { Link, NavLink } from "react-router-dom";
import { BusFront, Plus } from "lucide-react";

export default function Header() {
    return (
        <header className="header">
            <div className="container header-content">

                <Link to="/" className="brand">
                    <div className="brand-icon">
                        <BusFront size={26} />
                    </div>

                    <div className="brand-text">
                        <span className="brand-name">
                            meu<span>ônibus</span>
                        </span>

                        <span className="brand-subtitle">
                            Mobilidade comunitária
                        </span>
                    </div>
                </Link>

                <nav className="navigation">
                    <NavLink to="/" end>
                        Início
                    </NavLink>

                    <NavLink to="/sobre">
                        Sobre
                    </NavLink>

                    <Link
                        to="/enviar-alerta"
                        className="btn btn-primary"
                    >
                        <Plus size={18} />
                        Enviar alerta
                    </Link>
                </nav>

            </div>
        </header>
    );
}