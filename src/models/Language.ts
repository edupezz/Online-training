export namespace Language {
  type Status = {
    value: Number;
    key: "active" | "disabled";
    description: string;
  };
  export type LanguageType = {
    code: string;
    name: string;
    status: Status;
    created_at: string;
    updated_at: string;
  };
}
