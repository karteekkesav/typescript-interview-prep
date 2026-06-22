type User = {
  id: number;
  name: string;
  email: string;
  isAdmin: boolean;
};

type UserUpdate = Partial<User>;
type PublicUser = Pick<User, "id" | "name">;
type UserWithoutEmail = Omit<User, "email">;
type ReadonlyUser = Readonly<User>;
type UserRoles = Record<string, "admin" | "user">;

function createUser(): User {
  return {
    id: 1,
    name: "Asha",
    email: "asha@example.com",
    isAdmin: false
  };
}

type CreatedUser = ReturnType<typeof createUser>;

const update: UserUpdate = { name: "Asha Sharma" };
const publicUser: PublicUser = { id: 1, name: "Asha" };
const userWithoutEmail: UserWithoutEmail = { id: 1, name: "Asha", isAdmin: false };
const readonlyUser: ReadonlyUser = createUser();
const roles: UserRoles = { asha: "admin", ravi: "user" };
const created: CreatedUser = createUser();

console.log("Update:", update);
console.log("Public user:", publicUser);
console.log("User without email:", userWithoutEmail);
console.log("Readonly user:", readonlyUser);
console.log("Roles:", roles);
console.log("Created:", created);

export {};
