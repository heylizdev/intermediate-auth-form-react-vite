import { useState } from "react";
import useAuthStore from "../zustand/authStore";

function useAuth() {
  const { user, saveUser, cleanUser } = useAuthStore();
  const [error, setError] = useState(false);
  const [formUser, setFormUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const signupUser = (userData) => {
    // Aquí puedes agregar lógica adicional para el registro, como validaciones o llamadas a una API
    if (userData.name && userData.email && userData.password) {
      saveUser(userData);
      setError(false); // Limpiar errores anteriores
    } else {
      setError(true);
      setFormUser({ name: "", email: "", password: "" }); // Limpiar el formulario en caso de error
    }
  };

  const deleteUser = () => {
    // Aquí puedes agregar lógica adicional para eliminar al usuario, como llamadas a una API
    setFormUser({ name: "", email: "", password: "" }); // Limpiar el formulario en caso de error
    cleanUser();
  };

  return {
    user,
    signupUser,
    deleteUser,
    error,
    setError,
    formUser,
    setFormUser,
  };
}

export default useAuth;
