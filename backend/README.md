# 🚀 Backend: Gerador Aleatório de Pokémons.

> **Projeto Acadêmico** - Disciplina de Construção de Aplicações para a Internet (CAI)

## 📋 Sobre o Projeto
Este servidor atua como um **Middleware** entre o frontend e a [PokeAPI](https://pokeapi.co/). 
A PokeAPI original retorna dados brutos e complexos. O objetivo deste backend é simplificar essa estrutura, realizando o sorteio aleatório dos Pokémons e entregando para o frontend apenas o necessário: o id, o nome e a URL da imagem pronta para exibição.

---

### ✨ Funcionalidades
- Consome dados da PokeAPI v2.
- Lógica de **randomização** de IDs.
- Tratamento de dados para retornar URLs de imagens funcionais.
- Suporte a requisições de múltiplos Pokémons simultâneos.

---

## 🛠️ Tecnologias Utilizadas
* **Node.js**: Ambiente de execução.
* **Express**: Framework web para criação das rotas.
* **Axios/Fetch**: Para consumo da API externa.
* **Cors**: Para permitir que o seu frontend acesse os dados sem bloqueios.

---

## ⚙️ Como Rodar a Aplicação
Siga os passos abaixo para executar o projeto em sua máquina:

1. **Clone o repositório:**
   ```bash
        git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
   ```
   
2. **Entre na pasta do projeto:**
    ```bash
        cd nome-da-pasta
    ```
    
3. **Instale as dependências:**
    ```bash
        npm install
    ```

4. **Inicie o servidor de desenvolvimento:**
    ```bash
        node server.js
    ```
