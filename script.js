const albuns = [
    {
        titulo: "OFF THE WALL (1979)",
        capa: "pics/Off_the_Wall.jpg",
        descricao: " Um disco cheio de energia e grooves dançantes que marcou a ascensão solo de Michael Jackson.",
        musicas: ["Don’t Stop ’Til You Get Enough","Rock with You", "Off the Wall"],
        qrCode: "pics/qr off the wall.png"
        
    },
    {
        titulo: "THRILLER (1982)",
        capa: "pics/thriller.jpg",
        descricao: "Um álbum icônico de 1982, com grandes sucessos e o mais vendido da história.",
        musicas: ["Billie Jean", "Beat It", "Thriller", "Human Nature"],
        qrCode: "pics/frame.jpg"
        
    },
    {
        titulo: "BAD (1987)",
        capa: "pics/bad.png",
        descricao: "Consolidou seu sucesso mundial com um estilo marcante de pop, funk e R&Bb",
        musicas: ["Bad", "Smooth Criminal", "Leave Me Alone"],
        qrCode: "pics/qr bad.png"
      
    }
    ,{
        titulo: "DANGEROUS (1991)",
        capa: "pics/Dangerous_MJ_.jpg",
        descricao: "Um álbum inovador com mistura de pop e sons urbanos, mostrando a versatilidade de Michael Jackson.",
        musicas: ["Black or White", "Remember the Time", "Heal the World"],
        qrCode: "pics/qr dangerous.png"
      
    }
    ,{
        titulo: "INVINCIBLE (2001)",
        capa: "pics/Invincible.jpg",
        descricao: "Um álbum moderno com batidas suaves e estilo mais contemporâneo de Michael Jackson.",
        musicas: ["You Rock My World", "Butterflies", "Break of Dawn"],
        qrCode: "pics/qr invincible.png"
      
    }
];

const container = document.getElementById('containerdisc'); 

if (container) {
    albuns.forEach(album => {
        container.innerHTML += `
            <details class="album-bloco">
                <summary class="album-titulo">${album.titulo}</summary>
                <div class="album-conteudo">
                    <div class="header-album">
                        <img src="${album.capa}" class="capa-album">
                        <div class="info-texto-album">
                            <p class="txt-album">${album.descricao}</p>
                        </div>
                        <img src="${album.qrCode}" class="qrestilo">
                    </div>
                    <div class="lista-musicas">
                        ${album.musicas.map(m => `<div class="item-musica">${m}</div>`).join('')}
                    </div>
                </div>
            </details>
        `;
    });
};

let ultimaPosicao = window.pageYOffset;

window.onscroll = function() {
    let posicaoAtual = window.pageYOffset;
    const navbar = document.getElementById("nav");
    if (ultimaPosicao > posicaoAtual) {
        navbar.style.top = "0";
    } else {
        navbar.style.top = "-100px";
    }

    ultimaPosicao = posicaoAtual;
}

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

const premios = [
    {
        titulo: "American Music Awards",
        subtitulo: "1980 - 2009",
        quantidade: 26,
        descrição: "Tendo recebido 3 prêmios em 1980, Jackson totalizou 26 prêmios American Music Awards, incluindo o de Artista do Século",
    },
    {
        titulo: "BRIT Awards",
        subtitulo: "1984 - 1996",
        quantidade: 6,
        descrição: "Jackson recebeu seis prêmios BRIT Awards, incluindo o de Artista de Uma Geração.",
    },
    {
        titulo: "Billboard Music Awards",
        subtitulo: "1989 - 2010",
        quantidade: 9,
        descrição: "A premiação Billboard Music Awards, organizada pela revista Billboard, é uma das principais cerimônias de premiação dos Estados Unidos. Ao longo de sua carreira, Jackson recebeu 9 prêmios Billboard.",
    },
    {
        titulo: "Grammy Awards",
        subtitulo: "1971 - 2011",
        quantidade: 13,
        descrição: "O Michael Jackson acumulou 13 vitórias em 35 indicações ao Grammy desde 1980, tornando-se uma das figuras mais dominantes da premiação. O maior destaque de sua trajetória ocorreu em 1984, quando ele estabeleceu um recorde histórico ao conquistar oito prêmios em uma única cerimônia.",
    },
    {
        titulo: "Globo de Ouro",
        subtitulo: "1973",
        quantidade: 1,
        descrição: "Em 1973, Jackson recebeu um Globo de Ouro de Melhor Canção Original por Ben, canção-tema do filme Ben.",
    },
    {
        titulo: "MTV Awards",
        subtitulo: "1984 - 1985",
        quantidade: "Vários",
        descrição: "Michael Jackson revolucionou o VMA entre 1984 e 1985, vencendo diversas categorias com Thriller e We Are The World.",
    },
    {
        titulo: "World Music Awards",
        subtitulo: "1989 - 1993",
        quantidade: 18,
        descrição: "Jackson recebeu dezoito prêmios World Music, incluindo o Chopard Diamond Award em 2006.",
    },
];

const containerPremios = document.getElementById('containerpremios'); 

if (containerPremios) {
    containerPremios.innerHTML = "";
    premios.forEach(item => {
        containerPremios.innerHTML += `
            <details class="album-bloco">
                <summary class="album-titulo">
                    <div class="header-premio">
                        <strong>${item.titulo}</strong>
                        <span class="sub-txt">${item.subtitulo}</span>
                    </div>
                </summary>
                <div class="album-conteudo">
                    <span class="badge-inside">🏆 Total de prêmios: ${item.quantidade}</span>
                    <p class="txt-album">${item.descrição}</p>
                </div>
            </details>
        `;
    });
}