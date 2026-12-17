import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { LuPlane } from "react-icons/lu";
import { useTranslation } from "react-i18next";
import { Button } from "../shared/button/Button";
import { ButtonVariant } from "../shared/button/Button.types";
import { theme } from "../../theme/theme";
import { LanguageSwitcher } from "../languageSwitcher/LanguageSwitcher";

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  gap: ${theme.spacing[24]};
  padding: ${theme.spacing[24]};
  text-align: center;
  background-color: ${theme.colors.header.background};
  color: ${theme.colors.background.paper};
`;

const LogoMark = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: ${theme.borderRadius.xl};
  background-color: ${theme.colors.primary.main};
`;

const Brand = styled.div`
  font-size: ${theme.fontSizes.xxl};
  font-weight: ${theme.fontWeights.semibold};
`;

const Title = styled.h1`
  max-width: 560px;
  font-size: ${theme.fontSizes.display};
  font-weight: ${theme.fontWeights.semibold};
`;

const Text = styled.p`
  max-width: 480px;
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.header.link};
`;

const Actions = styled.div`
  display: flex;
  gap: ${theme.spacing[12]};
`;

export const WelcomePage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Page>
      <LanguageSwitcher />
      <LogoMark>
        <LuPlane size={28} />
      </LogoMark>
      <Brand>SkyOps</Brand>
      <Title data-testid="welcome-title">{t("auth.welcomeTitle")}</Title>
      <Text data-testid="welcome-text">{t("auth.welcomeText")}</Text>
      <Actions>
        <Button
          label={t("auth.loginButton")}
          variant={ButtonVariant.PRIMARY}
          handleButton={() => navigate("/login")}
        />
        <Button
          label={t("auth.registerButton")}
          handleButton={() => navigate("/register")}
        />
      </Actions>
    </Page>
  );
};
