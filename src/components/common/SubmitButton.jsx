import React from "react";

function SubmitButton({ label = "Submit", disabled = false }) {
    return (
        <button
            type="submit"
            disabled={disabled}
            className="px-4 py-2 bg-headerColor text-white rounded disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
            {label}
        </button>
    );
}

export default SubmitButton;
