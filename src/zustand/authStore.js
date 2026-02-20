import { create } from "zustand";

//store for authentication
const useAuthStore = create((set) => ({
  user: null,
  //acciones para modificar el estado,
  saveUser: (userData) => set({ user: userData }),
  cleanUser: () => set({ user: null }),
}));

export default useAuthStore;
