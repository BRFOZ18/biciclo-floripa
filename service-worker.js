const nomeCache = 'biciclo-floripa-v1';

const arquivos = [
    './',
    './index.html',
    './script.js',
    './pontos.json',
    './manifest.json',
    './imagens/icone192.png',
    './imagens/icone512.png',
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css',
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js',
    'https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js'
];


self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(nomeCache).then(cache => {
            return cache.addAll(arquivos);
        })
    );
});


self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(chaves => {
            return Promise.all(
                chaves
                    .filter(chave =>
                        chave.startsWith('biciclo-floripa-') &&
                        chave !== nomeCache
                    )
                    .map(chave => caches.delete(chave))
            );
        })
    );
});


self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') {
        return;
    }

    event.respondWith(
        caches.open(nomeCache).then(async cache => {
            const salvo = await cache.match(event.request);

            if (salvo) {
                return salvo;
            }

            return fetch(event.request);
        })
    );
});