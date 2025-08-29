import React from "react";
import "./style.css";
export default function Input({ label, children }) {
    return (
        <div className="input-contain">
            <label htmlFor="">{label}</label>
            {children}
        </div>
    );
}
