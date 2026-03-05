// src/utils/contactPicker.js

export async function pickContactNative() {
    // Secure context required (https or localhost)
    if (!window.isSecureContext) {
        return { autoFilled: false, reason: "insecure" };
    }

    const nav = window.navigator;

    // Web Contact Picker API supported?
    if (!nav || !nav.contacts || typeof nav.contacts.select !== "function") {
        return { autoFilled: false, reason: "not-supported" };
    }

    try {
        const props = ["name", "tel"];
        const opts = { multiple: false };

        const result = await nav.contacts.select(props, opts);

        if (!result || result.length === 0) {
            return { autoFilled: false, reason: "cancelled" };
        }

        const c = result[0];

        const name = Array.isArray(c.name) ? c.name[0] : c.name;
        const phone = Array.isArray(c.tel) ? c.tel[0] : c.tel;

        const cleanedPhone = phone ? phone.replace(/[^\d+]/g, "") : "";

        return {
            autoFilled: true,
            name: name || "",
            phone: cleanedPhone || ""
        };

    } catch (err) {
        console.error("Contact Picker Error:", err);
        return { autoFilled: false, reason: "error" };
    }
}
