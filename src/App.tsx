import {BrowserRouter as Router, Routes, Route, BrowserRouter} from 'react-router-dom'
import Login from "./pages/login";
import Home from "./pages/home";
import Roles from "./pages/roles";
import Users from "./pages/users";

import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/roles" element={<Roles />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
