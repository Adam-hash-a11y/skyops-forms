export enum AuthFormActionType {
  SET_FIELD = "set_field",
  SET_TOUCHED = "set_touched",
}

export type Action =
  | { type: AuthFormActionType.SET_FIELD; field: string; value: string }
  | { type: AuthFormActionType.SET_TOUCHED; field: string };
