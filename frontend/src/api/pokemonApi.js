import api from "./axios";

export const getPokemonList = async () => {
  const response = await api.get("/pokemon/random/14");
  return response.data;
};