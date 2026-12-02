/* ==========================================================================
   NovaWeb Gestão — Lógica do Perfil e Área de Consulta (perfil.html)
   Carrega sessão do usuário, edita perfil, renderiza tabela e aplica filtros.
   ========================================================================== */

(function () {
    "use strict";

    const CHAVE_SESSAO = "novaweb_usuario_autenticado";
    const CHAVE_ATIVOS = "novaweb_ativos_internos";

    const USUARIO_PADRAO = {
        nome: "Emerson Martin Amin Junior",
        cargo: "Desenvolvedor Web Júnior",
        matricula: "NW-2026-041",
        departamento: "Tecnologia & Sistemas",
        email: "emerson.amin@novaweb.com.br",
        unidade: "Olímpia / SP",
        telefone: "(17) 99123-4567",
        bio: "Responsável pela informatização dos processos internos e manutenção do portal corporativo da NovaWeb Studio.",
        ultimoAcesso: new Date().toLocaleDateString("pt-BR")
    };

    const ATIVOS_INICIAIS = [
        {
            codigo: "NW-001",
            item: "Notebook Dell Latitude 5440",
            categoria: "Informática",
            setor: "Desenvolvimento",
            responsavel: "Emerson Martin Amin",
            status: "Ativo",
            aquisicao: "15/02/2026",
            observacao: "Equipamento principal de desenvolvimento front-end com 16 GB RAM e SSD 512 GB."
        },
        {
            codigo: "NW-002",
            item: "Monitor LG UltraWide 29\"",
            categoria: "Periféricos",
            setor: "Design UI/UX",
            responsavel: "Camila Ferreira",
            status: "Ativo",
            aquisicao: "20/02/2026",
            observacao: "Utilizado para prototipação de telas no Figma e revisão de layouts."
        },
        {
            codigo: "NW-003",
            item: "Impressora Multifuncional HP Laser",
            categoria: "Escritório",
            setor: "Administrativo",
            responsavel: "Lucas Andrade",
            status: "Manutenção",
            aquisicao: "10/11/2025",
            observacao: "Em revisão preventiva do fusor e troca de toner prevista para esta semana."
        },
        {
            codigo: "NW-004",
            item: "Roteador Corporativo Ubiquiti UniFi",
            categoria: "Redes",
            setor: "Infraestrutura",
            responsavel: "Rafael Oliveira",
            status: "Ativo",
            aquisicao: "05/01/2026",
            observacao: "Ponto de acesso principal da rede interna Wi-Fi corporativa."
        },
        {
            codigo: "NW-005",
            item: "Projetor Epson Full HD 3600 Lumens",
            categoria: "Audiovisual",
            setor: "Sala de Reuniões",
            responsavel: "Fernanda Costa",
            status: "Pendente",
            aquisicao: "18/08/2025",
            observacao: "Aguardando instalação de suporte fixo no teto da sala de reuniões 02."
        },
        {
            codigo: "NW-006",
            item: "Nobreak APC Smart-UPS 1500VA",
            categoria: "Energia",
            setor: "Servidor Local",
            responsavel: "Rafael Oliveira",
            status: "Ativo",
            aquisicao: "12/01/2026",
            observacao: "Proteção elétrica contínua para rack de rede e servidor de testes."
        },
        {
            codigo: "NW-007",
            item: "Workstation Lenovo ThinkStation",
            categoria: "Informática",
            setor: "Desenvolvimento",
            responsavel: "Gabriel Souza",
            status: "Ativo",
            aquisicao: "03/03/2026",
            observacao: "Estação dedicada a testes de desempenho e compilação de projetos."
        },
        {
            codigo: "NW-008",
            item: "Headset Logitech Zone Vibe",
            categoria: "Periféricos",
            setor: "Atendimento",
            responsavel: "Mariana Silva",
            status: "Manutenção",
            aquisicao: "22/04/2026",
            observacao: "Substituição de almofada auricular e teste de microfone."
        },
        {
            codigo: "NW-009",
            item: "Switch Gerenciável 24 Portas TP-Link",
            categoria: "Redes",
            setor: "Infraestrutura",
            responsavel: "Rafael Oliveira",
            status: "Ativo",
            aquisicao: "09/01/2026",
            observacao: "Interligação cabeada das estações de trabalho da sede."
        },
        {
            codigo: "NW-010",
            item: "Webcam Logitech Brio 4K",
            categoria: "Audiovisual",
            setor: "Diretoria",
            responsavel: "Carlos Eduardo",
            status: "Ativo",
            aquisicao: "14/05/2026",
            observacao: "Utilizada em reuniões de aprovação de protótipos com clientes."
        },
        {
            codigo: "NW-011",
            item: "Scanner de Mesa Epson WorkForce",
            categoria: "Escritório",
            setor: "Financeiro",
            responsavel: "Patrícia Lima",
            status: "Manutenção",
            aquisicao: "27/09/2025",
            observacao: "Calibração do alimentador automático de documentos."
        },
        {
            codigo: "NW-012",
            item: "Tablet Samsung Galaxy Tab S9",
            categoria: "Informática",
            setor: "Qualidade (QA)",
            responsavel: "Emerson Martin Amin",
            status: "Pendente",
            aquisicao: "01/07/2026",
            observacao: "Aguardando cadastro no inventário mobile para testes de responsividade."
        }
    ];

    function carregarUsuario() {
        try {
            const salvo = localStorage.getItem(CHAVE_SESSAO);
            return salvo ? Object.assign({}, USUARIO_PADRAO, JSON.parse(salvo)) : Object.assign({}, USUARIO_PADRAO);
        } catch (erro) {
            return Object.assign({}, USUARIO_PADRAO);
        }
    }

    function carregarAtivos() {
        try {
            const salvo = localStorage.getItem(CHAVE_ATIVOS);
            return salvo ? JSON.parse(salvo) : ATIVOS_INICIAIS.slice();
        } catch (erro) {
            return ATIVOS_INICIAIS.slice();
        }
    }

    let usuarioAtual = carregarUsuario();
    let ativos = carregarAtivos();

    // Elementos do perfil
    const elNavNome = document.getElementById("navNomeUsuario");
    const elPerfilNome = document.getElementById("tituloPerfil");
    const elPerfilCargo = document.getElementById("perfilCargo");
    const elPerfilMatricula = document.getElementById("perfilMatricula");
    const elPerfilDepartamento = document.getElementById("perfilDepartamento");
    const elPerfilEmail = document.getElementById("perfilEmail");
    const elPerfilTelefone = document.getElementById("perfilTelefone");
    const elPerfilUnidade = document.getElementById("perfilUnidade");
    const elPerfilUltimoAcesso = document.getElementById("perfilUltimoAcesso");
    const elPerfilBio = document.getElementById("perfilBio");

    // Elementos dos KPIs e tabela
    const elKpiTotal = document.getElementById("kpiTotal");
    const elKpiAtivos = document.getElementById("kpiAtivos");
    const elKpiManutencao = document.getElementById("kpiManutencao");
    const elKpiPendentes = document.getElementById("kpiPendentes");
    const campoPesquisa = document.getElementById("campoPesquisa");
    const filtroCategoria = document.getElementById("filtroCategoria");
    const filtroStatus = document.getElementById("filtroStatus");
    const btnLimparFiltros = document.getElementById("btnLimparFiltros");
    const corpoTabela = document.getElementById("corpoTabelaAtivos");
    const estadoVazio = document.getElementById("estadoVazio");
    const contadorResultados = document.getElementById("contadorResultados");
    const corpoModalDetalhes = document.getElementById("corpoModalDetalhes");

    function normalizarTexto(texto) {
        return String(texto || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }

    function classeBadgeStatus(status) {
        if (status === "Ativo") {
            return "badge-status status-ativo";
        }
        if (status === "Manutenção") {
            return "badge-status status-manutencao";
        }
        return "badge-status status-pendente";
    }

    function renderizarPerfil() {
        elNavNome.textContent = usuarioAtual.nome;
        elPerfilNome.textContent = usuarioAtual.nome;
        elPerfilCargo.textContent = usuarioAtual.cargo;
        elPerfilMatricula.textContent = usuarioAtual.matricula;
        elPerfilDepartamento.textContent = usuarioAtual.departamento;
        elPerfilEmail.textContent = usuarioAtual.email;
        elPerfilTelefone.textContent = usuarioAtual.telefone;
        elPerfilUnidade.textContent = usuarioAtual.unidade;
        elPerfilUltimoAcesso.textContent = usuarioAtual.ultimoAcesso;
        elPerfilBio.textContent = usuarioAtual.bio;

        // Preenche campos do modal de edição
        document.getElementById("editNome").value = usuarioAtual.nome;
        document.getElementById("editCargo").value = usuarioAtual.cargo;
        document.getElementById("editDepartamento").value = usuarioAtual.departamento;
        document.getElementById("editTelefone").value = usuarioAtual.telefone;
        document.getElementById("editUnidade").value = usuarioAtual.unidade;
        document.getElementById("editBio").value = usuarioAtual.bio;
    }

    function atualizarKPIs() {
        elKpiTotal.textContent = String(ativos.length);
        elKpiAtivos.textContent = String(ativos.filter(function (a) { return a.status === "Ativo"; }).length);
        elKpiManutencao.textContent = String(ativos.filter(function (a) { return a.status === "Manutenção"; }).length);
        elKpiPendentes.textContent = String(ativos.filter(function (a) { return a.status === "Pendente"; }).length);
    }

    function abrirDetalhes(codigo) {
        const registro = ativos.find(function (a) { return a.codigo === codigo; });
        if (!registro) {
            return;
        }

        corpoModalDetalhes.textContent = "";

        const lista = document.createElement("dl");
        lista.className = "row mb-0";

        const campos = [
            ["Código", registro.codigo],
            ["Equipamento", registro.item],
            ["Categoria", registro.categoria],
            ["Setor", registro.setor],
            ["Responsável", registro.responsavel],
            ["Status", registro.status],
            ["Data de aquisição", registro.aquisicao],
            ["Observações", registro.observacao || "Sem observações registradas."]
        ];

        campos.forEach(function (par) {
            const dt = document.createElement("dt");
            dt.className = "col-sm-4 text-secondary";
            dt.textContent = par[0];

            const dd = document.createElement("dd");
            dd.className = "col-sm-8";
            dd.textContent = par[1];

            lista.appendChild(dt);
            lista.appendChild(dd);
        });

        corpoModalDetalhes.appendChild(lista);

        const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("modalDetalhesAtivo"));
        modal.show();
    }

    function renderizarTabela() {
        const termo = normalizarTexto(campoPesquisa.value);
        const categoriaSelecionada = filtroCategoria.value;
        const statusSelecionado = filtroStatus.value;

        const filtrados = ativos.filter(function (registro) {
            const combinaCategoria = !categoriaSelecionada || registro.categoria === categoriaSelecionada;
            const combinaStatus = !statusSelecionado || registro.status === statusSelecionado;

            if (!combinaCategoria || !combinaStatus) {
                return false;
            }

            if (!termo) {
                return true;
            }

            const textoCompleto = normalizarTexto(
                [
                    registro.codigo,
                    registro.item,
                    registro.categoria,
                    registro.setor,
                    registro.responsavel,
                    registro.status
                ].join(" ")
            );

            return textoCompleto.indexOf(termo) !== -1;
        });

        corpoTabela.textContent = "";

        if (filtrados.length === 0) {
            estadoVazio.classList.remove("oculto");
        } else {
            estadoVazio.classList.add("oculto");

            filtrados.forEach(function (registro) {
                const tr = document.createElement("tr");

                const tdCodigo = document.createElement("td");
                tdCodigo.className = "celula-codigo";
                tdCodigo.textContent = registro.codigo;

                const tdItem = document.createElement("td");
                const spanNome = document.createElement("span");
                spanNome.className = "celula-item-principal";
                spanNome.textContent = registro.item;
                const spanResp = document.createElement("span");
                spanResp.className = "celula-item-sub";
                spanResp.textContent = "Resp.: " + registro.responsavel;
                tdItem.appendChild(spanNome);
                tdItem.appendChild(spanResp);

                const tdCategoria = document.createElement("td");
                tdCategoria.textContent = registro.categoria;

                const tdSetor = document.createElement("td");
                tdSetor.textContent = registro.setor;

                const tdStatus = document.createElement("td");
                const badge = document.createElement("span");
                badge.className = classeBadgeStatus(registro.status);
                badge.textContent = registro.status;
                tdStatus.appendChild(badge);

                const tdAcao = document.createElement("td");
                tdAcao.className = "text-end";
                const btnVer = document.createElement("button");
                btnVer.type = "button";
                btnVer.className = "btn btn-tabela-ver";
                btnVer.textContent = "Ver";
                btnVer.setAttribute("aria-label", "Ver detalhes de " + registro.item);
                btnVer.addEventListener("click", function () {
                    abrirDetalhes(registro.codigo);
                });
                tdAcao.appendChild(btnVer);

                tr.appendChild(tdCodigo);
                tr.appendChild(tdItem);
                tr.appendChild(tdCategoria);
                tr.appendChild(tdSetor);
                tr.appendChild(tdStatus);
                tr.appendChild(tdAcao);

                corpoTabela.appendChild(tr);
            });
        }

        contadorResultados.textContent =
            "Exibindo " + filtrados.length + " de " + ativos.length + " registros";
    }

    // Eventos de pesquisa e filtro em tempo real
    campoPesquisa.addEventListener("input", renderizarTabela);
    filtroCategoria.addEventListener("change", renderizarTabela);
    filtroStatus.addEventListener("change", renderizarTabela);

    document.getElementById("formFiltros").addEventListener("submit", function (evento) {
        evento.preventDefault();
        renderizarTabela();
    });

    btnLimparFiltros.addEventListener("click", function () {
        campoPesquisa.value = "";
        filtroCategoria.value = "";
        filtroStatus.value = "";
        renderizarTabela();
        campoPesquisa.focus();
    });

    // Edição de dados do perfil
    document.getElementById("formEditarPerfil").addEventListener("submit", function (evento) {
        evento.preventDefault();

        const novoNome = document.getElementById("editNome").value.trim();
        const erroEditNome = document.getElementById("erroEditNome");
        erroEditNome.textContent = "";

        if (novoNome.length < 3) {
            erroEditNome.textContent = "Informe um nome completo com pelo menos 3 caracteres.";
            return;
        }

        usuarioAtual.nome = novoNome;
        usuarioAtual.cargo = document.getElementById("editCargo").value.trim() || usuarioAtual.cargo;
        usuarioAtual.departamento = document.getElementById("editDepartamento").value.trim() || usuarioAtual.departamento;
        usuarioAtual.telefone = document.getElementById("editTelefone").value.trim() || usuarioAtual.telefone;
        usuarioAtual.unidade = document.getElementById("editUnidade").value.trim() || usuarioAtual.unidade;
        usuarioAtual.bio = document.getElementById("editBio").value.trim() || usuarioAtual.bio;

        localStorage.setItem(CHAVE_SESSAO, JSON.stringify(usuarioAtual));
        renderizarPerfil();

        const modal = bootstrap.Modal.getInstance(document.getElementById("modalEditarPerfil"));
        if (modal) {
            modal.hide();
        }
    });

    // Cadastro de novo ativo na tabela
    document.getElementById("formNovoAtivo").addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nomeItem = document.getElementById("novoNome").value.trim();
        const erroNovoNome = document.getElementById("erroNovoNome");
        erroNovoNome.textContent = "";

        if (nomeItem.length < 3) {
            erroNovoNome.textContent = "Informe o nome do equipamento ou item.";
            return;
        }

        const proximoNumero = String(ativos.length + 1).padStart(3, "0");
        const novoRegistro = {
            codigo: "NW-" + proximoNumero,
            item: nomeItem,
            categoria: document.getElementById("novoCategoria").value,
            setor: document.getElementById("novoSetor").value.trim() || "Geral",
            responsavel: document.getElementById("novoResponsavel").value.trim() || usuarioAtual.nome,
            status: document.getElementById("novoStatus").value,
            aquisicao: new Date().toLocaleDateString("pt-BR"),
            observacao: document.getElementById("novoObs").value.trim() || "Item cadastrado pelo portal interno."
        };

        ativos.unshift(novoRegistro);
        localStorage.setItem(CHAVE_ATIVOS, JSON.stringify(ativos));

        atualizarKPIs();
        renderizarTabela();
        evento.target.reset();

        const modal = bootstrap.Modal.getInstance(document.getElementById("modalNovoAtivo"));
        if (modal) {
            modal.hide();
        }
    });

    // Encerrar sessão e voltar ao login
    document.getElementById("btnSair").addEventListener("click", function () {
        localStorage.removeItem(CHAVE_SESSAO);
        window.location.href = "index.html";
    });

    // Inicialização da tela
    renderizarPerfil();
    atualizarKPIs();
    renderizarTabela();
})();
