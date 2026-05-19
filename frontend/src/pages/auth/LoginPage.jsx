import React from 'react';

function LoginPage({ loginOptions }) {
  const providers = loginOptions.length > 0
    ? loginOptions
    : [{ id: 'google', label: 'Continue with Google', authorizationUrl: '/oauth2/authorization/google' }];

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <p className="auth-eyebrow">Secure Access</p>
        <h1>Sign in to HRMS Platform</h1>
        <p className="auth-copy">
          Use your organization-approved OAuth account to access employee records,
          approvals, attendance, transfers, and reports.
        </p>

        <div className="auth-actions">
          {providers.map((provider) => (
            <a
              key={provider.id}
              className="auth-button"
              href={`http://localhost:8080${provider.authorizationUrl}`}
            >
              {provider.label}
            </a>
          ))}
        </div>

        <p className="auth-help">
          Configure `OAUTH_GOOGLE_CLIENT_ID` and `OAUTH_GOOGLE_CLIENT_SECRET` before first login.
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
