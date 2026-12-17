import isEmail from "validator/es/lib/isEmail";
import i18n from "../i18n/i18n";

export const isValidUserEmail = (value: string): string =>
  isEmail(value) ? "" : i18n.t("validation.user.email");

export const isValidUserPassword = (value: string): string =>
  value.length >= 8 ? "" : i18n.t("validation.user.password");
