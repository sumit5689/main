import React from 'react';
import { useAuth } from './AuthContext';
import LoginPage from '../pages/auth/LoginPage';

function RequireAuth({ children }) {
  const { loading, user, loginOptions } = useAuth();

  if (loading) {
    return (
      <div className="auth-screen">
        <div className="auth-card">
          <h1>Checking your session</h1>
          <p>Loading HRMS workspace...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage loginOptions={loginOptions} />;
  }

  return children;
}

export default RequireAuth;
