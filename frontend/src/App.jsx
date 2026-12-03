
import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AlertDetails from "./pages/AlertDetails";
import CreateAlert from "./pages/CreateAlert";
import About from "./pages/About";
import Admin from "./pages/Admin";

import "./App.css";

function NotFound() {

    return (

        <section className="container temporary-page">

            <h1>Página não encontrada</h1>

            <p>
                O endereço solicitado não está disponível.
            </p>

            <Link to="/" className="btn btn-primary">

                Voltar ao início

            </Link>

        </section>

    );

}

export default function App() {

    return (

        <BrowserRouter>

            <Header />

            <main className="main-content">

                <Routes>

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/alerta/:id"
                        element={<AlertDetails />}
                    />

                    <Route
                        path="/enviar-alerta"
                        element={<CreateAlert />}
                    />

                    <Route
                        path="/sobre"
                        element={<About />}
                    />

                    <Route
                        path="/admin"
                        element={<Admin />}
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Routes>

            </main>

            <Footer />

        </BrowserRouter>

    );

}
