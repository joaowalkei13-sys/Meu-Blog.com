document.addEventListener("DOMContentLoaded", () => {
    const fileItems = document.querySelectorAll(".file-item");
    const fileContents = document.querySelectorAll(".file-content");
    const lineNumbersContainer = document.getElementById("line-numbers");
    const currentTabTitle = document.getElementById("current-tab-title");
    const fileTypeLabel = document.getElementById("file-type-label");
    const horaElement = document.getElementById("hora");

    // 1. Gerador automático e dinâmico de linhas baseado no arquivo aberto
    function updateLineNumbers() {
        const activeContent = document.querySelector(".file-content.active");
        if (!activeContent) return;
        
        // Conta a quantidade de elementos com a classe '.code-line' dentro do arquivo ativo
        const lineCount = activeContent.querySelectorAll(".code-line").length;
        
        let numbersHtml = "";
        for (let i = 1; i <= lineCount; i++) {
            numbersHtml += `${i}<br>`;
        }
        lineNumbersContainer.innerHTML = numbersHtml;
    }

    // 2. Sistema de gerenciamento e alternância de abas/arquivos
    fileItems.forEach(item => {
        item.addEventListener("click", () => {
            // Remove as classes ativas de todos os itens e conteúdos
            fileItems.forEach(i => i.classList.remove("active"));
            fileContents.forEach(c => c.classList.remove("active"));

            // Adiciona a classe ativa ao item clicado
            item.classList.add("active");
            const targetId = item.getAttribute("data-target");
            document.getElementById(targetId).classList.add("active");

            // Limpa os ícones para atualizar apenas o texto do título da aba atual
            currentTabTitle.textContent = item.textContent.replace(/[^\w\.\-\{\}\[\]\s_]/g, '').trim();
            
            // Atualiza o tipo de arquivo na barra de status inferior
            fileTypeLabel.textContent = item.getAttribute("data-type");

            // Recalcula as linhas do novo arquivo aberto
            updateLineNumbers();
        });
    });

    // 3. Relógio em tempo real da barra de status (padrão HH:MM:SS)
    function updateClock() {
        const agora = new Date();
        const horas = String(agora.getHours()).padStart(2, '0');
        const minutos = String(agora.getMinutes()).padStart(2, '0');
        const segundos = String(agora.getSeconds()).padStart(2, '0');
        horaElement.textContent = `${horas}:${minutos}:${segundos}`;
    }

    // Inicialização das funções ao carregar a página
    setInterval(updateClock, 1000);
    updateClock();
    updateLineNumbers();
});