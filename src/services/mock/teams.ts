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

export async function fetchTeamDetails(teamId: string) {
  await delay(800);
  
  // Find team or return a generic one if not found (since it's a mock)
  const foundTeam = mockTeams.find(t => t.id === teamId);
  const team: Team = foundTeam || {
    id: teamId,
    name: "Green Innovation Project",
    description: "The Green Innovation Project aims to overhaul our global logistics network, reducing carbon footprint by 30% over the next fiscal year. This space is for sharing research, tracking milestones, and collaborating on vendor assessments.",
    userId: "currentUser",
    createdAt: new Date().toISOString(),
    icon: "eco",
    _count: { members: 12, tasks: 28 }
  };
  
  return {
    ...team,
    shortDescription: "Cross-functional team dedicated to sustainable supply chain solutions.",
    tags: ["Sustainability", "Logistics", "High Priority"],
    recentFiles: [
      { id: "f1", name: "Q3 Emissions Report.pdf", icon: "picture_as_pdf", color: "bg-error-container text-on-error-container", metadata: "Modified 2h ago by Sarah J." },
      { id: "f2", name: "Vendor Assessment Template.docx", icon: "description", color: "bg-secondary-container text-on-secondary-container", metadata: "Modified yesterday by Alex T." }
    ],
    members: [
      { id: "m1", name: "Sarah Jenkins", role: "Project Lead", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDk3amPRxNBmCdO_nS65ockQ5suPjCd4OylzApIxJC7Xbm_QshwmF-dzv7eMuMjvYatfqw6dZCFHi76ff8R5hjx9WjDS_N3zzsUj6RCmIht8ec1MdD-9Xm4RQ0v7d4YNxb_bhOhUq9ziC4gomsmDrDsTEGWyIg386-oEgQiMrD2ObyQTDfQ3jX1cowhqg9dnmZU7x6KtRRMSmaTDGYFGPbwsBbmqez5qC8koO4R76qc2dH7fc04ikSdKnt1P269Pyrl0WUert77L54C", initials: null, initialsBg: null },
      { id: "m2", name: "Alex Torres", role: "Logistics Analyst", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3NQF0Ve6Lm6wOZxVrzek3TMyqjhhgsinfakIy1sCk3WxNSURZLjjcqv1RicsyDvTVp6VT1UmklD0QaE5BPCnu_evAmYnLWoRG3N3Lww6LD4RHIUE03tDHqtxm_vCP2JmJnaSRO-b0Op6PbOEMjxa6AoDt72hvo4GcPblpf2DqCDZ2NtKPlOBCQ0NnegtBcYUWGICTO1RuJmeBVAVtr4mZIUwS3tFslfg7tkWDFF0xpwRC2GdJatd8aIUfGcfCGNrvyHkiSXPOkHjD", initials: null, initialsBg: null },
      { id: "m3", name: "Marcus Johnson", role: "Sustainability Expert", avatarUrl: null, initials: "MJ", initialsBg: "bg-tertiary-container text-on-tertiary-container" }
    ]
  };
}

export async function updateTeam(teamId: string, data: Partial<Team>): Promise<Team> {
  await delay(1000);
  const index = mockTeams.findIndex(t => t.id === teamId);
  if (index !== -1) {
    mockTeams[index] = { ...mockTeams[index], ...data };
    return mockTeams[index];
  }
  
  // If not found in mock array (like generic details), mock success
  return {
    id: teamId,
    name: data.name || "Updated Team",
    description: data.description || "",
    shortDescription: data.shortDescription || "",
    userId: "currentUser",
    createdAt: new Date().toISOString(),
  };
}

export async function deleteTeam(teamId: string): Promise<void> {
  await delay(1000);
  const index = mockTeams.findIndex(t => t.id === teamId);
  if (index !== -1) {
    mockTeams.splice(index, 1);
  }
}

