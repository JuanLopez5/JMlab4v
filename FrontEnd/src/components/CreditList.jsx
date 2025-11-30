import React from "react";

export default function CreditList({ credits }) {
    return (
        <table className="w-full bg-white shadow rounded mt-4">
            <thead>
            <tr className="bg-blue-500 text-white">
                <th className="p-2">ID</th>
                <th className="p-2">Cliente</th>
                <th className="p-2">Monto</th>
                <th className="p-2">Categoria</th>
                <th className="p-2">Estado</th>
            </tr>
            </thead>

            <tbody>
            {credits.map(c => (
                <tr key={c.id} className="border-t">
                    <td className="p-2">{c.id}</td>
                    <td className="p-2">{c.clientName}</td>
                    <td className="p-2">{c.amount}</td>
                    <td className="p-2">{c.category}</td>
                    <td className="p-2">{c.status}</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}
