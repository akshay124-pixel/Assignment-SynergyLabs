import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { fetchUsers, deleteUser } from "../services/api";
import UserList from "../components/UserList";
import Spinner from "../components/Spinner";

function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();

  // Load users from API on component mount
  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetchUsers();
      setUsers(res.data);
    } catch (err) {
      setError("Users fetch failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Reload users whenever we navigate to home page
  useEffect(() => {
    loadUsers();
  }, [location.pathname]);

  // Handle user deletion with optimistic UI update
  const handleDelete = async (id) => {
    const original = [...users];
    setUsers(users.filter((u) => u.id !== id));
    
    try {
      await deleteUser(id);
    } catch (err) {
      // Revert on failure
      setUsers(original);
      setError("Delete failed. Try again.");
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      {error && <div className="error">{error}</div>}
      <UserList users={users} onDelete={handleDelete} />
    </div>
  );
}

export default Home;
