import type { Member } from "./types";

export const renderTeams = (members: Member[]) => {
  const teamsContainer = document.querySelector(
    "#teams-container",
  ) as HTMLDivElement;
  if (!teamsContainer) return;
  //Töm containern
  teamsContainer.innerHTML = "";
  //Guppera medlemmar efter kategori
  const teams: Record<string, Member[]> = {};
  members.forEach((member) => {
    if (!teams[member.category]) {
      teams[member.category] = [];
    }
    teams[member.category].push(member);
  });
  // Skapa tabeller för varje team
  Object.keys(teams).forEach((teamName) => {
    const teamDiv = document.createElement("div");
    teamDiv.style.marginBottom = "20px";

    const teamTitle = document.createElement("h3");
    teamTitle.textContent = teamName;
    teamDiv.appendChild(teamTitle);

    const table = document.createElement("table");
    table.style.width = "100%";
    table.style.borderCollapse = "collapse";

    // Tabellheader
    const thead = document.createElement("thead");
    thead.innerHTML = `<tr>
      <th style="border:1px solid #ccc; padding:5px;">Name</th>
      <th style="border:1px solid #ccc; padding:5px;">ID</th>
    </tr>`;
    table.appendChild(thead);

    // Tabellbody
    const tbody = document.createElement("tbody");
    teams[teamName].forEach((member) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td style="border:1px solid #ccc; padding:5px;">${member.name}</td>
        <td style="border:1px solid #ccc; padding:5px;">${member.id}</td>
      `;
      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    teamDiv.appendChild(table);
    teamsContainer.appendChild(teamDiv);
  });
};
