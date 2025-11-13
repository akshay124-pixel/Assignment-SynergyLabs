import { useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";
import { createUser } from "../services/api";

function CreateUser() {
  const navigate = useNavigate();

  // Handle form submission and redirect to home
  const handleCreate = async (data) => {
    try {
      await createUser(data);
      navigate("/");
    } catch (err) {
      alert("Create failed");
    }
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h2>Create User</h2>
        <UserForm onSubmit={handleCreate} />
      </div>
    </div>
  );
}

export default CreateUser;
