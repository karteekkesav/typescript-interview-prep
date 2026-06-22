interface User {
  id: number;
  name: string;
}

type UserId = string | number;
type AdminUser = User & {
  role: "admin";
};
type Formatter = (value: string) => string;
type Coordinates = [number, number];

function formatUserId(id: UserId): string {
  return `user-${id}`;
}

const uppercase: Formatter = (value) => value.toUpperCase();
const admin: AdminUser = {
  id: 1,
  name: "Asha",
  role: "admin"
};
const location: Coordinates = [12.97, 77.59];

console.log(formatUserId(admin.id));
console.log(uppercase(admin.name));
console.log("Location:", location);

export {};
