import { type ReactNode, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { me } from "../api/auth";

interface Props {
    children: React.ReactNode;
}

export default function ProtectedRoute({ children }: Props) {

    const [loading, setLoading] = useState(true);
    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {

        const checkLogin = async () => {

            try {

                // memanggil GET /api/me
                await me();

                // kalau berhasil berarti login
                setAuthenticated(true);

            } catch {

                // kalau gagal berarti belum login
                setAuthenticated(false);

            } finally {

                setLoading(false);

            }

        };

        checkLogin();

    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!authenticated) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}