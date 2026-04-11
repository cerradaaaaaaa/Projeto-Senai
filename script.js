const albuns = [
    {
        titulo: "THRILLER (1982)",
        capa: "pics/thriller.jpg",
        descricao: "Um álbum icônico de 1982, com grandes sucessos e ",
        descricao2: "o mais vendido da história.",
        musicas: ["Billie Jean", "Beat It", "Thriller", "Human Nature"],
        qrCode: "pics/frame.jpg"
        
    },
    {
        titulo: "BAD (1987)",
        capa: "pics/bad.png",
        descricao: "Consolidou seu sucesso mundial com.",
        descricao2: "um estilo marcante de pop, funk e R&B",
        musicas: ["Bad", "Smooth Criminal", "Leave Me Alone"],
        qrCode: "pics/qr bad.png"
      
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
                            <p class="txt-album">${album.descricao2}</p>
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
} else {
    console.error("Não encontrei o elemento #containerdisc no HTML!");
}

let ultimaPosicao = window.pageYOffset; // Guarda onde o scroll começou

window.onscroll = function() {
    let posicaoAtual = window.pageYOffset; // Pega onde o scroll está agora
    const navbar = document.getElementById("nav"); // Pega sua barra de navegação

    if (ultimaPosicao > posicaoAtual) {
        // Se a posição de antes era maior que a de agora, você está SUBINDO
        navbar.style.top = "0";
    } else {
        // Se a posição de agora é maior, você está DESCENDO
        navbar.style.top = "-100px"; // Ajuste esse valor para a altura da sua nav
    }

    ultimaPosicao = posicaoAtual; // Atualiza para a próxima vez que scrollar
}