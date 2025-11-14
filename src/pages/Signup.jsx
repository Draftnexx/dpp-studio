import React from 'react';
import Layout from '../components/Layout';
import SignupForm from '../components/SignupForm';

/**
 * Signup Page - Registrierungs-Seite
 */

const Signup = () => {
  return (
    <Layout title="Registrierung" subtitle="Erstelle dein kostenloses DPP-Studio Konto">
      <div className="flex justify-center py-12">
        <SignupForm />
      </div>
    </Layout>
  );
};

export default Signup;
