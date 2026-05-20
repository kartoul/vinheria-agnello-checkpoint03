// Objeto de Arrays para o vinho
const vinho = {
    nome: ["Aurora Rubi","Vale Dourado","Noite de Bordeaux","Encanto da Serra","Lua Carmesim"],
    tipo: ["Tinto Suave","Branco Seco","Rosé","Espumante","Tinto Seco"],
    safra: ["2018","2020","2019","2021","2017"],
    estoque: [8,4,2,11,9]
};
// Lista vazia
const lista = [];
// Colocar todos em uma lista organizada
vinho.nome.forEach((x, index) => {
    lista.push({nome: vinho.nome[index],tipo: vinho.tipo[index],safra: vinho.safra[index],estoque: vinho.estoque[index]
    });
});
// Printar lista no console
console.log(lista);
// Filtrar e printar vinhos com estoque baixo
const estoqueBaixo = lista.filter(vinho => vinho.estoque < 5);
console.log("Estoque Baixo: ", estoqueBaixo);
// Somar todos os numeros na lista estoque e printar
const estoqueTotal = vinho.estoque.reduce((x, y) => {
    return x + y;
}, 0);
// Printa lista nome no maisculo
console.log("Estoque total:", estoqueTotal);
const vinhoMaisculo = vinho.nome.map(nome => {
    return nome.toUpperCase();
});
console.log(vinhoMaisculo);