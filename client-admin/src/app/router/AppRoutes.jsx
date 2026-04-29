import { Routes, Route } from "react-router-dom";
import { AuthPage } from "../../features/auth/pages/AuthPage.jsx";
import { DashboardPage } from "../layouts/DashboardPage.jsx";
import { RoleGuard } from "./RoleGuard.jsx";
import { ProtectedRoute } from "./ProtectedRoute.jsx";
import { Users } from "../../features/users/components/Users.jsx";
import { Fields } from "../../features/fields/components/Fields.jsx";
import { VerifyEmailPage } from "../../features/auth/pages/VerifyEmailPage.jsx";
import { ResetPasswordPage } from "../../features/auth/pages/ResetPasswordPage.jsx";
import { UnauthorizedPage } from "../../features/auth/pages/UnauthorizedPage.jsx";

export const AppRoutes = () => {
    return (
        <Routes>
            {/* RUTAS PÚBLICAS */}
            <Route path="/" element={<AuthPage />} />
            <Route path="/verify-email" element={<VerifyEmailPage />} />

            {/*
             * Ruta pública: recibe el token por query param (?token=...)
             * Ejemplo de URL enviada por correo:
             *   https://tuapp.com/reset-password?token=eyJhbGci...
             *
             * NO está protegida por ProtectedRoute porque el usuario
             * aún no ha iniciado sesión cuando llega aquí.
             */}
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            <Route path="unauthorized" element={<UnauthorizedPage />} />

            {/* RUTAS PROTEGIDAS + ROL */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <RoleGuard allowedRoles={["ADMIN_ROLE"]}>
                            <DashboardPage />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            >
                <Route path="users" element={<Users />} />
                <Route path="fields" element={<Fields />} />
            </Route>
        </Routes>
    )
}
