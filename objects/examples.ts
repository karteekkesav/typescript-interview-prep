type User = {
  readonly id: number;
  name: string;
  email?: string;
};

const user: User = {
  id: 1,
  name: "Asha"
};

const scoresByUser: Record<string, number> = {
  asha: 95,
  ravi: 88
};

function printUser(profile: User): void {
  const email = profile.email ?? "No email provided";
  console.log(`${profile.id}: ${profile.name} (${email})`);
}

function hasScore(name: string): boolean {
  return scoresByUser[name] !== undefined;
}

printUser(user);
console.log("Scores:", scoresByUser);
console.log("Does Asha have a score?", hasScore("asha"));

export {};
