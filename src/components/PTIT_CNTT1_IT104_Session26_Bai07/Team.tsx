import { useParams } from "react-router-dom";

function Team() {
  const { teamId } = useParams();

  return (
    <div>
      <h3>Chi tiết Team</h3>
      <p>Team ID: {teamId}</p>
    </div>
  );
}

export default Team;