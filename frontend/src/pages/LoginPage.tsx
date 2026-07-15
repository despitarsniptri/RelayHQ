import { useNavigate } from "react-router-dom";
import LoginView from "../views/LoginView";

export default function LoginPage() {

  const navigate = useNavigate();

  const handleLogin = async () => {

    // nanti call API login disini

    navigate("/");
  };

  return (
    <LoginView
      onLogin={handleLogin}
    />
  );
}