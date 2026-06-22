type InterviewCandidate = {
  name: string;
  yearsOfExperience: number;
  knowsTypeScript: boolean;
};

const candidate: InterviewCandidate = {
  name: "Asha",
  yearsOfExperience: 3,
  knowsTypeScript: true
};

function summarizeCandidate(profile: InterviewCandidate): string {
  return `${profile.name} has ${profile.yearsOfExperience} years of experience.`;
}

console.log(summarizeCandidate(candidate));

export {};
