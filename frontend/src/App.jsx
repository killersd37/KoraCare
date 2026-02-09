import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';
import BeneficiaryList from './pages/BeneficiaryList';
import BeneficiaryForm from './pages/BeneficiaryForm';
import AidDistribution from './pages/AidDistribution'; // We will create this next

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* Protected Routes layout */}
          <Route element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }>
            <Route path="/" element={<Dashboard />} />
            <Route path="/beneficiaries" element={<BeneficiaryList />} />
            <Route path="/beneficiaries/new" element={<BeneficiaryForm />} />
            <Route path="/beneficiaries/:id/edit" element={<BeneficiaryForm />} />
            <Route path="/aid" element={<AidDistribution />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
