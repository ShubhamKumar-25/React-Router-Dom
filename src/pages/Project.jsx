import { useParams, useNavigate } from "react-router-dom";

function Project() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Project #{id} Details</h2>
      <p>This is project number {id}. Description will go here.</p>
      <button onClick={() => navigate("/")}>Go Back to Home</button>
    </div>
  );
}

export default Project;
