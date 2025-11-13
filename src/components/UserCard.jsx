import { Link } from "react-router-dom";

function UserCard({ user, onDelete }) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      
      <div className="actions">
        <Link to={`/user/${user.id}`}>Details</Link>
        <Link to={`/edit/${user.id}`}>Edit</Link>
        <button onClick={() => onDelete(user.id)}>Delete</button>
      </div>
    </div>
  );
}

export default UserCard;
