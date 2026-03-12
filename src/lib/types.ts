export type ActionState = {
  status: "idle" | "success" | "error";
  message: string | null;
  fieldErrors?: Record<string, string[] | undefined>;
};

export type SearchParams = Record<string, string | string[] | undefined>;

export const INITIAL_ACTION_state: ActionState = {
  status: "idle",
  message: null,
};
