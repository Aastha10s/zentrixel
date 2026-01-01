import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import SignInPage from "./SignInPage";
import SignUpPage from "./SignUpPage";
import EmployeeForm from "./Employee";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignInPage />} />
        <Route path="/login" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/employee" element={<EmployeeForm />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
