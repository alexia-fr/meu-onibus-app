
import { useState } from "react";

import { Link, NavLink } from "react-router-dom";

import {
    BusFront,
    Plus,
    Menu,
    X
} from "lucide-react";

export default function Header() {

    const [menuAberto, setMenuAberto] = useState(false);

    function fecharMenu() {
        setMenuAberto(false);
    }

    return (

        <header className="header">

            <div className="container header-content">

                <Link
                    to="/"
                    className="brand"
                    onClick={fecharMenu}
                >

                    <div className="brand-icon">
                        <BusFront size={27} />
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

                <button
                    type="button"
                    className="mobile-menu-button"
                    onClick={() => setMenuAberto(!menuAberto)}
                    aria-label={
                        menuAberto
                            ? "Fechar menu"
                            : "Abrir menu"
                    }
                    aria-expanded={menuAberto}
                    aria-controls="main-navigation"
                >

                    {menuAberto
                        ? <X size={26} />
                        : <Menu size={26} />
                    }

                </button>

                <nav
                    id="main-navigation"
                    className={
                        `navigation ${menuAberto ? "open" : ""}`
                    }
                    aria-label="Navegação principal"
                >

                    <NavLink
                        to="/"
                        end
                        onClick={fecharMenu}
                    >
                        Início
                    </NavLink>

                    <NavLink
                        to="/sobre"
                        onClick={fecharMenu}
                    >
                        Sobre
                    </NavLink>

                    <Link
                        to="/enviar-alerta"
                        className="btn btn-primary"
                        onClick={fecharMenu}
                    >

                        <Plus size={20} />

                        Enviar alerta

                    </Link>

                </nav>

            </div>

        </header>

    );
}
