import React from 'react';
import Layout from '../components/Layout';
import LoginForm from '../components/LoginForm';

/**
 * Login Page - Authentifizierungs-Seite
 */

const Login = () => {
  return (
    <Layout title="Login" subtitle="Melde dich in deinem DPP-Studio Konto an">
      <div className="flex justify-center py-12">
        <LoginForm />
      </div>
    </Layout>
  );
};

export default Login;
