
CREATE TABLE IF NOT EXISTS alertas (

    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    numero_linha VARCHAR(20) NOT NULL,

    nome_linha VARCHAR(120) NOT NULL,

    tipo VARCHAR(30) NOT NULL,

    bairro VARCHAR(100) NOT NULL,

    local VARCHAR(200) NOT NULL,

    descricao TEXT NOT NULL,

    status VARCHAR(20) NOT NULL DEFAULT 'pendente',

    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    publicado_em TIMESTAMPTZ,

    resolvido_em TIMESTAMPTZ,

    CONSTRAINT ck_alertas_tipo CHECK (

        tipo IN (
            'desvio',
            'ponto_desativado',
            'interrupcao',
            'alteracao',
            'atraso',
            'outros'
        )

    ),

    CONSTRAINT ck_alertas_status CHECK (

        status IN (
            'pendente',
            'publicado',
            'rejeitado',
            'resolvido'
        )

    ),

    CONSTRAINT ck_alertas_descricao CHECK (

        CHAR_LENGTH(TRIM(descricao))
        BETWEEN 10 AND 1000

    ),

    CONSTRAINT ck_alertas_campos CHECK (

        TRIM(numero_linha) <> ''
        AND TRIM(nome_linha) <> ''
        AND TRIM(bairro) <> ''
        AND TRIM(local) <> ''

    )

);


-- ÍNDICES

CREATE INDEX IF NOT EXISTS idx_alertas_status
ON alertas (status);

CREATE INDEX IF NOT EXISTS idx_alertas_tipo
ON alertas (tipo);

CREATE INDEX IF NOT EXISTS idx_alertas_numero_linha
ON alertas (numero_linha);

CREATE INDEX IF NOT EXISTS idx_alertas_criado_em
ON alertas (criado_em DESC);


-- ATUALIZAÇÃO AUTOMÁTICA DA DATA

CREATE OR REPLACE FUNCTION atualizar_data_alerta()
RETURNS TRIGGER AS $$

BEGIN

    NEW.atualizado_em = NOW();

    RETURN NEW;

END;

$$ LANGUAGE plpgsql;


DROP TRIGGER IF EXISTS trg_atualizar_alerta
ON alertas;


CREATE TRIGGER trg_atualizar_alerta

BEFORE UPDATE ON alertas

FOR EACH ROW

EXECUTE FUNCTION atualizar_data_alerta();
