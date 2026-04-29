import { useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useResetPassword } from "../hooks/useResetPassword";
import logo from "../../../assets/img/kinal_sports.png";

export const ResetPasswordPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const token = new URLSearchParams(location.search).get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");

  const handleFinish = useCallback(
    (result) => {
      if (result === "success") {
        setTimeout(() => navigate("/"), 2500);
      }
    },
    [navigate]
  );

  const { status, message, submitReset } = useResetPassword(token, handleFinish);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (!newPassword || newPassword.length < 6) {
      setFormError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setFormError("Las contraseñas no coinciden.");
      return;
    }

    submitReset(newPassword);
  };

  const invalidToken = !token;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg border border-gray-200 p-6 md:p-10">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src={logo}
            alt="Kinal Sports"
            className="h-20 w-auto"
          />
        </div>

        <div className="text-center mb-6">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Restablecer Contraseña
          </h1>
          <p className="text-gray-600 text-base max-w-md mx-auto">
            {invalidToken
              ? "El enlace no es válido o ha expirado."
              : "Ingresa tu nueva contraseña para recuperar el acceso."}
          </p>
        </div>

        {/* Estado: token inválido XD */}
        {invalidToken && (
          <div className="text-center">
            <p className="text-red-500 font-medium mb-4">
              No se encontró un token válido en el enlace. Por favor solicita un
              nuevo correo de recuperación.
            </p>
            <button
              onClick={() => navigate("/")}
              className="text-blue-600 hover:underline text-sm"
            >
              Volver al inicio
            </button>
          </div>
        )}

        {/* Estado: éxitoso we */}
        {!invalidToken && status === "success" && (
          <div className="text-center">
            <p className="text-green-600 font-semibold text-lg" aria-live="polite">
              {message}
            </p>
          </div>
        )}

        {!invalidToken && status === "error" && (
          <div className="text-center">
            <p className="text-red-500 font-medium mb-4" aria-live="polite">
              {message}
            </p>
            <button
              onClick={() => navigate("/")}
              className="text-blue-600 hover:underline text-sm"
            >
              Solicitar nuevo enlace
            </button>
          </div>
        )}

        {!invalidToken && (status === "idle" || status === "loading") && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="newPassword"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Nueva contraseña
              </label>
              <input
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                disabled={status === "loading"}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                required
              />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Confirmar contraseña
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repite la contraseña"
                disabled={status === "loading"}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                required
              />
            </div>

            {formError && (
              <p className="text-red-500 text-sm" aria-live="polite">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Procesando..." : "Restablecer contraseña"}
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-gray-500 hover:text-gray-700 text-sm hover:underline"
              >
                Volver al inicio
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
