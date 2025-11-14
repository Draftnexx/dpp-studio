import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * useAuth Hook - Einfacher Zugriff auf Auth-Funktionalität überall in der App
 */

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth muss innerhalb von AuthProvider verwendet werden');
  }

  return context;
};

export default useAuth;
