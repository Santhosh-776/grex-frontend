import { TeamMember, Role, User } from "@/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const mockUsers: User[] = [
  {
    id: "u1",
    name: "Sarah Jenkins",
    email: "sarah@grex.com",
    profileImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHwOJ_NI8kW_pkS9lPfNRXVmdBrLcYVPrO-zLSLYn4o2ENIE8VO3KnX7MfRHVjTFaBiKVFFZV1GZNZygpwkSYPfhWt9POLpkSXju36Db1abZNXD4f5AbuWedvIY1BT3ZPsSEWbI6R-JmAFR6gBMY8XO74AO4BkAuJL-sjJiItEBBIHVvQVIGtePwMeMAcPsE-4dmwSJMmOlnU2I_ez4oZ1krVOpjVa2VSciu3pBTs9eZqGtCwfejuQCAXujZr_zrOUXI-Ft62ygzx6",
    jobTitle: "Lead Product Designer",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "u2",
    name: "Michael Chen",
    email: "m.chen@grex.com",
    profileImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDl_pbN8qSDP0TJIDFGlYowv-CgO49zg1eC7ILfHlOMyVEMHcpFv6gUQjvATcz2_68zXoeEEk3ZDCtil7vtxQ2vusZRcEwxR8iWrOo3bFo4txOMc7pMdQXBQ59XkasHVsrvZ7lrRemEpaw3EZZKWc8XsEjh1LxPx3liDARaTjxqT5puv8iAxBvVUEDbMIjX38RNqwVtTLDX-8_A6gZaVDUWNqzi59dBryzGUFngD6B0sRkh-lOVWz7jLGi6j6LUhmU3d48rZnLDbRhR",
    jobTitle: "Senior Frontend Engineer",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "u3",
    name: "Alex Thompson",
    email: "alex.t@grex.com",
    profileImage: null,
    jobTitle: "DevOps Engineer",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "u4",
    name: "Emma Wilson",
    email: "emma.w@grex.com",
    profileImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQoaMy7KK8Yg1i89B9j-7KC_0k2ewJAdE8y4yXaaNOocqZEb9QAMCVAAVE3_6AIJSZ6wWGHI4Flp7F-3akkSh5_XNJ2lQoyD8B66zyXivgEtbt4HnyBZVn4v0LO_izPnSStSvnUzRsvYMzZsOSiQNj-dhwGBx3KWbtboPzH2PmBCRn5W0yPLSESAOERpdOBDV-lGrh4bEt_HTjhKze4ttOCd2xRUbeATIkmb4xajhNXPN8PQnsv39iBVSzonCM8eOmTmfYeKV3NPaX",
    jobTitle: "Product Manager",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

let mockTeamMembers: TeamMember[] = [
  { id: "tm1", teamId: "t1", userId: "u1", role: Role.ADMIN, joinedAt: new Date().toISOString(), user: mockUsers[0] },
  { id: "tm2", teamId: "t1", userId: "u2", role: Role.MEMBER, joinedAt: new Date().toISOString(), user: mockUsers[1] },
  { id: "tm3", teamId: "t1", userId: "u3", role: Role.MEMBER, joinedAt: new Date().toISOString(), user: mockUsers[2] },
  { id: "tm4", teamId: "t1", userId: "u4", role: Role.VIEWER, joinedAt: new Date().toISOString(), user: mockUsers[3] },
];

export async function fetchPeople(teamId: string): Promise<TeamMember[]> {
  await delay(600);
  return mockTeamMembers.filter(tm => tm.teamId === teamId || teamId === "t1");
}

export async function inviteMember(teamId: string): Promise<TeamMember> {
  await delay(800);
  const newUser: User = {
    id: `u_${Math.random()}`,
    name: "New Teammate",
    email: `new_${Math.random().toString(36).substring(7)}@grex.com`,
    profileImage: `https://i.pravatar.cc/150?u=${Math.random()}`,
    jobTitle: "Software Engineer",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const newMember: TeamMember = {
    id: `tm_${Math.random()}`,
    teamId,
    userId: newUser.id,
    role: Role.MEMBER,
    joinedAt: new Date().toISOString(),
    user: newUser
  };

  mockTeamMembers = [...mockTeamMembers, newMember];
  return newMember;
}

export async function removeMember(memberId: string): Promise<void> {
  await delay(500);
  mockTeamMembers = mockTeamMembers.filter(tm => tm.id !== memberId);
}

export async function updateRole({ memberId, role }: { memberId: string, role: Role }): Promise<void> {
  await delay(500);
  mockTeamMembers = mockTeamMembers.map(tm => 
    tm.id === memberId ? { ...tm, role } : tm
  );
}
