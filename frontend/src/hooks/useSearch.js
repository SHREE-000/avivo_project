import { useState, useMemo } from "react";

export const useSearch = (users) => {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return users;
    const q = query.toLowerCase();
    return users.filter((u) => {
      const fullName = `${u.firstName} ${u.lastName}`.toLowerCase();
      const company = (u.company?.name || "").toLowerCase();
      const role = (u.role || u.company?.title || "").toLowerCase();
      const country = (u.address?.country || "").toLowerCase();
      return (
        fullName.includes(q) ||
        company.includes(q) ||
        role.includes(q) ||
        country.includes(q)
      );
    });
  }, [users, query]);

  return { query, setQuery, filtered };
};
