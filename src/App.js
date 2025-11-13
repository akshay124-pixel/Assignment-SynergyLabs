import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import UserDetail from "./pages/UserDetail";
import CreateUser from "./pages/CreateUser";
import EditUser from "./pages/EditUser";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <header className="app-header" style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
        <nav>
          <Link to="/">User Manager</Link>
          <Link to="/create">Create User</Link>
        </nav>
      </header>
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user/:id" element={<UserDetail />} />
          <Route path="/create" element={<CreateUser />} />
          <Route path="/edit/:id" element={<EditUser />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
