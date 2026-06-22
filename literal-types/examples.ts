type Theme = "light" | "dark";
type ApiState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

const roles = ["admin", "editor", "viewer"] as const;
type Role = (typeof roles)[number];

function applyTheme(theme: Theme): string {
  return `Applying ${theme} theme`;
}

function renderState(state: ApiState): string {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "success":
      return `Loaded ${state.data.length} items`;
    case "error":
      return state.message;
  }
}

function canEdit(role: Role): boolean {
  return role === "admin" || role === "editor";
}

console.log(applyTheme("dark"));
console.log(renderState({ status: "success", data: ["TypeScript"] }));
console.log("Can editor edit?", canEdit("editor"));

export {};
