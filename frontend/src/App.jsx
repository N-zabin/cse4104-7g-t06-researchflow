import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./PAGE/Home";
import Login from "./PAGE/Login";
import Register from "./PAGE/Register";
import Dashboard from "./PAGE/Dashboard";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;