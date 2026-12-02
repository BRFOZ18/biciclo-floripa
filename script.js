
let pontos = [];


function navegar(destino) {
    const telas = document.getElementsByClassName('tela');

    Array.from(telas).forEach(tela => {
        tela.classList.remove('show');
        tela.classList.add('collapse');
    });

    document.getElementById(destino).classList.add('show');
}


async function carregarPontos() {
    const lista = document.getElementById('lista-pontos');

    lista.innerHTML = '<p class="col">Carregando pontos de apoio...</p>';

    try {
        const resposta = await axios.get('./pontos.json');
        pontos = resposta.data;

        lista.innerHTML = '';

        pontos.forEach(ponto => {
            const coluna = document.createElement('div');
            coluna.className = 'col';

            coluna.innerHTML = `
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h2 class="card-title h5">${ponto.nome}</h2>
                        <p class="card-text">
                            <strong>Tipo:</strong> ${ponto.tipo}
                        </p>
                        <p class="card-text">
                            <strong>Bairro:</strong> ${ponto.bairro}
                        </p>
                        <button
                            type="button"
                            class="btn btn-success"
                            onclick="mostrarDetalhes(${ponto.id})">
                            Ver detalhes
                        </button>
                    </div>
                </div>
            `;

            lista.appendChild(coluna);
        });

        if (pontos.length === 0) {
            lista.innerHTML = '<p class="col">Nenhum ponto cadastrado.</p>';
        }
    } catch (erro) {
        lista.innerHTML = `
            <div class="col">
                <div class="alert alert-danger">
                    Não foi possível carregar os pontos de apoio.
                    <button
                        type="button"
                        class="btn btn-outline-danger d-block mt-2"
                        onclick="carregarPontos()">
                        Tentar novamente
                    </button>
                </div>
            </div>
        `;

        console.error('Erro ao carregar os pontos:', erro);
    }
}


function mostrarDetalhes(id) {
    const ponto = pontos.find(item => item.id === id);

    if (!ponto) {
        return;
    }

    const detalhes = document.getElementById('detalhes-ponto');

    detalhes.innerHTML = `
        <h1 class="h3">${ponto.nome}</h1>
        <p><strong>Tipo de apoio:</strong> ${ponto.tipo}</p>
        <p><strong>Bairro:</strong> ${ponto.bairro}</p>
        <p><strong>Endereço:</strong> ${ponto.endereco}</p>
        <p><strong>Descrição:</strong> ${ponto.descricao}</p>
        <p><strong>Horário:</strong> ${ponto.horario}</p>
    `;

    navegar('tela-detalhes');
}


carregarPontos();
if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            await navigator.serviceWorker.register('./service-worker.js');
            console.log('Service worker registrado.');
        } catch (erro) {
            console.error('Erro ao registrar o service worker:', erro);
        }
    });
}