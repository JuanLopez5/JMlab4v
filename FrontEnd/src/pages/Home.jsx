import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_CREDITS } from "../graphql/queries";
import CreditList from "../components/CreditList";

export default function Home({ onCreate }) {

    const { data, loading, refetch } = useQuery(GET_ALL_CREDITS);

    return (
        <div className="space-y-4">

            <h1 className="text-3xl font-bold text-blue-700">
                Gestión de Créditos
            </h1>

            <div className="flex gap-4">
                <button
                    className="bg-blue-600 text-white py-2 px-4 rounded shadow"
                    onClick={() => refetch()}
                >
                    Cargar Créditos
                </button>

                <button
                    className="bg-green-600 text-white py-2 px-4 rounded shadow"
                    onClick={onCreate}
                >
                    Crear Crédito
                </button>
            </div>

            {loading && <p>Cargando...</p>}

            {data?.allCredits && (
                <CreditList credits={data.allCredits} />
            )}
        </div>
    );
}
