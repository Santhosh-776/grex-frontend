import { Team, Role } from "@/types";

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const mockTeams: Team[] = [
  {
    id: "t1",
    name: "Core Architecture",
    description: "Defining the next generation system patterns and infrastructure guidelines for the enterprise.",
    userId: "u1", // Owner
    createdAt: new Date().toISOString(),
    _count: {
      members: 7,
      tasks: 12,
    },
  },
  {
    id: "t2",
    name: "Design Systems",
    description: "Maintaining the visual language, component libraries, and accessibility standards.",
    userId: "u2",
    createdAt: new Date().toISOString(),
    _count: {
      members: 2,
      tasks: 5,
    },
  },
];

export async function fetchTeams(): Promise<Team[]> {
  await delay(800); // Fake latency
  return mockTeams;
}

export async function createTeam(data: Partial<Team>): Promise<Team> {
  await delay(1000);
  const newTeam: Team = {
    id: Math.random().toString(36).substring(7),
    name: data.name!,
    description: data.description || null,
    userId: "currentUser", 
    createdAt: new Date().toISOString(),
    _count: {
      members: 1,
      tasks: 0,
    },
  };
  mockTeams.unshift(newTeam); // Add to mock DB
  return newTeam;
}
