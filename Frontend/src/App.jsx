import { useState, useEffect } from 'react'
import axios from 'axios'
import { ToastMessageBox } from "./components/ToastMessageBox.jsx";
import { Route, Routes } from "react-router-dom";
import Profile from "./pages/Profile.jsx";
import Navbar from "./components/Navbar.jsx";
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import FindJob from './pages/FindJob.jsx';
import { UserProvider } from './context/UserContext.jsx';

function App() {
  return (
    <UserProvider>
      <ToastMessageBox />
      <Navbar />

      <Routes>
        <Route path="/" element={<FindJob />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/sign-in" element={<Login />} />
        <Route path="/profile/register" element={<Register />} />
      </Routes>
    </UserProvider>
  )
}

export default App;