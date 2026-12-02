/* ==========================================================================
   NovaWeb Gestão — Lógica da Tela de Login (index.html)
   Validação acessível, persistência de sessão e preenchimento de demonstração.
   ========================================================================== */

(function () {
    "use strict";

    const CHAVE_SESSAO = "novaweb_usuario_autenticado";
    const CHAVE_LEMBRAR = "novaweb_email_lembrado";

    const formLogin = document.getElementById("formLogin");
    const campoEmail = document.getElementById("email");
    const campoSenha = document.getElementById("senha");
    const checkLembrar = document.getElementById("lembrarEmail");
    const erroEmail = document.getElementById("erroEmail");
    const erroSenha = document.getElementById("erroSenha");
    const feedbackLogin = document.getElementById("feedbackLogin");
    const btnAlternarSenha = document.getElementById("btnAlternarSenha");
    const btnPreencherDemo = document.getElementById("btnPreencherDemo");

    const formRecuperar = document.getElementById("formRecuperar");
    const emailRecuperacao = document.getElementById("emailRecuperacao");
    const erroRecuperacao = document.getElementById("erroRecuperacao");
    const retornoRecuperacao = document.getElementById("retornoRecuperacao");

    function validarFormatoEmail(valor) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
    }

    function limparErros() {
        erroEmail.textContent = "";
        erroSenha.textContent = "";
        campoEmail.classList.remove("is-invalid");
        campoSenha.classList.remove("is-invalid");
        feedbackLogin.classList.add("oculto");
        feedbackLogin.classList.remove("feedback-login-erro", "feedback-login-sucesso");
        feedbackLogin.textContent = "";
    }

    function exibirFeedback(tipo, mensagem) {
        feedbackLogin.textContent = mensagem;
        feedbackLogin.classList.remove("oculto", "feedback-login-erro", "feedback-login-sucesso");
        feedbackLogin.classList.add(
            tipo === "sucesso" ? "feedback-login-sucesso" : "feedback-login-erro"
        );
    }

    function formatarNomePeloEmail(email) {
        const prefixo = email.split("@")[0].replace(/[._-]+/g, " ").trim();
        if (!prefixo) {
            return "Colaborador NovaWeb";
        }
        return prefixo
            .split(" ")
            .map(function (parte) {
                return parte.charAt(0).toUpperCase() + parte.slice(1).toLowerCase();
            })
            .join(" ");
    }

    // Restaura e-mail salvo caso o usuário tenha marcado "Lembrar meu e-mail"
    const emailSalvo = localStorage.getItem(CHAVE_LEMBRAR);
    if (emailSalvo) {
        campoEmail.value = emailSalvo;
        checkLembrar.checked = true;
    }

    // Botão mostrar/ocultar senha
    btnAlternarSenha.addEventListener("click", function () {
        const estaOculta = campoSenha.type === "password";
        campoSenha.type = estaOculta ? "text" : "password";
        btnAlternarSenha.textContent = estaOculta ? "Ocultar" : "Mostrar";
        btnAlternarSenha.setAttribute("aria-pressed", String(estaOculta));
    });

    // Botão para preencher rapidamente as credenciais de demonstração
    btnPreencherDemo.addEventListener("click", function () {
        limparErros();
        campoEmail.value = "emerson.amin@novaweb.com.br";
        campoSenha.value = "novaweb2026";
        checkLembrar.checked = true;
        campoEmail.focus();
    });

    // Limpa estado inválido ao digitar
    campoEmail.addEventListener("input", function () {
        erroEmail.textContent = "";
        campoEmail.classList.remove("is-invalid");
    });

    campoSenha.addEventListener("input", function () {
        erroSenha.textContent = "";
        campoSenha.classList.remove("is-invalid");
    });

    // Submissão do formulário de login
    formLogin.addEventListener("submit", function (evento) {
        evento.preventDefault();
        limparErros();

        const email = campoEmail.value.trim();
        const senha = campoSenha.value;
        let valido = true;

        if (!email) {
            erroEmail.textContent = "Informe o seu e-mail corporativo.";
            campoEmail.classList.add("is-invalid");
            valido = false;
        } else if (!validarFormatoEmail(email)) {
            erroEmail.textContent = "Digite um endereço de e-mail válido (ex.: nome@novaweb.com.br).";
            campoEmail.classList.add("is-invalid");
            valido = false;
        }

        if (!senha) {
            erroSenha.textContent = "Informe a sua senha de acesso.";
            campoSenha.classList.add("is-invalid");
            valido = false;
        } else if (senha.length < 6) {
            erroSenha.textContent = "A senha deve conter no mínimo 6 caracteres.";
            campoSenha.classList.add("is-invalid");
            valido = false;
        }

        if (!valido) {
            exibirFeedback("erro", "Verifique os campos destacados antes de continuar.");
            return;
        }

        if (checkLembrar.checked) {
            localStorage.setItem(CHAVE_LEMBRAR, email);
        } else {
            localStorage.removeItem(CHAVE_LEMBRAR);
        }

        const agora = new Date();
        const dataFormatada = agora.toLocaleDateString("pt-BR") + " às " +
            agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

        const usuarioPadrao = email.toLowerCase() === "emerson.amin@novaweb.com.br";
        const dadosSessao = {
            nome: usuarioPadrao ? "Emerson Martin Amin Junior" : formatarNomePeloEmail(email),
            cargo: usuarioPadrao ? "Desenvolvedor Web Júnior" : "Analista de Operações",
            matricula: usuarioPadrao ? "NW-2026-041" : "NW-2026-108",
            departamento: usuarioPadrao ? "Tecnologia & Sistemas" : "Operações Internas",
            email: email,
            unidade: "Olímpia / SP",
            telefone: "(17) 99123-4567",
            bio: "Responsável pela informatização dos processos internos e manutenção do portal corporativo da NovaWeb Studio.",
            ultimoAcesso: dataFormatada
        };

        localStorage.setItem(CHAVE_SESSAO, JSON.stringify(dadosSessao));
        exibirFeedback("sucesso", "Autenticação realizada com sucesso! Redirecionando para o seu perfil...");

        setTimeout(function () {
            window.location.href = "perfil.html";
        }, 450);
    });

    // Simulação de recuperação de senha
    formRecuperar.addEventListener("submit", function (evento) {
        evento.preventDefault();
        erroRecuperacao.textContent = "";
        retornoRecuperacao.classList.add("oculto");

        const emailRec = emailRecuperacao.value.trim();
        if (!validarFormatoEmail(emailRec)) {
            erroRecuperacao.textContent = "Informe um e-mail corporativo válido.";
            emailRecuperacao.focus();
            return;
        }

        retornoRecuperacao.textContent =
            "Instruções de redefinição enviadas para " + emailRec + " (simulação).";
        retornoRecuperacao.classList.remove("oculto");
    });
})();
