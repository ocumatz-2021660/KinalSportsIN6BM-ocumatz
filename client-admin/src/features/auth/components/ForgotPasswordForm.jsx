import { useState } from "react";
import { forgotPassword } from "../../../shared/api";
import { showError, showSuccess } from "../../../shared/utils/toast.js";


export const ForgotPasswordForm = ({ onSwitch }) => {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("idle"); 

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !/\S+@\S+\.\S+/.test(email)) {
            showError("Por favor ingresa un correo válido.");
            return;
        }

        setStatus("loading");

        try {
            await forgotPassword(email);
            setStatus("sent");
            showSuccess("Si el correo existe, recibirás las instrucciones en breve.");
        } catch {
            setStatus("sent");
            showSuccess("Si el correo existe, recibirás las instrucciones en breve.");
        }
    };

    if (status === "sent") {
        return (
            <div className="text-center space-y-4">
                <p className="text-green-600 font-medium">
                    Si existe una cuenta con ese correo, recibirás un enlace para
                    restablecer tu contraseña.
                </p>
                <p className="text-gray-500 text-sm">
                    Revisa también tu carpeta de spam.
                </p>
                <button
                    type="button"
                    onClick={onSwitch}
                    className="text-blue-600 hover:underline text-sm"
                >
                    Volver al inicio de sesión
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label
                    htmlFor="forgot-email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    Correo electrónico
                </label>
                <input
                    id="forgot-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="correo@ejemplo.com"
                    disabled={status === "loading"}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                    required
                />
            </div>

            <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {status === "loading" ? "Enviando..." : "Enviar instrucciones"}
            </button>

            <div className="text-center">
                <button
                    type="button"
                    onClick={onSwitch}
                    className="text-gray-500 hover:text-gray-700 text-sm hover:underline"
                >
                    Volver al inicio de sesión
                </button>
            </div>
        </form>
    );
};
