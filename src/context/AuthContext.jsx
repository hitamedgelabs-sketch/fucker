import React, { createContext, useContext, useMemo, useState } from 'react';
import { addDays, formatISO } from '../utils/dateUtils.js';

const AuthContext = createContext();

const defaultActivation = () => ({
  expiresAt: formatISO(addDays(new Date(), 120)),
  isExpired: false,
  limit: 150,
  customersCount: 42,
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [activation, setActivation] = useState(defaultActivation());

  const login = (role) => {
    setUser({
      id: `${role}-user`,
      name:
        role === 'admin'
          ? 'Alex Morgan'
          : role === 'shop'
          ? 'Bodega Central'
          : 'Jessie Rivera',
      role,
    });
    setActivation(defaultActivation());
  };

  const logout = () => {
    setUser(null);
  };

  const expireActivation = () => {
    setActivation((prev) => ({ ...prev, isExpired: true }));
  };

  const extendActivation = (days) => {
    setActivation({
      expiresAt: formatISO(addDays(new Date(), days)),
      isExpired: false,
      limit: activation.limit,
      customersCount: activation.customersCount,
    });
  };

  const updateCustomerLimit = (limit) => {
    setActivation((prev) => ({ ...prev, limit }));
  };

  const value = useMemo(
    () => ({
      user,
      activation,
      login,
      logout,
      expireActivation,
      extendActivation,
      updateCustomerLimit,
    }),
    [activation, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
