type Id = string | number;

type User = {
  id: Id;
  name: string;
};

type Auditable = {
  createdAt: Date;
  updatedAt: Date;
};

type AuditedUser = User & Auditable;

type Result =
  | { status: "success"; data: AuditedUser }
  | { status: "error"; message: string };

function formatId(id: Id): string {
  if (typeof id === "number") {
    return id.toString().padStart(4, "0");
  }

  return id.toUpperCase();
}

function printResult(result: Result): void {
  if (result.status === "success") {
    console.log("User:", result.data.name);
    return;
  }

  console.log("Error:", result.message);
}

const auditedUser: AuditedUser = {
  id: 7,
  name: "Asha",
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-06-13")
};

console.log("Formatted id:", formatId(auditedUser.id));
printResult({ status: "success", data: auditedUser });

export {};
