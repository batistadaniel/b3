// Constantes para as larguras do menu
const MENU_WIDTH_EXPANDED = 220; 
const MENU_WIDTH_COLLAPSED = 60; 

// Variável global para o mapa (garantindo que o invalidateSize funcione)
let map;

/* ========================================= */
/* FUNÇÃO DE ATUALIZAÇÃO DE DATA/HORA */
/* ========================================= */
function atualizarDataHora() {
    const agora = new Date();
    const dias = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

    const diaSemana = dias[agora.getDay()];
    const dia = String(agora.getDate()).padStart(2, "0");
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const ano = agora.getFullYear();

    const horas = String(agora.getHours()).padStart(2, "0");
    const minutos = String(agora.getMinutes()).padStart(2, "0");
    const segundos = String(agora.getSeconds()).padStart(2, "0");

    const dataFormatada = `${diaSemana}, ${dia}/${mes}/${ano}`;
    const horaFormatada = `${horas}:${minutos}:${segundos}`;

    document.getElementById("dataHora").textContent = `${dataFormatada} - ${horaFormatada}`;
}


/* ========================================= */
/* FUNÇÃO DE INICIALIZAÇÃO PRINCIPAL (DOM READY) */
/* ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Inicializa Data/Hora ---
    atualizarDataHora();
    setInterval(atualizarDataHora, 1000);

    // --- Inicializa Mapa (Leaflet) ---
    map = L.map('map').setView([-15.793889, -47.882778], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        zoomControl: false,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);


    // --- Lógica de Manipulação do Menu ---
    const menuItems = document.querySelectorAll('.menu-item:not(.titulo-menu-item)');
    const headerTitle = document.getElementById('headerTitle');
    const menuContainer = document.getElementById('menuContainer');
    const header = document.getElementById('header');
    
    // 1. Configura o estado inicial do Header (Coordenado com CSS)
    header.style.width = `calc(100% - ${MENU_WIDTH_COLLAPSED}px)`;
    header.style.left = `${MENU_WIDTH_COLLAPSED}px`;

    // 2. Inicializa o título do header (deve vir do item ativo inicial)
    const itemMapa = document.querySelector('.menu-item-ativo');
    if (itemMapa) {
        headerTitle.textContent = itemMapa.querySelector('.descricao-item').textContent;
    }

    // 3. Função para sincronizar o Header e o Mapa com o Menu (Hover)
    const syncLayout = (isExpanded) => {
        const newWidth = isExpanded ? MENU_WIDTH_EXPANDED : MENU_WIDTH_COLLAPSED;
        
        // O CSS agora faz a transição, o JS só atualiza o valor final
        header.style.width = `calc(100% - ${newWidth}px)`;
        header.style.left = `${newWidth}px`;
        
        // Aciona o resize do mapa após a transição
        setTimeout(() => {
            map.invalidateSize();
        }, 300); // 300ms = Duração da transição CSS
    };

    // 4. Listeners de clique (atualização de item e título)
    menuItems.forEach(item => {
        item.addEventListener('click', (event) => {
            event.preventDefault(); 
            const clickedItem = event.currentTarget; 

            menuItems.forEach(i => i.classList.remove('menu-item-ativo'));
            clickedItem.classList.add('menu-item-ativo');

            const titleText = clickedItem.querySelector('.descricao-item').textContent;
            headerTitle.textContent = titleText;
        });
    });

    // 5. Listeners de HOVER (Sincronização)
    menuContainer.addEventListener('mouseenter', () => syncLayout(true));
    menuContainer.addEventListener('mouseleave', () => syncLayout(false));
});