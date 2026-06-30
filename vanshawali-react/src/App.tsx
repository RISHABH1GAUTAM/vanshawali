import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import Onboarding from "./Pages/Onboarding";
import FamilyTree from "./Pages/FamilyTree";
import AppLayout from "./Pages/AppLayout";

import ProtectedRoute from "./routes/ProtectedRoute";

import CreateFamilyTree from "./Pages/CreateFamilyTree";

import AddAncestor from "./Pages/AddAncestor";

import CreateRelationship from "./Pages/CreateRelationship";

import TreeWorkspace from "./Pages/TreeWorkspace";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/onboarding"
            element={
              <ProtectedRoute>
                <Onboarding />
              </ProtectedRoute>
            }
          />

          <Route
            path="/family-tree"
            element={
              <ProtectedRoute>
                <FamilyTree />
              </ProtectedRoute>
            }
          />

          <Route
            path="/create-family-tree"
            element={
              <ProtectedRoute>
                <CreateFamilyTree />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-ancestor"
            element={
              <ProtectedRoute>
                <AddAncestor />
              </ProtectedRoute>
            }
          />

          <Route
            path="/create-relationship"
            element={
              <ProtectedRoute>
                <CreateRelationship />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tree-workspace"
            element={
              <ProtectedRoute>
                <TreeWorkspace />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
