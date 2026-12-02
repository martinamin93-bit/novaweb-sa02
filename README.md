# NovaWeb Gestão Interna — Situação de Aprendizagem 02

Protótipo funcional de sistema web corporativo desenvolvido para a **Situação de Aprendizagem 02** da disciplina **Desenvolvimento Web I** (Curso de Desenvolvimento de Software Multiplataforma — Fatec Olímpia).

- **Aluno:** Emerson Martin Amin Junior
- **Contextualização:** Primeiro módulo do sistema interno desenvolvido pela **NovaWeb Studio** para informatização dos processos internos de um cliente corporativo.
- **Visualização online (GitHub Pages):** https://martinamin93-bit.github.io/novaweb-sa02/

---

## Funcionalidades implementadas

1. **Tela de Login (`index.html`)**
   - Formulário de autenticação com campos de e-mail corporativo e senha, opção para mostrar/ocultar senha e caixa *"Lembrar meu e-mail"*.
   - Validação acessível em JavaScript (`js/login.js`) com mensagens específicas por campo, `aria-live` e feedback visual.
   - Modal informativo de recuperação de senha e botão de preenchimento rápido das credenciais de demonstração.
   - Persistência da sessão do usuário em `localStorage` e redirecionamento para a tela de perfil.

2. **Tela de Perfil do Usuário (`perfil.html`)**
   - Exibição dos dados do usuário autenticado: avatar otimizado em WebP, nome, cargo, matrícula, departamento, e-mail, telefone interno, unidade, último acesso e resumo profissional.
   - Modal funcional para edição e atualização dos dados cadastrais do perfil em tempo real.
   - Navegação responsiva superior com botão **Sair** para encerrar a sessão e retornar à tela de login.

3. **Área de Consulta com Tabela de Dados e Campo de Pesquisa (`perfil.html`)**
   - Indicadores resumidos no topo (Total de ativos, Ativos, Em manutenção e Pendentes).
   - Tabela responsiva (`table-responsive`) contendo 12 registros iniciais de equipamentos e ativos internos.
   - **Campo de pesquisa em tempo real** (filtro visual instantâneo que busca por código, equipamento, categoria, setor, responsável ou status, ignorando acentos e maiúsculas/minúsculas).
   - Filtros combinados por **Categoria** e **Status**, botão **Limpar**, contador dinâmico de resultados, modal de detalhes por registro e modal para cadastro de novos itens.

---

## Protótipo gráfico (planejamento prévio)

Antes da codificação em HTML e CSS, foram elaborados os protótipos das telas (desktop e mobile) e o guia de identidade visual (paleta de cores, tipografia e hierarquia de componentes), disponíveis na pasta [`prototipo/`](prototipo/):

### 1. Tela de Login (Desktop)
![Protótipo Tela de Login](prototipo/01-prototipo-login.png)

### 2. Tela de Perfil e Área de Consulta (Desktop)
![Protótipo Tela de Perfil e Consulta](prototipo/02-prototipo-perfil-consulta.png)

### 3. Versão Mobile e Guia Visual (Design System)
![Protótipo Mobile e Guia Visual](prototipo/03-prototipo-mobile.png)

---

## Otimização de imagens para Web

Todas as imagens foram tratadas e convertidas para formatos modernos e leves (**WebP** para fotografias/ilustrações e **SVG** vetorial para o logotipo), reduzindo significativamente o tempo de carregamento em desktop e dispositivos móveis:

| Arquivo | Uso na interface | Formato / Dimensão final | Tamanho original | Tamanho otimizado | Redução |
|---|---|---|---:|---:|---:|
| `img/banner-login.webp` | Painel institucional da tela de login | WebP · 800 × 600 px | 681,6 KB | **34,3 KB** | **-95,0%** |
| `img/avatar-usuario.webp` | Foto do perfil do usuário | WebP · 256 × 256 px | 608,7 KB | **4,8 KB** | **-99,2%** |
| `img/logo-novaweb.svg` | Logotipo principal (fundo claro) | SVG vetorial | — | **0,8 KB** | Vetorial |
| `img/logo-novaweb-branco.svg` | Logotipo na barra escura e login | SVG vetorial | — | **0,8 KB** | Vetorial |

---

## Justificativas técnicas das escolhas

- **CSS 100% externo (`css/estilo.css`) + Bootstrap 5.3:** nenhuma folha de estilo embutida (`<style>`) nem atributos `style="..."` inline foram usados nos arquivos HTML. O Bootstrap fornece o grid responsivo, navbar colapsável, modais e `table-responsive`, enquanto o `css/estilo.css` define a identidade visual consistente com variáveis CSS (`:root`).
- **Acessibilidade e usabilidade em formulários:** todos os inputs possuem `<label for="...">` associado, `placeholder`, `autocomplete`, `aria-describedby`, `aria-live="polite"` para mensagens de erro e destaque de foco via `:focus-visible`.
- **Segurança na renderização DOM:** os dados da tabela e do modal de detalhes são montados com `document.createElement` e `textContent` (evitando injeção de HTML via `innerHTML`).
- **Organização em pastas:** separação clara entre páginas HTML na raiz, estilos em `css/`, scripts em `js/`, imagens otimizadas em `img/` e protótipos em `prototipo/`.

---

## Estrutura de pastas

```text
novaweb-sa02/
├── index.html                          # Tela de Login
├── perfil.html                         # Tela de Perfil + Tabela de Consulta com Pesquisa
├── css/
│   └── estilo.css                      # Folha de estilo externa exclusiva
├── js/
│   ├── login.js                        # Validação e autenticação da tela de login
│   └── perfil.js                       # Perfil do usuário, tabela e filtro visual
├── img/
│   ├── avatar-usuario.webp             # Avatar otimizado (4,8 KB)
│   ├── banner-login.webp               # Banner corporativo otimizado (34,3 KB)
│   ├── logo-novaweb.svg                # Logotipo vetorial
│   └── logo-novaweb-branco.svg         # Logotipo vetorial (versão clara)
├── prototipo/
│   ├── 01-prototipo-login.png          # Protótipo gráfico da tela de login
│   ├── 02-prototipo-perfil-consulta.png# Protótipo gráfico do perfil e tabela
│   └── 03-prototipo-mobile.png         # Protótipo mobile e guia visual
└── README.md                           # Documentação do projeto
```

---

## Como abrir e testar

1. Clone ou baixe o repositório.
2. Abra o arquivo `index.html` em qualquer navegador moderno.
3. Clique em **"Preencher credenciais de teste"** (ou digite `emerson.amin@novaweb.com.br` e senha `novaweb2026`) e clique em **Entrar no sistema**.
4. Na tela de perfil (`perfil.html`), teste a edição do perfil, o campo de pesquisa em tempo real, os filtros por categoria/status, a visualização de detalhes e o cadastro de um novo registro.
