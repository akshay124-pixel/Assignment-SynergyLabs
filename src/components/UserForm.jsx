import { useState, useEffect } from "react";

function UserForm({ initialData = {}, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    ...initialData,
  });

  // Update form when initialData changes (for edit mode)
  useEffect(() => {
    setForm((prev) => ({ ...prev, ...initialData }));
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!form.name || !form.email) {
      alert("Name and email required");
      return;
    }
    
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <label>Name</label>
      <input 
        name="name" 
        value={form.name} 
        onChange={handleChange}
        placeholder="Enter name"
        required
      />
      
      <label>Email</label>
      <input 
        name="email" 
        type="email"
        value={form.email} 
        onChange={handleChange}
        placeholder="Enter email"
        required
      />
      
      <label>Phone</label>
      <input 
        name="phone" 
        type="tel"
        value={form.phone} 
        onChange={handleChange}
        placeholder="Enter phone number"
      />
      
      <button type="submit">Submit</button>
    </form>
  );
}

export default UserForm;
