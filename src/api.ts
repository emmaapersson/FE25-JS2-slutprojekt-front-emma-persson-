import type { NewAssignment, Assignment, Member } from "./types";

const apiURL = "http://localhost:3000";

// Hämta assignments från API:n
export const getAssignments = async (): Promise<Assignment[]> => {
  const response = await fetch(`${apiURL}/assignments`);
  return response.json();
};
// Hämta members från API:n
export const getMembers = async (): Promise<Member[]> => {
  const response = await fetch(`${apiURL}/members`);
  return response.json();
};
// Lägg till ny member
export const createMember = async (member: {
  name: string;
  category: string;
}): Promise<Member> => {
  const response = await fetch(`${apiURL}/members`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(member),
  });
  return await response.json();
};
// Lägg till ny assignment

export const createAssignment = async (assignment: NewAssignment): Promise<Assignment> => {
  const response = await fetch(`${apiURL}/assignments`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(assignment),
  });
  return await response.json();
};
// Tilldela member till assignment
export const assignMember = async (assignmentId: string, memberId: string): Promise<Assignment> => {
  const response = await fetch(`${apiURL}/assignments/${assignmentId}/assign`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ memberId }),
  });
  return await response.json();
};
// Ändra assignmentstatus till "done"
export const statusDone = async (assignmentId: string): Promise<Assignment> => {
  const response = await fetch(`${apiURL}/assignments/${assignmentId}/done`, {
    method: "PATCH",
  });
  return await response.json();
};

export const deleteAssignment = async (assignmentId: string): Promise<{message: string}> => {
  const response = await fetch(`${apiURL}/assignments/${assignmentId}`, {
    method: "DELETE",
  });
  return await response.json();
};
