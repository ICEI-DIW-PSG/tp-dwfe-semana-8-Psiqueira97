//B.1
const catalogo = [
    {
        id: 1,
        titulo: "The Witcher 3",
        tipo: "serie",
        ano: 2019,
        generos: ["Ação", "Fantasia"],
        nota: 9.5,
        assistido: true
    },
    {
        id: 2,
        titulo: "Interstellar",
        tipo: "filme",
        ano: 2014,
        generos: ["Ficção Científica", "Drama"],
        nota: 10,
        assistido: true
    },
    {
        id: 3,
        titulo: "Daryl Dixon",
        tipo: "serie",
        ano: 2023,
        generos: ["Terror", "Pós-apocalíptico"],
        nota: 8.2,
        assistido: true
    },
    {
        id: 4,
        titulo: "Forza Horizon 5",
        tipo: "filme",
        ano: 2021,
        generos: ["Corrida"],
        nota: 7.8,
        assistido: false
    },
    {
        id: 5,
        titulo: "Mindhunter",
        tipo: "serie",
        ano: 2017,
        generos: ["Crime", "Suspense"],
        nota: 9.8,
        assistido: true
    },
    {
        id: 6,
        titulo: "Mad Max: Fury Road",
        tipo: "filme",
        ano: 2015,
        generos: ["Ação", "Distopia"],
        nota: 9.2,
        assistido: false
    }
];

console.log("Catálogo Completo:", catalogo);

// B.2
console.log("--- Acessos Específicos ---");

console.log("Título do primeiro item:", catalogo[0].titulo);

console.log("Ano do último item:", catalogo[catalogo.length - 1].ano);

const terceiroItem = catalogo[2];
if (terceiroItem.generos.length >= 2) {
    console.log("Segundo gênero do terceiro item:", terceiroItem.generos[1]);
} else {
    console.log("O terceiro item possui apenas um gênero.");
}

// B.4

// 1. Cálculos
const totalItens = catalogo.length;
const filmes = catalogo.filter(item => item.tipo === "filme").length;
const series = catalogo.filter(item => item.tipo === "serie").length;
const naoAssistidos = catalogo.filter(item => !item.assistido).length;

// Média de notas
const somaNotas = catalogo.reduce((acc, item) => acc + item.nota, 0);
const mediaGeral = (somaNotas / totalItens).toFixed(2);

// Ranking - 3
const ranking = [...catalogo]
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 3);

// 2. Exibição na Página
const outputDiv = document.getElementById("output");

outputDiv.innerHTML = `
    <hr>
    <h2>Resumo do Catálogo</h2>
    <p><strong>Total de itens:</strong> ${totalItens}</p>
    <p><strong>Filmes:</strong> ${filmes} | <strong>Séries:</strong> ${series}</p>
    <p><strong>Não assistidos:</strong> ${naoAssistidos}</p>
    <p><strong>Média geral de notas:</strong> ${mediaGeral}</p>
    
    <h3>Top 3 Ranking:</h3>
    <ul>
        ${ranking.map(item => `<li>${item.titulo} - Nota: ${item.nota}</li>`).join('')}
    </ul>
`;