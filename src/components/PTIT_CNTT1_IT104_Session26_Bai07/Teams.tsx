import { Link, Outlet } from "react-router-dom";

function Teams() {
  const teamList = [
    { id: "1", name: "Team Alpha" },
    { id: "2", name: "Team Beta" },
    { id: "3", name: "Team Gamma" },
  ];

  return (
    <div>
      <h2>Teams Page</h2>
      <ul>
        {teamList.map((team) => (
          <li key={team.id}>
            <Link to={team.id}>{team.name}</Link>
          </li>
        ))}
      </ul>
      <Outlet />
    </div>
  );
}

export default Teams;