const Home = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) {
    window.location.href = "/login";
    return null;
  }

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div>
      <h1>Welcome {user.full_name}</h1>

      <a href="/roles">Manage Roles</a>
      <br />
      <a href="/users">Manage Users</a>

      <br /><br />
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Home;