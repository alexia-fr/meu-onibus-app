
import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange }) {

    return (

        <div className="search-bar">

            <Search
                size={23}
                className="search-icon"
                aria-hidden="true"
            />

            <input
                type="search"
                placeholder="Qual linha você procura?"
                aria-label="Buscar linha de ônibus ou bairro"
                value={value}
                onChange={(event) => {
                    onChange(event.target.value);
                }}
            />

            {value && (

                <button
                    type="button"
                    className="search-clear"
                    onClick={() => onChange("")}
                    aria-label="Limpar busca"
                >

                    <X size={20} />

                </button>

            )}

        </div>

    );
}
