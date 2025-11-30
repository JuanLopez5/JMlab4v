import React, { useState } from "react";
import { useMutation } from "@apollo/client";
import { REQUEST_CREDIT } from "../graphql/mutations";
import { GET_ALL_CREDITS } from "../graphql/queries";

export default function CreditForm({ onCancel }) {

    const [form, setForm] = useState({
        clientName: "",
        clientIdentifier: "",
        amount: "",
        interestRate: "",
        termMonths: "",
        category: "PERSONAL",
        notes: "",
    });

    const [createCredit] = useMutation(REQUEST_CREDIT, {
        refetchQueries: [{ query: GET_ALL_CREDITS }],
    });

    const submit = (e) => {
        e.preventDefault();

        createCredit({
            variables: {
                ...form,
                amount: parseFloat(form.amount),
                interestRate: parseFloat(form.interestRate),
                termMonths: parseInt(form.termMonths),
            },
        }).then(() => {
            alert("Crédito creado correctamente");
            onCancel();
        });
    };

    return (
        <form onSubmit={submit} className="bg-white shadow rounded p-4 grid gap-3">

            <h2 className="text-xl font-bold">Crear Crédito</h2>

            <input
                className="p-2 border rounded"
                placeholder="Nombre del cliente"
                value={form.clientName}
                onChange={(e) => setForm({ ...form, clientName: e.target.value })}
            />

            <input
                className="p-2 border rounded"
                placeholder="Identificación"
                value={form.clientIdentifier}
                onChange={(e) => setForm({ ...form, clientIdentifier: e.target.value })}
            />

            <input
                className="p-2 border rounded"
                placeholder="Monto"
                type="number"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />

            <input
                className="p-2 border rounded"
                placeholder="Tasa de interés"
                type="number"
                value={form.interestRate}
                onChange={(e) => setForm({ ...form, interestRate: e.target.value })}
            />

            <input
                className="p-2 border rounded"
                placeholder="Meses del crédito"
                type="number"
                value={form.termMonths}
                onChange={(e) => setForm({ ...form, termMonths: e.target.value })}
            />

            <select
                className="p-2 border rounded"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
                <option value="PERSONAL">PERSONAL</option>
                <option value="MORTGAGE">MORTGAGE</option>
                <option value="AUTO">AUTO</option>
                <option value="STUDENT">STUDENT</option>
                <option value="BUSINESS">BUSINESS</option>
            </select>

            <textarea
                className="p-2 border rounded"
                placeholder="Notas"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />

            <button className="bg-blue-600 text-white p-2 rounded">
                Guardar Crédito
            </button>

            <button
                type="button"
                className="bg-gray-500 text-white p-2 rounded"
                onClick={onCancel}
            >
                Cancelar
            </button>

        </form>
    );
}
