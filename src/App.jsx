import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import AdminConsole from './pages/AdminConsole';
import Assessments from './pages/Assessments';
import CandidatePortal from './pages/CandidatePortal';
import EmployerHub from './pages/EmployerHub';
import Home from './pages/Home';
import SignIn from './pages/SignIn';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell min-h-screen text-stone-950">
        <Navbar />
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<CandidatePortal />} path="/candidate" />
          <Route element={<EmployerHub />} path="/employer" />
          <Route element={<AdminConsole />} path="/admin" />
          <Route element={<Assessments />} path="/assessments" />
          <Route element={<SignIn />} path="/signin" />
          <Route element={<Navigate replace to="/" />} path="*" />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
