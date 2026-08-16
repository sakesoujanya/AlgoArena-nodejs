import React from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageProblems from './pages/admin/ManageProblems';
import ManageContests from './pages/admin/ManageContests';
import ManageUsers from './pages/admin/ManageUsers';
import AdminRoute from './components/AdminRoute';
import { AuthProvider } from "./context/AuthContext";
import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Problems from "./pages/Problems";
import ProblemDetails from "./pages/ProblemDetails";
import Leaderboard from "./pages/Leaderboard";
import Submissions from "./pages/Submissions";
import Contests from "./pages/Contests";
import Profile from "./pages/Profile";
import Reports from "./pages/Reports";
import NotFound from "./pages/NotFound";

export function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>

                    {/* Open Login Page First */}
                    <Route
                        path="/"
                        element={<Navigate to="/login" />}
                    />

                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Optional Landing Page */}
                    <Route path="/landing" element={<Landing />} />

                    {/* Dashboard */}
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <MainLayout>
                                    <Dashboard />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* Problems */}
                    <Route
                        path="/problems"
                        element={
                            <ProtectedRoute>
                                <MainLayout>
                                    <Problems />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* Problem Details */}
                    <Route
                        path="/problems/:id"
                        element={
                            <ProtectedRoute>
                                <MainLayout>
                                    <ProblemDetails />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* Contests */}
                    <Route
                        path="/contests"
                        element={
                            <ProtectedRoute>
                                <MainLayout>
                                    <Contests />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* Leaderboard */}
                    <Route
                        path="/leaderboard"
                        element={
                            <ProtectedRoute>
                                <MainLayout>
                                    <Leaderboard />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* Submissions */}
                    <Route
                        path="/submissions"
                        element={
                            <ProtectedRoute>
                                <MainLayout>
                                    <Submissions />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* Profile */}
                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <MainLayout>
                                    <Profile />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* Reports */}
                    <Route
                        path="/reports"
                        element={
                            <ProtectedRoute>
                                <MainLayout>
                                    <Reports />
                                </MainLayout>
                            </ProtectedRoute>
                        }
                    />

                    {/* 404 */}
                    <Route
                        path="*"
                        element={
                            <MainLayout>
                                <NotFound />
                            </MainLayout>
                        }
                    />
                    <Route
                        path="/admin/dashboard"
                        element={
                            <AdminRoute>
                                <AdminLayout>
                                    <AdminDashboard />
                                </AdminLayout>
                            </AdminRoute>
                        }
                    />
                    <Route
                        path="/admin/problems"
                        element={
                            <AdminRoute>
                                <AdminLayout>
                                    <ManageProblems />
                                </AdminLayout>
                            </AdminRoute>
                        }
                    />
                    <Route
                        path="/admin/contests"
                        element={
                            <AdminRoute>
                                <AdminLayout>
                                    <ManageContests />
                                </AdminLayout>
                            </AdminRoute>
                        }
                    />
                    <Route
                        path="/admin/users"
                        element={
                            <AdminRoute>
                                <AdminLayout>
                                    <ManageUsers />
                                </AdminLayout>
                            </AdminRoute>
                        }
                    />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;