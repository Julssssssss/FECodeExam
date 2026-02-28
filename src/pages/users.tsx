import { useEffect, useState } from "react";
import api from "../api/axios";

interface Role {
  id: number;
  role_name: string;
}

const Users = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [roleId, setRoleId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/roles").then((res) => setRoles(res.data));
  }, []);

  const createUser = async () => {
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      await api.post("/users", {
        full_name: fullName,
        email,
        password,
        password_confirmation: confirmPassword,
        role_id: roleId,
      });

      alert("User created!");
    } catch (err: any) {
      setError("Duplicate email or name.");
    }
  };

  return (
    <div>
      <h2>Create User</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input placeholder="Full Name" onChange={(e) => setFullName(e.target.value)} />
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <input type="password" placeholder="Confirm Password" onChange={(e) => setConfirmPassword(e.target.value)} />


      <select onChange={(e) => setRoleId(e.target.value)}>
        <option>Select Role</option>
        {roles.map((role) => (
          <option key={role.id} value={role.id}>
            {role.role_name}
          </option>
        ))}
      </select>

      <button onClick={createUser}>Create User</button>
    </div>
  );
};

export default Users;