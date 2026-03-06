import {
  getAssignments,
  getMembers,
  assignMember,
  statusDone,
  deleteAssignment,
  createMember,
  createAssignment,
} from "./api";
import { renderTeams } from "./teams";
import type { Member, Assignment, NewAssignment } from "./types";

// Hämtar kolumnerna från HTML-DOM:en
const newColumn = document.querySelector("#new-column");
const doingColumn = document.querySelector("#doing-column");
const doneColumn = document.querySelector("#done-column");

if (!newColumn || !doingColumn || !doneColumn) {
  throw new Error("Columns not found in HTML");
}

// Formulären
//Member formuläret
const memberForm = document.querySelector("#member-form") as HTMLFormElement;

memberForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nameInput = (document.querySelector("#member-name") as HTMLInputElement)
    .value;
  const categoryInput = (
    document.querySelector("#member-category") as HTMLSelectElement
  ).value;

  await createMember({ name: nameInput, category: categoryInput });
  memberForm.reset();
  renderAssignments();
});

//Assignment formuläret
const assignmentForm = document.querySelector(
  "#assignment-form",
) as HTMLFormElement;

assignmentForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const titleInput = (
    document.querySelector("#assignment-title") as HTMLInputElement
  ).value;
  const descriptionInput = (
    document.querySelector("#assignment-description") as HTMLInputElement
  ).value;
  const categoryInput = (
    document.querySelector("#assignment-category") as HTMLSelectElement
  ).value;
  
  const newAssignment: NewAssignment = {
    title: titleInput,
    description: descriptionInput,
    category: categoryInput as "Frontend-dev" | "Backend-dev" | "Design" | "Marketing",
  };

  await createAssignment(newAssignment);
  assignmentForm.reset();
  renderAssignments();
});

// Render-funktion
const renderAssignments = async () => {
  const assignments: Assignment[] = await getAssignments();
  const members: Member[] = await getMembers();

  // Kolumnerna rensas
  newColumn.innerHTML = "<h2>New</h2>";
  doingColumn.innerHTML = "<h2>Doing</h2>";
  doneColumn.innerHTML = "<h2>Done</h2>";

  assignments.forEach((a) => {
    const card = document.createElement("div");
    card.className = "card";

    // Visa vem som är tilldelad, eller "Unassigned" om ingen är det
    const assignedMember = a.assignedTo
      ? members.find((m) => m.id === a.assignedTo)?.name
      : "Unassigned";

    // Skapa kortets HTML
    card.innerHTML = `
      <h3>${a.title}</h3>
      <p>${a.id}</p>
      <p>${a.description}</p>
      <p>Category: ${a.category}</p>
      <p>Assigned to: ${assignedMember}</p>
      <p>Status: ${a.status}</p>
      <p>Created at: ${a.timestamp}</p>
    `;

    // Lägg till knappar baserat på status
    if (a.status === "new") {
      const elegitleMembers = members.filter(
        (m) => m.category === a.category,
      );
      const select = document.createElement("select");
      select.id = `select-${a.id}`;
      elegitleMembers.forEach((m) => {
        const option = document.createElement("option");
        option.value = m.id;
        option.textContent = m.name;
        select.appendChild(option);
      });
      const assignBtn = document.createElement("button");
      assignBtn.textContent = "Assign";
      assignBtn.addEventListener("click", async () => {
        const memberId = (
          document.getElementById(`select-${a.id}`) as HTMLSelectElement
        ).value;
        await assignMember(a.id, memberId);
        renderAssignments();
      });
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete assignment";
      deleteBtn.addEventListener("click", async () => {
        await deleteAssignment(a.id);
        renderAssignments();
      });
      card.append(select, assignBtn, deleteBtn);
      newColumn.appendChild(card);
    } else if (a.status === "doing") {
      const doneBtn = document.createElement("button");
      doneBtn.textContent = "Mark as done";
      doneBtn.addEventListener("click", async () => {
        await statusDone(a.id);
        renderAssignments();
      });
      card.appendChild(doneBtn);
      doingColumn.appendChild(card);
    } else if (a.status === "done") {
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete assignment";
      deleteBtn.addEventListener("click", async () => {
        await deleteAssignment(a.id);
        renderAssignments();
      });
      card.appendChild(deleteBtn);
      doneColumn.appendChild(card);
    }
  });
  renderTeams(members);
};
// Initialisera rendering
renderAssignments();
