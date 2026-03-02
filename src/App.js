import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from "react-router-dom";

import "./App.css";

import Home from "./pages/Home";
import Reels from "./pages/Reels";
import Message from "./pages/Message";
import Profile from "./pages/Profile";
import Explore from "./pages/Explore";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import Searchpage from "./pages/Searchpage";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        {/* 🔓 PUBLIC ROUTES */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />

        {/* 🔐 PROTECTED ROUTES */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Reels"
          element={
            <ProtectedRoute>
              <Reels />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Message"
          element={
            <ProtectedRoute>
              <Message />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Explore"
          element={
            <ProtectedRoute>
              <Explore />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="/search/:id" element={<Searchpage />} />
      </>
    )
  );

  return <RouterProvider router={router} />;
}

export default App;
