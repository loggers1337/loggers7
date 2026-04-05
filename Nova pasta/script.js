"use strict";

// Simulação de banco de dados (os dados seriam puxados de uma API segura no futuro)
const database = [
    { id: 1, categoria: "Acesso Premium", valor: "CONSULTAR" },
    { id: 2, categoria: "Solução Empresarial", valor: "CONSULTAR" },
    { id: 3, categoria: "Módulo Advanced", valor: "CONSULTAR" },
    { id: 4, categoria: "Database Sync", valor: "CONSULTAR" },
    { id: 5, categoria: "Security Key", valor: "CONSULTAR" },
    { id: 6, categoria: "Acesso Alpha", valor: "CONSULTAR" },
    { id: 7, categoria: "Vault Entry", valor: "CONSULTAR" },
    { id: 8, categoria: "Protocol 9", valor: "CONSULTAR" },
    { id: 9, categoria: "Cloud Bridge", valor: "CONSULTAR" }
];

const gridContainer = document.getElementById('grid-produtos');

/**
 * Renderiza os cards de forma segura
 * @param {Array} items 
 */
function renderCards(items) {
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';

        const title = document.createElement('h3');
        // Segurança: textContent trata qualquer entrada como texto puro, nunca HTML
        title.textContent = item.categoria;

        const price = document.createElement('p');
        price.textContent = item.valor;

        card.appendChild(title);
        card.appendChild(price);
        gridContainer.appendChild(card);
    });
}

// Inicializa o site após o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {
    renderCards(database);
    console.log("LOGGERS: Sistema de proteção de interface carregado.");
});