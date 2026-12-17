import { useState } from "react";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { GB, FR, DE } from "country-flag-icons/react/3x2";
import { theme } from "../../theme/theme";

const languages = [
  { code: "en", Flag: GB },
  { code: "fr", Flag: FR },
  { code: "de", Flag: DE },
];

const Wrapper = styled.div`
  position: absolute;
  top: ${theme.spacing[20]};
  right: ${theme.spacing[24]};
`;

const MainButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[8]};
  height: 32px;
  padding: 0 ${theme.spacing[10]};
  border: 1px solid ${theme.colors.header.link};
  border-radius: ${theme.borderRadius.sm};
  background-color: transparent;
  color: ${theme.colors.background.paper};
  font-family: inherit;
  font-size: ${theme.fontSizes.xs};
  font-weight: ${theme.fontWeights.semibold};
  cursor: pointer;

  svg {
    width: 20px;
    height: 13px;
  }

  &:hover {
    border-color: ${theme.colors.header.linkActive};
  }
`;

const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: ${theme.spacing[6]};
  width: 110px;
  padding: ${theme.spacing[4]};
  background-color: ${theme.colors.background.paper};
  border: 1px solid ${theme.colors.border.main};
  border-radius: ${theme.borderRadius.sm};
  z-index: ${theme.zIndex.modal};
`;

const Option = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[8]};
  width: 100%;
  height: 30px;
  padding: 0 ${theme.spacing[8]};
  border: none;
  border-radius: ${theme.borderRadius.xs};
  background-color: transparent;
  color: ${theme.colors.text.secondary};
  font-family: inherit;
  font-size: ${theme.fontSizes.xs};
  font-weight: ${theme.fontWeights.semibold};
  cursor: pointer;

  svg {
    width: 20px;
    height: 13px;
  }

  &:hover {
    background-color: ${theme.colors.background.subtle};
  }

  &.active {
    background-color: ${theme.colors.status.info.background};
    color: ${theme.colors.primary.main};
  }
`;

export const LanguageSwitcher = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage =
    languages.find((language) => language.code === i18n.language) ??
    languages[0];

  const handleLanguageChange = (code: string) => {
    void i18n.changeLanguage(code);
    setIsOpen(false);
  };

  return (
    <Wrapper>
      <MainButton
        data-testid="language-switcher-button"
        type="button"
        aria-label={t("header.language")}
        onClick={() => setIsOpen(!isOpen)}
      >
        <currentLanguage.Flag />
        {currentLanguage.code.toUpperCase()}
      </MainButton>
      {isOpen && (
        <Dropdown data-testid="language-switcher-dropdown">
          {languages.map(({ code, Flag }) => (
            <Option
              data-testid="language-switcher-option"
              key={code}
              type="button"
              className={code === currentLanguage.code ? "active" : ""}
              onClick={() => handleLanguageChange(code)}
            >
              <Flag />
              {code.toUpperCase()}
            </Option>
          ))}
        </Dropdown>
      )}
    </Wrapper>
  );
};
