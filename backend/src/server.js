const express = require("express");
const axios = require("axios");
const cors = require("cors");
const randomNum = require("./utils/randomNum");
require("dotenv").config();

const app = express();
app.use(cors());

app.get("/pokemon/random", async (req, res) => {
  try {
    const id = Math.floor(randomNum(1, 151));

    const response = await axios.get(`${process.env.API_URL}/pokemon/${id}`)

    const pokemon = {
      id: response.data.id,
      name: response.data.name,
      image: response.data.sprites.other["official-artwork"].front_default,
    };

    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar pokemon" });
  }
});

app.get("/pokemon/random/:qtd", async (req, res) => {
  try {
    const qtd = Number(req.params.qtd);

    const pokemons = [];

    for (let i = 0; i < qtd; i++) {
      const id = Math.floor(randomNum(1, 151));

      const response = await axios.get(`${process.env.API_URL}/pokemon/${id}`)

      pokemons.push({
        id: response.data.id,
        name: response.data.name,
        image: response.data.sprites.other["official-artwork"].front_default,
      });
    }

    res.json(pokemons);

  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar pokemons" });
  }

  if (isNaN(qtd) || qtd <= 0) {
    return res.status(400).json({ error: "Quantidade inválida" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Servidor rodando na porta ${process.env.PORT}`);
});