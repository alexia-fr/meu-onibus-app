

import { useState } from "react";

import { Link } from "react-router-dom";

import {
    ArrowLeft,
    Send,
    Info,
    CircleCheck,
    LoaderCircle
} from "lucide-react";

import { ALERT_TYPES } from "../data/alerts";

import { criarAlerta } from "../services/api";

const INITIAL_FORM = {
    numero_linha: "",
    nome_linha: "",
    tipo: "",
    bairro: "",
    local: "",
    descricao: ""
};

export default function CreateAlert() {

    const [form, setForm] = useState(INITIAL_FORM);

    const [enviando, setEnviando] = useState(false);
    const [sucesso, setSucesso] = useState(false);
    const [erro, setErro] = useState("");

    function handleChange(event) {

        const { name, value } = event.target;

        setForm((anterior) => ({
            ...anterior,
            [name]: value
        }));

        setErro("");

    }

    async function handleSubmit(event) {

        event.preventDefault();

        if (enviando) return;

        setErro("");

        const dados = Object.fromEntries(

            Object.entries(form).map(
                ([campo, valor]) => [campo, valor.trim()]
            )

        );

        if (Object.values(dados).some(
            (valor) => !valor
        )) {

            setErro(
                "Preencha todos os campos obrigatórios."
            );

            return;

        }

        if (dados.descricao.length < 10) {

            setErro(
                "A descrição deve possuir pelo menos 10 caracteres."
            );

            return;

        }

        setEnviando(true);

        try {

            await criarAlerta(dados);

            setForm(INITIAL_FORM);
            setSucesso(true);

        } catch (error) {

            setErro(
                error.message ||
                "Não foi possível enviar a ocorrência."
            );

        } finally {

            setEnviando(false);

        }

    }


    if (sucesso) {

        return (

            <section className="container inner-page">

                <div className="form-panel submission-success">

                    <div className="submission-success-icon">

                        <CircleCheck size={48} />

                    </div>

                    <h1>Alerta enviado!</h1>

                    <p>

                        Sua ocorrência foi registrada e será
                        analisada pela administração antes
                        de ser publicada.

                    </p>

                    <p>

                        Obrigado por contribuir com
                        a mobilidade da comunidade.

                    </p>

                    <div className="submission-actions">

                        <Link
                            to="/"
                            className="btn btn-primary"
                        >

                            Voltar ao início

                        </Link>

                        <button
                            className="btn btn-outline"
                            onClick={() => setSucesso(false)}
                        >

                            Enviar outro alerta

                        </button>

                    </div>

                </div>

            </section>

        );

    }


    return (

        <section className="container inner-page">

            <Link to="/" className="back-link">

                <ArrowLeft size={19} />

                Voltar ao início

            </Link>

            <div className="form-panel">

                <div className="form-heading">

                    <h1>Enviar um alerta</h1>

                    <p>
                        Encontrou algum problema no seu trajeto?
                        Compartilhe a informação e ajude
                        outros passageiros.
                    </p>

                </div>

                <div className="information-notice">

                    <Info size={22} />

                    <p>
                        Os relatos serão analisados antes
                        da publicação. Informe apenas
                        ocorrências que você possa confirmar.
                        Não inclua dados pessoais.
                    </p>

                </div>

                <form
                    className="alert-form"
                    onSubmit={handleSubmit}
                >

                    <fieldset
                        className="alert-form-fields"
                        disabled={enviando}
                    >

                        <div className="form-grid">

                            <div className="form-field">

                                <label htmlFor="numero_linha">
                                    Número da linha *
                                </label>

                                <input
                                    id="numero_linha"
                                    name="numero_linha"
                                    placeholder="Ex.: 0000-10"
                                    value={form.numero_linha}
                                    onChange={handleChange}
                                    maxLength={20}
                                    required
                                />

                            </div>

                            <div className="form-field">

                                <label htmlFor="nome_linha">
                                    Nome da linha *
                                </label>

                                <input
                                    id="nome_linha"
                                    name="nome_linha"
                                    placeholder="Nome ou destino da linha"
                                    value={form.nome_linha}
                                    onChange={handleChange}
                                    maxLength={120}
                                    required
                                />

                            </div>

                        </div>

                        <div className="form-field">

                            <label htmlFor="tipo">
                                Tipo de ocorrência *
                            </label>

                            <select
                                id="tipo"
                                name="tipo"
                                value={form.tipo}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Selecione uma opção
                                </option>

                                {Object.entries(ALERT_TYPES).map(
                                    ([value, tipo]) => (

                                        <option
                                            key={value}
                                            value={value}
                                        >

                                            {tipo.label}

                                        </option>

                                    )
                                )}

                            </select>

                        </div>

                        <div className="form-field">

                            <label htmlFor="bairro">
                                Bairro *
                            </label>

                            <input
                                id="bairro"
                                name="bairro"
                                placeholder="Ex.: Sacomã"
                                value={form.bairro}
                                onChange={handleChange}
                                maxLength={100}
                                required
                            />

                        </div>

                        <div className="form-field">

                            <label htmlFor="local">
                                Local da ocorrência *
                            </label>

                            <input
                                id="local"
                                name="local"
                                placeholder="Rua, avenida ou ponto de referência"
                                value={form.local}
                                onChange={handleChange}
                                maxLength={200}
                                required
                            />

                        </div>

                        <div className="form-field">

                            <label htmlFor="descricao">
                                Descreva a ocorrência *
                            </label>

                            <textarea
                                id="descricao"
                                name="descricao"
                                placeholder="Explique o que aconteceu."
                                value={form.descricao}
                                onChange={handleChange}
                                rows={6}
                                minLength={10}
                                maxLength={1000}
                                required
                            />

                            <span className="field-counter">

                                {form.descricao.length}/1000

                            </span>

                        </div>

                        <p className="form-required">

                            * Campos obrigatórios

                        </p>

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
                            disabled={enviando}
                        >

                            {enviando ? (

                                <>

                                    <LoaderCircle
                                        size={20}
                                        className="loading-spinner"
                                    />

                                    Enviando...

                                </>

                            ) : (

                                <>

                                    <Send size={20} />

                                    Enviar alerta

                                </>

                            )}

                        </button>

                    </fieldset>

                </form>

            </div>

        </section>

    );

}

