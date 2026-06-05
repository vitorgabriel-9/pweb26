const express = require("express");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const API_KEY = "DEMO_KEY";

app.get("/", (req, res) => {
    res.render("index", {
        imagens: [],
        astro: ""
    });
});

app.post("/buscar", async (req, res) => {
    const astro = req.body.astro;

    try {
        const resposta = await axios.get(
            `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&count=50`
        );

        const imagens = resposta.data.filter(item =>
            item.media_type === "image" &&
            (
                item.title.toLowerCase().includes(astro.toLowerCase()) ||
                item.explanation.toLowerCase().includes(astro.toLowerCase())
            )
        );

        res.render("index", {
            imagens,
            astro
        });

    } catch (erro) {
        console.error(erro);
        res.render("index", {
            imagens: [],
            astro
        });
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});