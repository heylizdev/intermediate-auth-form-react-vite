import useAuth from "../../hooks/useAuth";

function Signup() {
  const {
    user,
    signupUser,
    deleteUser,
    error,
    setError,
    formUser,
    setFormUser,
  } = useAuth();

  const onChangeName = (e) => {
    // Aquí puedes manejar el cambio del nombre
    setFormUser({ ...formUser, name: e.target.value });
    setError(false); // Limpiar errores anteriores al cambiar el nombre
  };

  const onChangeEmail = (e) => {
    // Aquí puedes manejar el cambio del email
    setFormUser({ ...formUser, email: e.target.value });
    setError(false); // Limpiar errores anteriores al cambiar el email
  };

  const onChangePassword = (e) => {
    // Aquí puedes manejar el cambio del password
    setFormUser({ ...formUser, password: e.target.value });
    setError(false); // Limpiar errores anteriores al cambiar el password
  };

  const onSubmit = (e) => {
    e.preventDefault();
    signupUser(formUser);
  };
  console.log("user en signup", user);

  return (
    <div>
      <h2>Sign Up</h2>
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formUser.name}
            onChange={onChangeName}
          />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formUser.email}
            onChange={onChangeEmail}
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formUser.password}
            onChange={onChangePassword}
          />
        </div>
        <button type="submit">Sign Up</button>
      </form>
      <button onClick={deleteUser}>Delete User</button>
      <p>{error && "Por favor, complete todos los campos."}</p>
    </div>
  );
}

export default Signup;
