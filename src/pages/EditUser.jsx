import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchUser, updateUser } from "../services/api";
import UserForm from "../components/UserForm";
import Spinner from "../components/Spinner";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch user data when component mounts
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchUser(id);
        setUser(res.data);
      } catch (err) {
        alert("Failed to load user");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  // Handle update and redirect to home
  const handleUpdate = async (data) => {
    try {
      await updateUser(id, data);
      navigate("/");
    } catch (err) {
      alert("Update failed");
    }
  };

  if (loading) return <Spinner />;
  
  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h2>Edit User</h2>
        <UserForm initialData={user} onSubmit={handleUpdate} />
      </div>
    </div>
  );
}

export default EditUser;
