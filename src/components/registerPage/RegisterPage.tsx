import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import { AuthForm } from "../authForm/AuthForm";
import { registerUser } from "../../service/authService";

export const RegisterPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleRegister = async (email: string, password: string) => {
    try {
      await registerUser(email, password);
      toast.success(t("toast.registered"));
      void navigate("/login");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <AuthForm
      title={t("auth.registerTitle")}
      subtitle={t("auth.registerSubtitle")}
      submitLabel={t("auth.registerButton")}
      handleSubmit={handleRegister}
      footer={
        <>
          {t("auth.haveAccount")}{" "}
          <Link data-testid="register-login-link" to="/login">
            {t("auth.loginButton")}
          </Link>
        </>
      }
    />
  );
};
