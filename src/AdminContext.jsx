import { createContext } from "react";

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {

  const adminDetails = {
    name: "Shamini",
    email: "shamini30@gmail.com",
    password: "yuva@123"
  };

  return (
    <AdminContext.Provider value={adminDetails}>
      {children}
    </AdminContext.Provider>
  );
};