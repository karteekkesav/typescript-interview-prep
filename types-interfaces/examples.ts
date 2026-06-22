interface User {
  id: number;
  name: string;
}

type Admin = User & {
  role: "admin";
};

type ApiResult<T> =
  | { status: "success"; data: T }
  | { status: "error"; error: string };

function isAdmin(user: User | Admin): user is Admin {
  return "role" in user;
}

function printResult(result: ApiResult<User>): void {
  if (result.status === "success") {
    console.log("User:", result.data.name);
    return;
  }

  console.log("Error:", result.error);
}

const user: User = { id: 1, name: "Asha" };
const admin: Admin = { id: 2, name: "Ravi", role: "admin" };

console.log("Is user admin?", isAdmin(user));
console.log("Is admin admin?", isAdmin(admin));
printResult({ status: "success", data: user });
printResult({ status: "error", error: "User not found" });

export {};
