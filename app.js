if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('SW ativo.'))
            .catch(err => console.log('Erro SW:', err));
    });
}

const JOGADORES_POOL = [
    { nome: "Neymar Jr.", pais: "Brasil", flag: "🇧🇷", raridade: "lendaria", foto: "https://b.fssta.com/uploads/application/soccer/headshots/713.png" },
    { nome: "Vini Jr.", pais: "Brasil", flag: "🇧🇷", raridade: "lendaria", foto: "https://cdn-img.staticzz.com/img/planteis/new/28/65/10842865_vinicius_junior_20240601231123.png" },
    { nome: "Rodrygo", pais: "Brasil", flag: "🇧🇷", raridade: "ouro", foto: "https://img.uefa.com/imgml/TP/players/1/2026/cutoff/250132829.webp" },
    { nome: "Endrick", pais: "Brasil", flag: "🇧🇷", raridade: "ouro", foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWNnRI_U718Wn4_wMftrrRsKHD-Z9DrJ73aQ&s" },
    { nome: "Raphinha", pais: "Brasil", flag: "🇧🇷", raridade: "normal", foto: "https://cdn-img.staticzz.com/img/planteis/new/28/63/10842863_raphinha_20240618072256.jpg" },
    
    { nome: "Lionel Messi", pais: "Argentina", flag: "🇦🇷", raridade: "lendaria", foto: "https://cdn-img.staticzz.com/img/planteis/new/43/09/11084309_lionel_messi_20260123012852.jpg" },
    { nome: "Julian Alvarez", pais: "Argentina", flag: "🇦🇷", raridade: "ouro", foto: "https://cdn-img.staticzz.com/img/planteis/new/43/13/11084313_julian_alvarez_20240813124018.jpg" },
    { nome: "A. Mac Allister", pais: "Argentina", flag: "🇦🇷", raridade: "normal", foto: "https://cdn-img.staticzz.com/img/planteis/new/54/40/7085440_alexis_mac_allister_20250801201137.png" },
    
    { nome: "Kylian Mbappé", pais: "França", flag: "🇫🇷", raridade: "lendaria", foto: "https://img.uefa.com/imgml/TP/players/1/2026/324x324/250076574.jpg" },
    { nome: "E. Camavinga", pais: "França", flag: "🇫🇷", raridade: "ouro", foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5NlzgRRCaCi4Uv9FYE2TrrvsBzUHl0rOORw&s" },
    
    { nome: "Jude Bellingham", pais: "Inglaterra", flag: "GB", raridade: "lendaria", foto: "https://i.namu.wiki/i/7pQ7_d1QEFCc0lAP6Rr6_HZQU8LB-9r-m-BVILdpxmvlQQFtbOFKH_qFOvaiyEPB-7yeC5vFN0fmCNPLHEKQJQ.webp" },
    { nome: "Bukayo Saka", pais: "Inglaterra", flag: "GB", raridade: "ouro", foto: "https://i.namu.wiki/i/sElSwB2g5voACx6lMBup0v9IF7Lbd4-kKpblik-TnagSEY7GvTeowUTsyAimYAkeJBljjReTqr-Y9qQxrqo4mA.webp" },
    { nome: "Phil Foden", pais: "Inglaterra", flag: "GB", raridade: "ouro", foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq2pXLca8oiGvAVDgKmq6ZDFv2uodnItf4hA&s" },
    
    { nome: "Jamal Musiala", pais: "Alemanha", flag: "🇩🇪", raridade: "lendaria", foto: "https://assets.bundesliga.com/player/dfl-obj-002gcr-dfl-clu-00000g-dfl-sea-0001k9-body.png?crop=10,0,75,80&fit=256,256" },
    { nome: "Florian Wirtz", pais: "Alemanha", flag: "🇩🇪", raridade: "ouro", foto: "https://assets.bundesliga.com/player/dfl-obj-002gbk-dfl-clu-00000b-dfl-sea-0001k9.png" },
    
    { nome: "Lamine Yamal", pais: "Espanha", flag: "🇪🇸", raridade: "lendaria", foto: "https://assets.laliga.com/squad/2025/t178/p593109/2048x2225/p593109_t178_2025_1_001_000.png" },
    { nome: "Nico Williams", pais: "Espanha", flag: "🇪🇸", raridade: "ouro", foto: "https://img.uefa.com/imgml/TP/players/1/2026/324x324/250163185.jpg" },
    
    { nome: "Christian Pulisic", pais: "Estados Unidos", flag: "🇺🇸", raridade: "ouro", foto: "https://b.fssta.com/uploads/application/soccer/headshots/41156.png" },
    { nome: "Santiago Giménez", pais: "México", flag: "🇲🇽", raridade: "normal", foto: "https://www.ogol.com.br/img/jogadores/new/40/94/584094_santiago_gimenez_20251228125957.png" },
    { nome: "Alphonso Davies", pais: "Canadá", flag: "🇨🇦", raridade: "ouro", foto: "https://assets.bundesliga.com/player/dfl-obj-002fwz-dfl-clu-00000g-dfl-sea-0001k9.png" }
];

let minhasFigurinhas = JSON.parse(localStorage.getItem('copa_stickers_v4')) || [];
let albumColado = JSON.parse(localStorage.getItem('copa_album_v4')) || [];
let deferredPrompt;

const gridStickers = document.getElementById('grid-stickers');
const gridAlbum = document.getElementById('grid-album');
const countSpan = document.getElementById('count');
const packBtn = document.getElementById('open-pack-btn');
const clearBtn = document.getElementById('clear-album-btn');
const albumProgress = document.getElementById('album-progress');
const albumTotal = document.getElementById('album-total');
const installBanner = document.getElementById('install-banner');
const installAppBtn = document.getElementById('install-app-btn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBanner.style.display = 'block';
});

installAppBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            installBanner.style.display = 'none';
        }
        deferredPrompt = null;
    }
});

window.addEventListener('appinstalled', () => {
    installBanner.style.display = 'none';
    deferredPrompt = null;
});

function renderTudo() {
    renderAlbum();
    renderInventario();
}

function renderAlbum() {
    gridAlbum.innerHTML = '';
    let coladasContagem = 0;

    JOGADORES_POOL.forEach(jogador => {
        const jaEstaColado = albumColado.includes(jogador.nome);
        const card = document.createElement('div');
        
        if (jaEstaColado) {
            coladasContagem++;
            card.className = `sticker-card ${jogador.raridade}`;
            card.innerHTML = `
                <button class="descolar-btn" onclick="descolarDoAlbum('${jogador.nome}')">↩</button>
                <div class="card-flag">${jogador.flag}</div>
                <img src="${jogador.foto}" class="card-photo" alt="${jogador.nome}">
                <div class="card-rarity">${jogador.raridade.toUpperCase()}</div>
                <div class="card-info">
                    <div class="card-name">${jogador.nome}</div>
                    <div class="card-country">${jogador.pais}</div>
                </div>
            `;
        } else {
            card.className = `sticker-card vazio`;
            card.innerHTML = `
                <div class="card-flag" style="opacity: 0.2">❓</div>
                <img src="${jogador.foto}" class="card-photo" alt="Bloqueado">
                <div class="card-info">
                    <div class="card-name">${jogador.nome}</div>
                    <div class="card-country" style="background: rgba(0,0,0,0.05); color: #777;">Não possui</div>
                </div>
            `;
        }
        gridAlbum.appendChild(card);
    });

    albumProgress.textContent = coladasContagem;
    albumTotal.textContent = JOGADORES_POOL.length;
}

function renderInventario() {
    gridStickers.innerHTML = '';
    
    if (minhasFigurinhas.length === 0) {
        gridStickers.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #8c7669; padding: 20px;">Seu inventário está vazio. Abra um pacotinho!</p>`;
    }

    minhasFigurinhas.forEach((sticker, index) => {
        const jaColadaNoAlbum = albumColado.includes(sticker.nome);
        const duplicadaNoInventario = minhasFigurinhas.slice(0, index).some(s => s.nome === sticker.nome);
        const ehRepetida = jaColadaNoAlbum || duplicadaNoInventario;

        const card = document.createElement('div');
        card.className = `sticker-card ${sticker.raridade}`;
        
        card.innerHTML = `
            <button class="delete-btn" onclick="removeSticker(${index})">×</button>
            <div class="card-flag">${sticker.flag}</div>
            ${ehRepetida ? '<div class="badge-repetida">Repetida</div>' : ''}
            <img src="${sticker.foto}" class="card-photo" alt="${sticker.nome}">
            <div class="card-rarity">${sticker.raridade.toUpperCase()}</div>
            <div class="card-info">
                <div class="card-name">${sticker.nome}</div>
                <div class="card-country">${sticker.pais}</div>
                ${!jaColadaNoAlbum ? `<button class="colar-btn" onclick="colarNoAlbum('${sticker.nome}', ${index})">Colar no Álbum</button>` : ''}
            </div>
        `;
        gridStickers.appendChild(card);
    });
    
    countSpan.textContent = minhasFigurinhas.length;
}

window.colarNoAlbum = function(nomeJogador, indexNoInventario) {
    if (!albumColado.includes(nomeJogador)) {
        albumColado.push(nomeJogador);
        localStorage.setItem('copa_album_v4', JSON.stringify(albumColado));
        
        minhasFigurinhas.splice(indexNoInventario, 1);
        localStorage.setItem('copa_stickers_v4', JSON.stringify(minhasFigurinhas));
        
        renderTudo();
    }
};

window.descolarDoAlbum = function(nomeJogador) {
    const indexNoAlbum = albumColado.indexOf(nomeJogador);
    if (indexNoAlbum > -1) {
        albumColado.splice(indexNoAlbum, 1);
        localStorage.setItem('copa_album_v4', JSON.stringify(albumColado));

        const jogadorDados = JOGADORES_POOL.find(j => j.nome === nomeJogador);
        if (jogadorDados) {
            minhasFigurinhas.push({ ...jogadorDados });
            localStorage.setItem('copa_stickers_v4', JSON.stringify(minhasFigurinhas));
        }

        renderTudo();
    }
};

packBtn.addEventListener('click', () => {
    packBtn.disabled = true;
    packBtn.textContent = "Abrindo envelope...";

    setTimeout(() => {
        for (let i = 0; i < 3; i++) {
            const randomIndex = Math.floor(Math.random() * JOGADORES_POOL.length);
            minhasFigurinhas.push({ ...JOGADORES_POOL[randomIndex] });
        }

        localStorage.setItem('copa_stickers_v4', JSON.stringify(minhasFigurinhas));
        renderTudo();
        
        packBtn.disabled = false;
        packBtn.textContent = "Abrir Pacotinho (Ganhar 3)";
    }, 500);
});

window.removeSticker = function(index) {
    minhasFigurinhas.splice(index, 1);
    localStorage.setItem('copa_stickers_v4', JSON.stringify(minhasFigurinhas));
    renderTudo();
};

clearBtn.addEventListener('click', () => {
    if (confirm("Tem certeza que deseja apagar TODAS as figurinhas do inventário e descolar tudo do álbum?")) {
        minhasFigurinhas = [];
        albumColado = [];
        localStorage.removeItem('copa_stickers_v4');
        localStorage.removeItem('copa_album_v4');
        renderTudo();
    }
});

renderTudo();