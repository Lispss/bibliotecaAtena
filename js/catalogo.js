const categoriaInputs = Array.from(document.querySelectorAll("[data-category-filter]"));
const cartoesDeJogos = Array.from(document.querySelectorAll(".cartao-jogo"));
const quantidadeJogos = document.querySelector("#quantidade-jogos");
const mensagemSemResultados = document.querySelector("#sem-resultados");
const botaoFiltrar = document.querySelector("#aplicar-filtros");
const botaoLimparFiltros = document.querySelector("#limpar-filtros");

function atualizarJogos(categoriasSelecionadas) {
    let quantidadeVisivel = 0;

    categoriaInputs.forEach((input) => {
        input.checked = categoriasSelecionadas.has(input.value);
    });

    cartoesDeJogos.forEach((cartao) => {
        const corresponde = categoriasSelecionadas.size === 0
            || categoriasSelecionadas.has(cartao.dataset.categoria);

        cartao.hidden = !corresponde;
        if (corresponde) {
            quantidadeVisivel += 1;
        }
    });

    quantidadeJogos.textContent = `${quantidadeVisivel} jogos encontrados`;
    mensagemSemResultados.hidden = quantidadeVisivel > 0;
}

function obterCategoriasSelecionadasDaUrl() {
    const categoriasValidas = new Set(categoriaInputs.map((input) => input.value));
    return new Set(
        new URLSearchParams(window.location.search)
            .getAll("categoria")
            .filter((categoria) => categoriasValidas.has(categoria))
    );
}

function atualizarUrl(categoriasSelecionadas) {
    const url = new URL(window.location.href);
    url.searchParams.delete("categoria");
    categoriasSelecionadas.forEach((categoria) => {
        url.searchParams.append("categoria", categoria);
    });
    window.history.replaceState(null, "", url);
}

atualizarJogos(obterCategoriasSelecionadasDaUrl());

botaoFiltrar.addEventListener("click", () => {
    const categoriasSelecionadas = new Set(
        categoriaInputs.filter((input) => input.checked).map((input) => input.value)
    );
    atualizarJogos(categoriasSelecionadas);
    atualizarUrl(categoriasSelecionadas);
});

botaoLimparFiltros.addEventListener("click", () => {
    atualizarJogos(new Set());
    atualizarUrl(new Set());
});
