
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
    BellRing,
    SearchX,
    PlusCircle,
    Info,
    RefreshCw,
    LoaderCircle
} from "lucide-react";

import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import AlertFilters from "../components/AlertFilters";
import AlertCard from "../components/AlertCard";

import { listarAlertas } from "../services/api";

function normalizarTexto(texto) {

    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

}

export default function Home() {

    const [alertas, setAlertas] = useState([]);
    const [busca, setBusca] = useState("");
    const [filtro, setFiltro] = useState("todos");

    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [atualizacao, setAtualizacao] = useState(0);

    useEffect(() => {

        let ativo = true;

        async function carregarAlertas() {

            setCarregando(true);
            setErro("");

            try {

                const dados = await listarAlertas();

                if (ativo) {
                    setAlertas(dados);
                }

            } catch (error) {

                if (ativo) {

                    setErro(
                        error.message ||
                        "Não foi possível carregar os alertas."
                    );

                }

            } finally {

                if (ativo) {
                    setCarregando(false);
                }

            }

        }

        carregarAlertas();

        return () => {
            ativo = false;
        };

    }, [atualizacao]);


    const buscaNormalizada = normalizarTexto(busca);

    const alertasFiltrados = alertas.filter((alerta) => {

        const texto = normalizarTexto(
            `${alerta.numero_linha}
             ${alerta.nome_linha}
             ${alerta.bairro}`
        );

        const correspondeBusca =
            texto.includes(buscaNormalizada);

        const correspondeFiltro =
            filtro === "todos"
                ? true
                : filtro === "resolvido"
                    ? alerta.status === "resolvido"
                    : alerta.tipo === filtro &&
                      alerta.status === "publicado";

        return correspondeBusca && correspondeFiltro;

    });

    const totalAtivos = alertas.filter(
        (alerta) => alerta.status === "publicado"
    ).length;

    function limparFiltros() {

        setBusca("");
        setFiltro("todos");

    }

    function atualizar() {

        setAtualizacao((anterior) => anterior + 1);

    }

    return (

        <>

            <Hero />

            <section className="alerts-section">

                <div className="container">

                    <div className="alerts-heading">

                        <div>

                            <h2>Alertas recentes</h2>

                            <p>
                                Acompanhe as ocorrências
                                nas linhas da sua região.
                            </p>

                        </div>

                        {!carregando && !erro && (

                            <div className="active-alerts">

                                <BellRing size={18} />

                                <span>
                                    {totalAtivos} alertas ativos
                                </span>

                            </div>

                        )}

                    </div>

                    <div className="demo-notice">

                        <Info size={18} />

                        <p>
                            Informações compartilhadas pela
                            comunidade. Consulte os canais
                            oficiais da SPTrans para confirmação.
                        </p>

                    </div>

                    <div className="alerts-controls">

                        <SearchBar
                            value={busca}
                            onChange={setBusca}
                        />

                        <AlertFilters
                            selected={filtro}
                            onChange={setFiltro}
                        />

                    </div>

                    {carregando ? (

                        <div className="empty-state">

                            <LoaderCircle
                                size={42}
                                className="loading-spinner"
                            />

                            <h3>Carregando alertas</h3>

                            <p>Aguarde um momento.</p>

                        </div>

                    ) : erro ? (

                        <div className="empty-state">

                            <Info size={42} />

                            <h3>Não foi possível carregar</h3>

                            <p>{erro}</p>

                            <button
                                className="btn btn-primary"
                                onClick={atualizar}
                            >

                                <RefreshCw size={18} />

                                Tentar novamente

                            </button>

                        </div>

                    ) : (

                        <>

                            <div className="alerts-results">

                                {alertasFiltrados.length}
                                {" "}
                                {alertasFiltrados.length === 1
                                    ? "ocorrência encontrada"
                                    : "ocorrências encontradas"
                                }

                            </div>

                            {alertasFiltrados.length > 0 ? (

                                <div className="alerts-grid">

                                    {alertasFiltrados.map(
                                        (alerta) => (

                                            <AlertCard
                                                key={alerta.id}
                                                alert={alerta}
                                            />

                                        )
                                    )}

                                </div>

                            ) : (

                                <div className="empty-state">

                                    <SearchX size={48} />

                                    <h3>
                                        Nenhum alerta encontrado
                                    </h3>

                                    <p>

                                        {alertas.length === 0
                                            ? "Ainda não existem ocorrências publicadas."
                                            : "Tente buscar outra linha ou alterar os filtros."
                                        }

                                    </p>

                                    {alertas.length > 0 && (

                                        <button
                                            className="btn btn-secondary"
                                            onClick={limparFiltros}
                                        >

                                            Limpar filtros

                                        </button>

                                    )}

                                </div>

                            )}

                        </>

                    )}

                    <div className="community-banner">

                        <div className="community-information">

                            <h2>
                                Encontrou algum problema
                                no seu trajeto?
                            </h2>

                            <p>
                                Compartilhe informações e ajude
                                outros passageiros da sua região.
                            </p>

                        </div>

                        <Link
                            to="/enviar-alerta"
                            className="btn btn-primary"
                        >

                            <PlusCircle size={20} />

                            Enviar alerta

                        </Link>

                    </div>

                </div>

            </section>

        </>

    );

}

