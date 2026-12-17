import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import { AuthForm } from "../authForm/AuthForm";
import { loginUser } from "../../service/authService";
import { saveToken } from "../../service/tokenStorage";

export const LoginPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogin = async (email: string, password: string) => {
    try {
      const token = await loginUser(email, password);
      saveToken(token);
      void navigate("/flights");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <AuthForm
      title={t("auth.loginTitle")}
      subtitle={t("auth.loginSubtitle")}
      submitLabel={t("auth.loginButton")}
      handleSubmit={handleLogin}
      footer={
        <>
          {t("auth.noAccount")}{" "}
          <Link data-testid="login-register-link" to="/register">
            {t("auth.registerButton")}
          </Link>
        </>
      }
    />
  );
};
