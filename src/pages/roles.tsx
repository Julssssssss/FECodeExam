import { useEffect, useState } from "react";
import api from "../api/axios";

interface Role {
  id: number;
  role_name: string;
  description: string;
}

const Roles = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");

  const fetchRoles = async () => {
    const res = await api.get("/roles");
    setRoles(res.data);
  };

  const createRole = async () => {
    await api.post("/roles", {
      role_name: roleName,
      description,
    });
    fetchRoles();
  };

  const deleteRole = async (id: number) => {
    await api.delete(`/roles/${id}`);
    fetchRoles();
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  return (
    <div>
      <h2>Roles</h2>

      <input
        placeholder="Role Name"
        onChange={(e) => setRoleName(e.target.value)}
      />
      <input
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={createRole}>Create</button>

      <ul>
        {roles.map((role) => (
          <li key={role.id}>
            {role.role_name}
            <button onClick={() => deleteRole(role.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Roles;