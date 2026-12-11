// Mapeamento de cada dia para a sua respectiva foto de cachorrinho
const fotosPorDia = {
    "inicio": "cachorrinho.png",     // Foto da Visão Geral
    "segunda": "dog-segunda.png",   // Foto de segunda-feira
    "terca": "dog-terca.png",       // Foto de terça-feira
    "quarta": "dog-quarta.png",     // Foto de quarta-feira
    "quinta": "dog-quinta.png",     // Foto de quinta-feira
    "sexta": "dog-sexta.png",       // Foto de sexta-feira
    "sabado": "dog-sabado.png",     // Foto de sábado
    "domingo": "dog-domingo.png"    // Foto de domingo
};

// Mapeamento dos nomes dos dias para a exibição na interface
const dias = {
    segunda: "Segunda-feira",
    terca: "Terça-feira",
    quarta: "Quarta-feira",
    quinta: "Quinta-feira",
    sexta: "Sexta-feira",
    sabado: "Sábado",
    domingo: "Domingo"
};

const rotinaInicial = {
    segunda: [
        { horario: "07:25", atividade: "Trabalho" },
        { horario: "17:00", atividade: "Academia" },
        { horario: "19:10", atividade: "Faculdade" }
    ],
    terca: [
        { horario: "07:25", atividade: "Trabalho" },
        { horario: "19:10", atividade: "Faculdade" }
    ],
    quarta: [
        { horario: "07:25", atividade: "Trabalho" },
        { horario: "17:00", atividade: "Academia" },
        { horario: "19:10", atividade: "Faculdade" }
    ],
    quinta: [
        { horario: "07:25", atividade: "Trabalho" },
        { horario: "19:10", atividade: "Faculdade" }
    ],
    sexta: [
        { horario: "07:25", atividade: "Trabalho" },
        { horario: "17:00", atividade: "Academia" },
        { horario: "19:10", atividade: "Faculdade" }
    ],
    sabado: [
        { horario: "09:00", atividade: "Organizar a rotina" },
        { horario: "10:00", atividade: "Academia" }
    ],
    domingo: [
        { horario: "09:00", atividade: "Estudar programação e Java" },
        { horario: "10:30", atividade: "Estudar banco de dados" },
        { horario: "14:00", atividade: "Revisar atividades da faculdade" }
    ]
};

function copiarRotina(rotina) {
    return JSON.parse(JSON.stringify(rotina));
}

function carregarRotina() {
    try {
        const salva = localStorage.getItem("meuPlanner");
        if (salva) {
            const dados = JSON.parse(salva);
            if (Object.keys(dias).every(dia => Array.isArray(dados[dia]))) {
                return dados;
            }
        }
    } catch (erro) {
        console.warn("Não foi possível carregar a rotina salva.");
    }
    return copiarRotina(rotinaInicial);
}

let rotina = carregarRotina();
let diaAtual = "inicio";

const botoesMenu = document.querySelectorAll(".nav-btn[data-dia]");
const tituloPagina = document.getElementById("tituloPagina");
const descricaoPagina = document.getElementById("descricaoPagina");
const totalAtividades = document.getElementById("totalAtividades");
const paginaInicio = document.getElementById("paginaInicio");
const paginaDia = document.getElementById("paginaDia");
const agendaSemana = document.getElementById("agendaSemana");
const listaAtividades = document.getElementById("listaAtividades");
const adicionarAtividade = document.getElementById("adicionarAtividade");
const imagemTopo = document.getElementById("imagemTopo");

function salvarRotina() {
    localStorage.setItem("meuPlanner", JSON.stringify(rotina));
    atualizarTotal();
    renderizarAgenda();
}

function atualizarTotal() {
    const total = Object.values(rotina).reduce((soma, atividades) => soma + atividades.length, 0);
    totalAtividades.textContent = `${total} atividades planejadas nesta semana.`;
}

function abrirPagina(dia) {
    diaAtual = dia;

    botoesMenu.forEach(botao => {
        botao.classList.toggle("ativo", botao.dataset.dia === dia);
    });

    const estaNaInicio = dia === "inicio";

    paginaInicio.hidden = !estaNaInicio;
    paginaDia.hidden = estaNaInicio;

    // Atualiza a imagem do topo automaticamente com base no dia selecionado
    if (imagemTopo && fotosPorDia[dia]) {
        imagemTopo.src = fotosPorDia[dia];
    }

    if (estaNaInicio) {
        tituloPagina.textContent = "Minha semana";
        descricaoPagina.textContent = "Veja todos os seus compromissos em um só lugar.";
    } else {
        tituloPagina.textContent = dias[dia];
        descricaoPagina.textContent = "Organize e edite seus horários deste dia.";
        renderizarEditor();
    }
}

function renderizarAgenda() {
    agendaSemana.innerHTML = "";

    Object.entries(dias).forEach(([dia, nomeDia]) => {
        const cartao = document.createElement("article");
        cartao.className = "cartao-dia";

        const titulo = document.createElement("h3");
        titulo.textContent = nomeDia;

        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.type = "button";
        botaoEditar.addEventListener("click", () => abrirPagina(dia));

        titulo.appendChild(botaoEditar);
        cartao.appendChild(titulo);

        const atividades = [...rotina[dia]].sort((a, b) => a.horario.localeCompare(b.horario));

        if (atividades.length === 0) {
            const mensagem = document.createElement("p");
            mensagem.className = "vazio";
            mensagem.textContent = "Nenhuma atividade planejada.";
            cartao.appendChild(mensagem);
        }

        atividades.forEach(item => {
            const linha = document.createElement("div");
            linha.className = "evento";

            const horario = document.createElement("span");
            horario.className = "horario";
            horario.textContent = item.horario || "--:--";

            const nome = document.createElement("span");
            nome.className = "nome-evento";
            nome.textContent = item.atividade || "Nova atividade";

            linha.append(horario, nome);
            cartao.appendChild(linha);
        });

        agendaSemana.appendChild(cartao);
    });
}

function renderizarEditor() {
    listaAtividades.innerHTML = "";

    rotina[diaAtual].forEach((item, indice) => {
        const linha = document.createElement("div");
        linha.className = "linha-atividade";

        const campoHorario = document.createElement("input");
        campoHorario.type = "time";
        campoHorario.value = item.horario;
        campoHorario.setAttribute("aria-label", "Horário");

        const campoAtividade = document.createElement("input");
        campoAtividade.type = "text";
        campoAtividade.value = item.atividade;
        campoAtividade.placeholder = "Nome da atividade";
        campoAtividade.setAttribute("aria-label", "Atividade");

        const botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.className = "botao-excluir";
        botaoExcluir.textContent = "Excluir";

        campoHorario.addEventListener("change", () => {
            rotina[diaAtual][indice].horario = campoHorario.value;
            salvarRotina();
        });

        campoAtividade.addEventListener("change", () => {
            rotina[diaAtual][indice].atividade = campoAtividade.value.trim();
            salvarRotina();
        });

        botaoExcluir.addEventListener("click", () => {
            rotina[diaAtual].splice(indice, 1);
            salvarRotina();
            renderizarEditor();
        });

        linha.append(campoHorario, campoAtividade, botaoExcluir);
        listaAtividades.appendChild(linha);
    });
}

adicionarAtividade.addEventListener("click", () => {
    rotina[diaAtual].push({
        horario: "12:00",
        atividade: ""
    });

    salvarRotina();
    renderizarEditor();

    const campos = listaAtividades.querySelectorAll('input[type="text"]');
    if (campos.length > 0) {
        campos[campos.length - 1].focus();
    }
});

botoesMenu.forEach(botao => {
    botao.addEventListener("click", () => {
        abrirPagina(botao.dataset.dia);
    });
});

atualizarTotal();
renderizarAgenda();
abrirPagina("inicio");
// Funcionalidade do Modo Escuro

const btnModoEscuro = document.getElementById("btnModoEscuro");

// Recupera a preferência salva
function aplicarTema(escuro) {
    document.body.classList.toggle("dark-mode", escuro);

    if (escuro) {
        btnModoEscuro.innerHTML = "<span>☼</span> ";
        localStorage.setItem("modoEscuro", "ativo");
    } else {
        btnModoEscuro.innerHTML = "<span>☾</span> ";
        localStorage.setItem("modoEscuro", "inativo");
    }
}

// Aplica o tema salvo ao abrir a página
if (btnModoEscuro) {
    aplicarTema(localStorage.getItem("modoEscuro") === "ativo");

    btnModoEscuro.addEventListener("click", () => {
        const estaEscuro =
            document.body.classList.contains("dark-mode");

        aplicarTema(!estaEscuro);
    });
}
