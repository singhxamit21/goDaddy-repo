import { useNavigate } from "react-router-dom";
import { NO_DESP_AVAILABLE } from "./common/constants";

export default function RepoItem({ ...props }) {
  const { repo } = props;
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/repo/${repo.name}`);
  };

  return (
    <div className="repo-item-card" onClick={handleClick}>
      <h3 className="repo-name">{repo.name}</h3>
      <p className="repo-description">{repo.description || NO_DESP_AVAILABLE}</p>
    </div>
  );
}