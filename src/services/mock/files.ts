import { WorkspaceFile, User } from "@/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock Users for Owners
const mockUsers: Record<string, User> = {
  u1: { id: "u1", name: "Sarah Y.", email: "sarah@example.com", profileImage: null, createdAt: "", updatedAt: "" },
  u2: { id: "u2", name: "Mike K.", email: "mike@example.com", profileImage: null, createdAt: "", updatedAt: "" },
  u3: { id: "u3", name: "Elena R.", email: "elena@example.com", profileImage: null, createdAt: "", updatedAt: "" },
  u4: { id: "u4", name: "Tom R.", email: "tom@example.com", profileImage: null, createdAt: "", updatedAt: "" },
};

// Initial Mock Files
let mockFiles: WorkspaceFile[] = [
  {
    id: "f1",
    teamId: "t1",
    name: "Q3 Campaign Assets",
    type: "folder",
    ownerId: "u1",
    lastModified: "Oct 24, 2023",
    owner: mockUsers["u1"]
  },
  {
    id: "f2",
    teamId: "t1",
    name: "Homepage_Hero_v2.jpg",
    type: "image",
    size: 4404019, // 4.2 MB
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeH4xPJooMAiFnDVq_Y-ExeCRRzQSsFwgKB_6q-dcExonc3uDvrrqZy4IdcHVnXZKC0B-V-3d0p-dxiUwmjjsul7-WGQ6smYhVmlu83VWyiQhC2hezW55-_T1Hw7J8amVf8yg62XlwfXwaUJ0EZR_ZvGCT2jP-qKz12GhYK7NvQoXTUNONN5eqOuJ6jd6iBiR8KJFw-Eht8bdqr1nQrKh0BK_7e3AjXttaUZymBjVOBJkHjyF0qHc2waq7uUQ5f8Ngj0Ab7h-1KRgR",
    ownerId: "u2",
    lastModified: "Nov 2, 2023",
    owner: mockUsers["u2"]
  },
  {
    id: "f3",
    teamId: "t1",
    name: "Brand_Guidelines_2024.pdf",
    type: "document",
    size: 13421772, // 12.8 MB
    url: "#",
    ownerId: "u3",
    lastModified: "Yesterday, 4:30 PM",
    owner: mockUsers["u3"]
  },
  {
    id: "f4",
    teamId: "t1",
    name: "Q4_Budget_Forecast.xlsx",
    type: "spreadsheet",
    size: 876544, // 856 KB
    url: "#",
    ownerId: "u4",
    lastModified: "Today, 9:15 AM",
    owner: mockUsers["u4"]
  }
];

export async function fetchFiles(teamId: string): Promise<WorkspaceFile[]> {
  await delay(600);
  // For mock purposes, return all files if teamId doesn't exactly match (since we hardcoded t1)
  return mockFiles; 
}

export async function uploadFile(data: { teamId: string, file: File }): Promise<WorkspaceFile> {
  await delay(1000); // Simulate upload latency
  
  // Determine type based on mime type
  let type: WorkspaceFile["type"] = "other";
  if (data.file.type.startsWith("image/")) type = "image";
  else if (data.file.type.includes("pdf") || data.file.type.includes("word")) type = "document";
  else if (data.file.type.includes("sheet") || data.file.type.includes("excel")) type = "spreadsheet";

  // Create local object URL for preview
  const url = URL.createObjectURL(data.file);

  const newFile: WorkspaceFile = {
    id: Math.random().toString(36).substring(7),
    teamId: data.teamId,
    name: data.file.name,
    type,
    size: data.file.size,
    url,
    ownerId: "currentUser",
    lastModified: "Just now",
    owner: {
      id: "currentUser",
      name: "You",
      email: "you@example.com",
      profileImage: "https://i.pravatar.cc/150?img=68",
      createdAt: "",
      updatedAt: ""
    }
  };

  mockFiles = [newFile, ...mockFiles];
  return newFile;
}

export async function deleteFile(fileId: string): Promise<void> {
  await delay(500);
  mockFiles = mockFiles.filter(f => f.id !== fileId);
}

export async function shareFile(fileId: string): Promise<void> {
  await delay(500);
  // Simulates a successful share action
  console.log(`Shared file ${fileId}`);
}
