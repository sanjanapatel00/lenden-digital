import React, { useState } from "react";

export default function ContactModal({ open, onClose, onSelect }) {
  if (!open) return null;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 w-full max-w-md rounded-xl shadow-xl">
        <h2 className="text-lg font-semibold mb-4">Enter Contact Manually</h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name (optional)"
          className="w-full border rounded-lg px-4 py-3 mb-3"
        />

        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
          className="w-full border rounded-lg px-4 py-3 mb-3"
        />

        <button
          onClick={() => {
            if (!phone.trim()) return alert("Phone required");
            onSelect({ name, phone });
            onClose();
          }}
          className="w-full bg-emerald-600 text-white py-3 rounded-lg mb-2"
        >
          Use Contact
        </button>

        <button
          onClick={onClose}
          className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
