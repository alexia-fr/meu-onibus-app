
import {
    LayoutGrid,
    Route,
    MapPinOff,
    CircleAlert,
    Clock,
    ArrowLeftRight,
    CircleCheck,
    Info
} from "lucide-react";

const filters = [

    {
        value: "todos",
        label: "Todos",
        icon: LayoutGrid
    },
    {
        value: "desvio",
        label: "Desvios",
        icon: Route
    },
    {
        value: "ponto_desativado",
        label: "Pontos desativados",
        icon: MapPinOff
    },
    {
        value: "interrupcao",
        label: "Interrupções",
        icon: CircleAlert
    },
    {
        value: "alteracao",
        label: "Alterações",
        icon: ArrowLeftRight
    },
    {
        value: "atraso",
        label: "Atrasos",
        icon: Clock
    },
    {
        value: "outros",
        label: "Outros",
        icon: Info
    },
    {
        value: "resolvido",
        label: "Normalizados",
        icon: CircleCheck
    }

];

export default function AlertFilters({ selected, onChange }) {

    return (

        <div
            className="alert-filters"
            role="group"
            aria-label="Filtrar alertas"
        >

            {filters.map((filter) => {

                const Icon = filter.icon;

                return (

                    <button
                        key={filter.value}
                        type="button"
                        className={
                            `filter-button ${
                                selected === filter.value
                                    ? "active"
                                    : ""
                            }`
                        }
                        aria-pressed={
                            selected === filter.value
                        }
                        onClick={() => {
                            onChange(filter.value);
                        }}
                    >

                        <Icon size={17} />

                        {filter.label}

                    </button>

                );

            })}

        </div>

    );
}
