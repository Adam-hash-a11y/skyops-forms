import {
  useCallback,
  useReducer,
  type FunctionComponent,
  type ReactNode,
} from "react";
import styled from "styled-components";
import { LuPlane } from "react-icons/lu";
import { useTranslation } from "react-i18next";
import { FormInput } from "../shared/formInput/FlightFormInput";
import { FormType } from "../shared/flightFormModal/types";
import { Button } from "../shared/button/Button";
import { ButtonVariant } from "../shared/button/Button.types";
import { authFormReducer, initialState } from "./reducer";
import { AuthFormActionType } from "./action";
import { theme } from "../../theme/theme";
import { LanguageSwitcher } from "../languageSwitcher/LanguageSwitcher";

interface Props {
  title: string;
  subtitle: string;
  submitLabel: string;
  handleSubmit: (email: string, password: string) => void;
  footer: ReactNode;
}

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  padding: ${theme.spacing[24]};
  background-color: ${theme.colors.header.background};
`;

const Card = styled.div`
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[18]};
  padding: ${theme.spacing[40]};
  border-radius: ${theme.borderRadius.xl};
  background-color: ${theme.colors.background.paper};
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[10]};
  font-size: ${theme.fontSizes.brand};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.header.background};
`;

const LogoMark = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: ${theme.borderRadius.md};
  background-color: ${theme.colors.primary.main};
  color: ${theme.colors.background.paper};
`;

const Title = styled.h2`
  font-size: ${theme.fontSizes.title};
  font-weight: ${theme.fontWeights.semibold};
`;

const Subtitle = styled.p`
  font-size: ${theme.fontSizes.md};
  color: ${theme.colors.text.secondary};
`;

const SubmitRow = styled.div`
  & > button {
    width: 100%;
  }
`;

const Footer = styled.div`
  font-size: ${theme.fontSizes.md};
  color: ${theme.colors.text.secondary};
  text-align: center;

  a {
    color: ${theme.colors.primary.main};
    font-weight: ${theme.fontWeights.semibold};
    text-decoration: none;
  }
`;

export const AuthForm: FunctionComponent<Props> = ({
  title,
  subtitle,
  submitLabel,
  handleSubmit,
  footer,
}) => {
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(authFormReducer, initialState);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch({
        type: AuthFormActionType.SET_FIELD,
        field: e.target.name,
        value: e.target.value,
      });
    },
    [],
  );

  const handleInputBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      dispatch({
        type: AuthFormActionType.SET_TOUCHED,
        field: e.target.name,
      });
    },
    [],
  );

  return (
    <Page>
      <LanguageSwitcher />
      <Card data-testid="auth-form">
        <Brand>
          <LogoMark>
            <LuPlane size={20} />
          </LogoMark>
          SkyOps
        </Brand>
        <div>
          <Title data-testid="auth-form-title">{title}</Title>
          <Subtitle data-testid="auth-form-subtitle">{subtitle}</Subtitle>
        </div>
        <FormInput
          name="email"
          type={FormType.TEXT}
          value={state.email}
          placeholder="name@example.com"
          id="AuthEmailInput"
          label={t("auth.email")}
          handleInputChange={handleInputChange}
          handleInputBlur={handleInputBlur}
          error={state.errors.email}
          touched={state.touched.email}
        />
        <FormInput
          name="password"
          type={FormType.PASSWORD}
          value={state.password}
          placeholder="********"
          id="AuthPasswordInput"
          label={t("auth.password")}
          handleInputChange={handleInputChange}
          handleInputBlur={handleInputBlur}
          hint={t("auth.passwordHint")}
          error={state.errors.password}
          touched={state.touched.password}
        />
        <SubmitRow>
          <Button
            label={submitLabel}
            variant={ButtonVariant.PRIMARY}
            disabled={state.disabled}
            handleButton={() => handleSubmit(state.email, state.password)}
          />
        </SubmitRow>
        <Footer data-testid="auth-form-footer">{footer}</Footer>
      </Card>
    </Page>
  );
};
