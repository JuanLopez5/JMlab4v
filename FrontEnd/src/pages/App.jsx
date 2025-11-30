import React, { useState } from "react";
import Home from "./Home.jsx";
import CreditForm from "../components/CreditForm.jsx";

export default function App() {
    const [showForm, setShowForm] = useState(false);

    return (
        <div className="p-6">
            {showForm ? (
                <CreditForm onCancel={() => setShowForm(false)} />
            ) : (
                <Home onCreate={() => setShowForm(true)} />
            )}
        </div>
    );
}
