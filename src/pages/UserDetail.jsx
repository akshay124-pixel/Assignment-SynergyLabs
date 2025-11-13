import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchUser } from "../services/api";
import Spinner from "../components/Spinner";

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch user details on mount
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchUser(id);
        setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch user:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Spinner />;
  if (!user) return <div className="error">User not found</div>;

  return (
    <div className="user-detail">
      <h2>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p>
        <strong>Address:</strong> {user.address?.street}, {user.address?.city}
      </p>
      <p><strong>Company:</strong> {user.company?.name}</p>
    </div>
  );
}

export default UserDetail;
