import { useState } from "react";
import { resetPassword as resetPasswordRequest } from "../../../shared/api";
import { showError, showSuccess } from "../../../shared/utils/toast.js";

//recibe token 
export const useResetPassword = (token, onSuccess) => {
  const [status, setStatus] = useState("idle"); 
  const [message, setMessage] = useState("");

  const submitReset = async (newPassword) => {
    if (!token) {
      setStatus("error");
      setMessage("El enlace de recuperación no es válido.");
      showError("El enlace de recuperación no es válido.");
      onSuccess && onSuccess("error");
      return;
    }

    if (!newPassword || newPassword.length < 6) {
      setStatus("error");
      setMessage("La contraseña debe tener al menos 6 caracteres.");
      showError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await resetPasswordRequest(token, newPassword);

      if (res.status === 200) {
        const successMessage =
          "Tu contraseña fue actualizada correctamente. Serás redirigido al login...";
        setStatus("success");
        setMessage(successMessage);
        showSuccess("¡Contraseña restablecida correctamente!");
        onSuccess && onSuccess("success");
      } else {
        throw new Error("Respuesta inesperada del servidor.");
      }
    } catch (err) {
      const serverMsg =
        err?.response?.data?.message || "El enlace ha expirado o no es válido.";
      setStatus("error");
      setMessage(serverMsg);
      showError(serverMsg);
      onSuccess && onSuccess("error");
    }
  };

  return { status, message, submitReset };
};