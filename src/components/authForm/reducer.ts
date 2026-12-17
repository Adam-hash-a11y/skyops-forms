import { AuthFormActionType, type Action } from "./action";
import {
  isValidUserEmail,
  isValidUserPassword,
} from "../../validators/user.validator";

export interface State {
  email: string;
  password: string;
  touched: { email: boolean; password: boolean };
  errors: { email: string; password: string };
  disabled: boolean;
}

export const initialState: State = {
  email: "",
  password: "",
  touched: { email: false, password: false },
  errors: { email: "", password: "" },
  disabled: true,
};

export const authFormReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case AuthFormActionType.SET_FIELD: {
      const newState = { ...state, [action.field]: action.value };
      const newErrors = {
        email: isValidUserEmail(newState.email),
        password: isValidUserPassword(newState.password),
      };
      return {
        ...newState,
        errors: newErrors,
        disabled: newErrors.email !== "" || newErrors.password !== "",
      };
    }
    case AuthFormActionType.SET_TOUCHED: {
      const newTouched = { ...state.touched, [action.field]: true };
      const newErrors = { ...state.errors };
      switch (action.field) {
        case "email":
          newErrors.email = isValidUserEmail(state.email);
          break;
        case "password":
          newErrors.password = isValidUserPassword(state.password);
          break;
      }
      return { ...state, touched: newTouched, errors: newErrors };
    }
    default:
      return state;
  }
};
