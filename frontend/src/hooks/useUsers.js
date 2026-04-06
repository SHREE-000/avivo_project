import { useState, useEffect, useCallback } from "react";
import { fetchUsers } from "../api/users";

let staticIdCounter = 10000;

const STATIC_USER_TEMPLATE = {
  firstName: "Alex",
  lastName: "Johnson",
  company: { name: "Avivo AI Technology", department: "Engineering" },
  role: "Frontend Developer",
  address: { country: "India" },
  email: "alex.johnson@avivo.ai",
  phone: "+91 98765 43210",
  image: "https://dummyjson.com/icon/avivo/128",
};

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      const normalized = data.map((u) => ({
        id: u.id,
        firstName: u.firstName,
        lastName: u.lastName,
        company: u.company || { name: "—", department: "—" },
        role: u.company?.title || u.role || "—",
        address: u.address || { country: "—" },
        email: u.email,
        phone: u.phone,
        image: u.image,
        isStatic: false,
      }));
      setUsers(normalized);
    } catch (err) {
      setError("Failed to fetch users. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const addUser = useCallback(() => {
    staticIdCounter += 1;
    const newUser = {
      id: staticIdCounter,
      firstName: STATIC_USER_TEMPLATE.firstName,
      lastName: STATIC_USER_TEMPLATE.lastName,
      company: STATIC_USER_TEMPLATE.company,
      role: STATIC_USER_TEMPLATE.role,
      address: STATIC_USER_TEMPLATE.address,
      email: STATIC_USER_TEMPLATE.email,
      phone: STATIC_USER_TEMPLATE.phone,
      image: `https://api.dicebear.com/7.x/initials/svg?seed=${staticIdCounter}`,
      isStatic: true,
    };
    setUsers((prev) => [newUser, ...prev]);
  }, []);

  const deleteUser = useCallback((id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }, []);

  return { users, loading, error, refresh: loadUsers, addUser, deleteUser };
};
