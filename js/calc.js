const Calc = {
  qualificadores: {
    natureza: ['Culpa Leve', 'Culpa Média', 'Culpa Grave'],
    gravidade: ['Baixa', 'Média', 'Alta'],
    dano: ['Leve', 'Médio', 'Grave']
  },
  enquadramentos: [
    { descricao: "Lei nº 94/79, Art. 167, I - assiduidade;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, II - pontualidade;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, III - urbanidade;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, IV - discrição;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, V - lealdade e respeito às instituições constitucionais e administrativas a que servir;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, VI - observância das normas legais e regulamentares;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, VII - obediência às ordens superiores, exceto quando manifestadamente ilegais;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, VIII - levar ao conhecimento de autoridade superior irregularidade de que tiver ciência em razão do cargo ou função;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, IX - zelar pela economia e conservação do material que lhe for confiado;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, X - providenciar para que esteja sempre atualizado o seu assentamento individual, bem como sua declaração de família;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, XI - atender prontamente às requisições para defesa da fazenda pública;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 167, XII - submeter-se à inspeção médica determinada por autoridade competente.", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, I - exercer cumulativamente dois ou mais cargos ou funções públicas, salvo as exceções previstas em lei;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, II - referir-se de modo depreciativo em informação, parecer ou despacho, às autoridades e a atos da Administração Pública, podendo, porém, em trabalho assinado, criticá-lo do ponto de vista doutrinário ou de organização de serviço;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, III - retirar, modificar ou substituir livro ou documento de órgão municipal, com o fim de criar direito ou obrigação, ou de alterar a verdade dos fatos, bem como apresentar documento falso com a mesma finalidade;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, IV - valer-se do cargo ou função, para lograr proveito pessoal em detrimento da dignidade da função pública;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, V - coagir subordinados com o objetivo de natureza político-partidária;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, VI - participar, sem a devida autorização, de diretoria, gerência, administração, conselho técnico ou administrativo, de empresa ou sociedade: a) contratante, permissionária ou concessionária de serviço público; b) fornecedora de equipamento ou material de qualquer órgão do Município; c) de consultoria técnica que execute projetos e estudos, inclusive de viabilidade para órgãos públicos.", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, VII - praticar a usura em qualquer de suas formas, no âmbito do serviço público;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, VIII - exigir, solicitar ou receber propinas, comissões ou vantagens de qualquer espécie em razão do cargo ou função, ou aceitar promessa de tais vantagens;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, IX - revelar fato ou informação de natureza sigilosa de que tenha ciência em razão de cargo ou função, salvo quando se tratar de depoimento em processo judicial, policial ou administrativo disciplinar;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, X - cometer a pessoa estranha ao serviço do Município, salvo nos casos previstos em lei, o desempenho de encargo que lhe competir ou a seus subordinados;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, XI - censurar pela imprensa ou por qualquer outro órgão de divulgação pública, as autoridades constituídas, podendo, porém, fazê-lo em trabalhos assinados, apreciando atos dessas autoridades, sob o ponto de vista doutrinário, com ânimo construtivo;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, XII - dedicar-se nos locais e horas de trabalho a atividades estranhas ao serviço;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, XIII - deixar de comparecer ao trabalho sem causas justificadas;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, XIV - deixar de prestar declaração em processo administrativo disciplinar, quando regulamentado;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, XV - empregar material ou qualquer bem do Município em serviço particular;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 168, XVI - retirar objetos de órgãos municipais, salvo quando autorizado por superior hierárquico e desde que para utilização em serviço da repartição;", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 172 - A responsabilidade administrativa resulta de atos praticados ou omissões ocorridas no desempenho do cargo ou função.", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 176, Caberá a pena de advertência, a ser aplicada verbalmente, em caso de negligência.", pena: "Advertência" },
    { descricao: "Lei nº 94/79, Art. 177, Caberá a pena de repreensão, a ser aplicada por escrito em casos de desobediência ou falta de cumprimento dos deveres, bem como de reincidência de transgressão punível com pena de advertência.", pena: "Repreensão" },
    { descricao: "Lei nº 94/79, Art. 178 - I, falta grave;", pena: "Suspensão" },
    { descricao: "Lei nº 94/79, Art. 178 - II, desrespeito a proibição que, pela sua natureza, não ensejar a pena de demissão;", pena: "Suspensão" },
    { descricao: "Lei nº 94/79, Art. 178 - III, reincidência em falta já punida com repreensão.", pena: "Suspensão" },
    { descricao: "Lei nº 94/79, Art. 179, I - falta relacionada ao artigo 168, quando de natureza grave e comprovada má-fé;", pena: "Demissão" },
    { descricao: "Lei nº 94/79, Art. 179, II - incontinência pública e escandalosa, patrocínio de jogos proibidos e comércio ilegal de bebidas e substâncias de que resulte dependência física ou psíquica, no recinto do serviço;", pena: "Demissão" },
    { descricao: "Lei nº 94/79, Art. 179, III - insubordinação grave em serviço;", pena: "Demissão" },
    { descricao: "Lei nº 94/79, Art. 179, IV - ofensa física grave em serviço contra funcionário ou particular, salvo em legítima defesa;", pena: "Demissão" },
    { descricao: "Lei nº 94/79, Art. 179, V - não atendimento dos requisitos do estágio probatório;", pena: "Demissão" },
    { descricao: "Lei nº 94/79, Art. 179, VI - abandono de cargo.", pena: "Demissão" },
    { descricao: "Decreto Rio - 44.745/2018, Art. 42, I - recusar-se a fornecer informação requerida nos termos deste Decreto, retardar deliberadamente o seu fornecimento ou fornecê-la intencionalmente de forma incorreta, incompleta ou imprecisa;", pena: "Repreensão" },
    { descricao: "Decreto Rio - 44.745/2018, Art. 42, II - utilizar indevidamente, subtrair, destruir, inutilizar, desfigurar, alterar ou ocultar, total ou parcialmente, informação que se encontre sob a guarda, a que tenha acesso ou sobre que tenha conhecimento em razão do exercício das atribuições de cargos, emprego ou função pública;", pena: "Repreensão" },
    { descricao: "Decreto Rio - 44.745/2018, Art. 42, III - agir com dolo ou má-fé na análise dos pedidos de acesso à informação;", pena: "Repreensão" },
    { descricao: "Decreto Rio - 44.745/2018, Art. 42, IV - divulgar, permitir a divulgação, acessar ou permitir acesso indevido à informação classificada em grau de sigilo ou a informação pessoal;", pena: "Repreensão" },
    { descricao: "Decreto Rio - 44.745/2018, Art. 42, V - impor sigilo à informação para obter proveito pessoal ou de terceiro, ou para fins de ocultação de ato ilegal cometido por si ou por outrem;", pena: "Repreensão" },
    { descricao: "Decreto Rio - 44.745/2018, Art. 42, VI - destruir ou subtrair, por qualquer meio, documentos concernentes a possíveis violações de direitos humanos;", pena: "Repreensão" },
    { descricao: "Decreto Rio - 44.745/2018, Art. 42, VII - ocultar da revisão de autoridade superior informação classificada em grau de sigilo para beneficiar a si ou a outrem, ou em prejuízo de terceiros.", pena: "Repreensão" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, I - valer-se do cargo, da função, da situação funcional, das facilidades, das amizades, do tempo, da posição e da influência que adquiriu por intermédio da sua função pública para obter qualquer favorecimento, vantagem ou benefício, para si ou para outrem, configurando ou não conflito de interesses;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, II - permitir que perseguições, simpatias, antipatias, caprichos, ideologias, relacionamentos interpessoais, dogmas pessoais ou interesses de ordem pessoal interfiram no trato com a coisa pública, o cidadão, com os fornecedores, colaboradores externos ou com os demais agentes públicos com os quais interaja em função do trabalho;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, III - pleitear, solicitar, provocar, sugerir ou oferecer qualquer tipo de ajuda, financeira ou não, gratificação, prêmio, comissão, presente, brinde, doação ou vantagem de qualquer espécie, para si, familiares ou qualquer outra pessoa, para o cumprimento da sua missão, das suas atividades ou para influenciar outro agente com o mesmo fim;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, IV - fazer uso de informações privilegiadas obtidas no âmbito de seu serviço, em benefício próprio, de parentes, de amigos ou de terceiros;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, V - permitir ou concorrer para que interesses particulares prevaleçam sobre o interesse público, inclusive os interesses que possam estar direta ou indiretamente relacionados à preservação de mercados, monopólios e práticas anticoncorrenciais;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, VI - atuar junto à Administração Municipal em interesse particular de terceiros, sejam pessoas físicas ou jurídicas, para obter ou conceder quaisquer direitos ou vantagens que não a todos disponíveis, ou diferentes do processo normal, bem como para facilitar ou agilizar atendimento;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, VII - utilizar-se de seu cargo ou função para, em interesse material ou ideológico, próprio ou de outrem, desrespeitar ordem ou fila de acesso a serviço público prestado pelo município em detrimento dos demais usuários, salvo previsões legais de atendimento prioritário;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, VIII - prejudicar deliberadamente a reputação de outros agentes públicos, fornecedores, colaboradores externos ou de cidadãos com os quais se relacione, bem como a imagem do órgão, entidade ou classe a que representa por meio de conduta profissional ou particular desabonadora;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, IX - usar de artifícios ilícitos ou mesmo aparentemente legais, mas imorais, para procrastinar, iludir, ludibriar ou dificultar o exercício regular de direito ou serviço por qualquer agente público, fornecedor, colaborador externo ou cidadão;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, X - deixar de utilizar ou oferecer resistência imotivada aos avanços técnicos e científicos disponibilizados pelo órgão ou entidade para atendimento dos seus objetivos institucionais;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XI - alterar ilicitamente ou deturpar o teor de documentos sob sua responsabilidade;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XII - retirar da repartição pública, sem estar legalmente autorizado, qualquer bem pertencente ao patrimônio público;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XIII - apresentar-se no ambiente de trabalho sob a influência de substâncias alcoólicas ou entorpecentes para prestar serviço;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XIV - atrasar-se, devendo previamente justificar todos os atrasos ou, em caso de força maior, comunicá-los tão logo seja possível à chefia imediata para posterior compensação de horário;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XV - realizar atividades com caráter de representação institucional, sem prévia autorização do titular do órgão ou entidade municipal onde atua, tais como publicar livros, artigos, colunas ou qualquer texto opinativo, bem como conceder entrevistas, realizar palestras ou atividades similares com divulgação de informações obtidas em decorrência do exercício do cargo, emprego ou função;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XVI - exigir submissão, constranger ou intimidar agente público municipal, fornecedor, colaborador externo ou usuário de serviço público, utilizando-se do poder que recebe em razão do cargo, emprego ou função pública que ocupa;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XVII - opinar anteriormente e de forma pública sobre o mérito de questão a ser a ele submetida, para decisão individual ou colegiada;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XVIII - utilizar-se de materiais, bens, equipamentos e serviços públicos para fins pessoais, bem como valer-se do ambiente de trabalho para praticar ou fomentar atividades estranhas ao serviço público;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XIX - acumular cargos públicos de modo remunerado, exceto quando permitido pela legislação;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XX - dificultar, obstruir, embaraçar, retardar ou impedir o exercício das atividades de fiscalização pelos órgãos competentes no âmbito do município;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XXI - desviar a si ou a qualquer outro agente público para atendimento de interesse particular, político-partidário ou qualquer outro interesse diferente da finalidade pública do órgão ou entidade;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XXII - promover campanha política no ambiente de trabalho, valendo-se do aparato público, incluindo bens, materiais e pessoal, de que dispõe em função do cargo ou emprego, garantindo exercício de direitos políticos dos agentes públicos nos limites autorizados pela legislação eleitoral vigente;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XXIII - retirar, modificar ou substituir livros ou documentos da administração pública municipal, com o fim de criar direito ou obrigação, ou de alterar a verdade dos fatos, bem como apresentar documento falso com a mesma finalidade;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XXIV - realizar ou facilitar a inserção de dados falsos ou a alteração/exclusão indevida de dados corretos nos sistemas informatizados da Administração Pública Municipal;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XXV - participar de diretoria, gerência, administração, conselho técnico ou administrativo, de empresa ou sociedade que prestem serviços ou forneçam bens e materiais a qualquer órgão ou entidade da Administração Pública Municipal, salvo as exceções previstas na legislação;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XXVI - prestar serviços ou desempenhar atividades particulares, como pessoa física ou jurídica, dentro ou fora do expediente, decorrente de obrigações, procedimentos ou expedientes instituídos pela Administração Pública que gerem conflito de interesse, bem como indicar quem o faça a cidadão, fornecedor ou colaborador externo;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XXVII - agir deliberadamente contra programas que garantam a efetivação da igualdade de oportunidades na promoção de práticas antirracismo, antigênero, antihomofobia, anti-misoginia, anti-religiosa, anti-xenofobia, bem como quaisquer outras em defesa dos direitos individuais, coletivos e difusos;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XXVIII - deixar de cumprir, ou deliberadamente, dificultar o cumprimento de normas e diretrizes gerais de recursos humanos;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XXIX - ser conivente com erro ou infração a este código ou às demais normas vigentes;", pena: "Advertência" },
    { descricao: "Decreto Rio - 50.021/2021, Art. 9, XXX - o exercício de atividade política dentro da repartição pública, zelando para que suas preferências político-partidárias não interfiram nas relações de trabalho.", pena: "Advertência" }
  ],
        _filtroTexto: "",
        _filtroTokens: [],    
        _filterTimer: null,    
        _somenteSelecionados: false,

  init() {
    this.construirEnquadramentos();
    this.inicializarTooltips();
    this._syncExpandButton(); // se estiver usando o expandir/recolher da tabela
    this._updateSelecionadosButton(); // garante rótulo inicial do botão
    this._bindTableScrollShadow();
    this._bindCheckedRowHighlight();

},

  inicializarTooltips() {
    const triggers = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    triggers.map(el => new bootstrap.Tooltip(el));
  },
  construirCheckboxSelecaoEnquadramento(value) {
    return `<input type="checkbox" class="form-check-input" value="${value}" onchange="Calc.onClickEnquadramento()">`;
  },
  onClickEnquadramento() {
    const info = document.getElementById("infoEnquadramentos");
    const inputsChecked = document.querySelectorAll('#tableEnquadramento tbody input:checked');

    // se estava em "somente selecionados" e zerou a seleção, volte ao padrão
    if (this._somenteSelecionados && inputsChecked.length === 0) {
        this._somenteSelecionados = false;
        this._updateSelecionadosButton();
    }

    this._aplicarVisibilidade();

    const modo = this._somenteSelecionados ? "selecionados" : "todos";
    info.textContent = `Enquadramentos (${inputsChecked.length} selecionado${inputsChecked.length===1?'':'s'} • exibindo: ${modo})`;

    this.atualizarCalculos();
    },


  apagarSelecaoEnquadramentos() {
  // Desmarca tudo
    document.querySelectorAll("#tableEnquadramento tbody input").forEach(i => i.checked = false);

    const filtro = document.getElementById('filtroEnquadramentos');
    if (filtro) filtro.value = '';

    this._filtroTexto   = '';
    this._filtroTokens  = [];      // ← zera tokens do filtro
    clearTimeout(this._filterTimer); // ← limpa debounce, se existir

    this._updateSelecionadosButton();
    this._aplicarVisibilidade();
    this.onClickEnquadramento();
    },

  filtrarEnquadramentos(texto) {
    this._filtroTexto  = texto || '';
    clearTimeout(this._filterTimer);
    this._filterTimer = setTimeout(() => {
      this._filtroTokens = this._parseFiltro(this._filtroTexto);
      this._aplicarVisibilidade();
      this.onClickEnquadramento(); // atualiza legenda
    }, 120);
  },




   construirEnquadramentos() {
        const tb = document.querySelector('#tableEnquadramento tbody');
        this.enquadramentos.forEach((e, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${this.construirCheckboxSelecaoEnquadramento(i)}</td><td>${e.descricao}</td>`;
        // meta para filtro rápido
        tr.dataset.norm = this._normalize(e.descricao);
        tr.dataset.pena = this._normalize(e.pena);
        tb.appendChild(tr);
        });
        this._aplicarVisibilidade(); // estado inicial (mostra todos)
    },

    exibirTabela() {
        this._somenteSelecionados = false;     // volta para o modo normal
        this._aplicarVisibilidade();           // aplica regra → mostra tudo que passa no filtro de texto
        this.onClickEnquadramento();           // atualiza o contador/legenda no header
    },

    _updateSelecionadosButton() {
        const btn = document.getElementById('btnSelecionados');
        if (!btn) return;
        const ativo = this._somenteSelecionados;
        btn.textContent = ativo ? 'Exibir todos' : 'Exibir selecionados';
        btn.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    },

    toggleSelecionados() {
  // se vamos entrar no modo "somente selecionados", verifique se há algo marcado
        if (!this._somenteSelecionados) {
            const algum = document.querySelector('#tableEnquadramento tbody input:checked');
            if (!algum) {
            alert('Nenhum item selecionado!');
            return;
            }
            this._somenteSelecionados = true;
        } else {
            // já estava filtrando, então volta a mostrar todos
            this._somenteSelecionados = false;
        }

        this._updateSelecionadosButton();
        this._aplicarVisibilidade();
        this.onClickEnquadramento();
        },

    _bindTableScrollShadow() {
        const scroller = document.querySelector('.enquadramentos-card .table-scroll');
        if (!scroller) return;
        const onScroll = () => {
            scroller.classList.toggle('scrolled', scroller.scrollTop > 0);
        };
        scroller.addEventListener('scroll', onScroll);
        onScroll(); // estado inicial
    },

    _bindCheckedRowHighlight() {
        // Fallback para navegadores que não suportam :has
        const tb = document.querySelector('#tableEnquadramento tbody');
        if (!tb) return;
        tb.addEventListener('change', (e) => {
            const cb = e.target;
            if (cb && cb.matches('input[type="checkbox"]')) {
            const tr = cb.closest('tr');
            if (!tr) return;
            tr.classList.toggle('is-checked', cb.checked);
            }
        });
    },


    toggleExpand() {
    const card = document.querySelector('.enquadramentos-card');
    const btn  = document.getElementById('btnExpandir');
    if (!card) return;

    const isExpanded = card.classList.toggle('expanded');

    if (btn) {
        btn.textContent = isExpanded ? 'Recolher tabela' : 'Tabela completa';
        btn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    }

    if (isExpanded) {
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    }, // <<--- vírgula AQUI ✅

    _syncExpandButton() {
        const card = document.querySelector('.enquadramentos-card');
        const btn  = document.getElementById('btnExpandir');
        if (!card || !btn) return;
        const isExpanded = card.classList.contains('expanded');
        btn.textContent = isExpanded ? 'Recolher tabela' : 'Tabela completa';
        btn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
        },

    _aplicarVisibilidade() {
            const temTokens = this._filtroTokens && this._filtroTokens.length > 0;

            document.querySelectorAll('#tableEnquadramento tbody tr').forEach(row => {
            const normDesc = row.dataset.norm || this._normalize(row.querySelector('td:nth-child(2)').textContent);
            const normPena = row.dataset.pena || '';

            // texto: AND entre tokens; suporta -negacao
            let passaFiltroTexto = true;
            if (temTokens) {
                passaFiltroTexto = this._filtroTokens.every(tok => {
                if (tok.startsWith('-')) {
                    const t = tok.slice(1);
                    return !normDesc.includes(t) && !normPena.includes(t);
                }
                return normDesc.includes(tok) || normPena.includes(tok);
                });
            }

            const chk = row.querySelector('input[type="checkbox"]');
            const passaSelecionado = !this._somenteSelecionados || (chk && chk.checked);

            row.style.display = (passaFiltroTexto && passaSelecionado) ? '' : 'none';
            });
        },
      _normalize(s) {
        return (s || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // tira acentos
        .toLowerCase()
        .trim();
    },

    _parseFiltro(q) {
        const norm = this._normalize(q);
        const tokens = [];
        const re = /"([^"]+)"|(\S+)/g; // suporta "frases com aspas" e -negacao
        let m;
        while ((m = re.exec(norm))) {
        const tok = (m[1] || m[2]).trim();
        if (tok) tokens.push(tok);
        }
        return tokens;
    },




  atualizarCalculos() {
    const inputs = document.querySelectorAll('#tableEnquadramento tbody tr td:nth-child(1) input:checked');
    if (inputs.length > 0) {
      this.calcular(inputs);
    } else {
      document.querySelector('#areaResultado').innerHTML = '<h6>Selecione os enquadramentos para início dos cálculos</h6>';
      document.getElementById('totalGeral').textContent = '0';
    }
  },
  calcular(inputs) {
    let existeDemissao = false;
    let existeAdvertencia = false;
    let existeDecreto44745 = false;

    // 👉 mínimo obrigatório de graus (0 = nenhum)
    let minGrausObrigatorio = 0;

    const reincidencia = document.getElementById('reincidencia').checked;
    const penalidadeVigente = document.getElementById('penalidadeVigente').checked;
    const tacAssinadoNosUltimos3Anos = document.getElementById('tacAssinadoNosUltimos3Anos').checked;

    inputs.forEach(input => {
        const e = this.enquadramentos[input.value];
        existeDemissao    ||= e.pena === "Demissão";
        existeAdvertencia ||= e.pena === "Advertência";

        const desc = (e.descricao || "");

        if (desc.startsWith("Decreto Rio - 44745/2018") || desc.startsWith("Decreto Rio - 44.745/2018")) {
        existeDecreto44745 = true;
        }

        // 👇 Se houver Art. 178 selecionado, force mínimo 31 (Suspensão)
        if (/\bArt\.?\s*178\b/i.test(desc)) {
        minGrausObrigatorio = Math.max(minGrausObrigatorio, 31);
        }
    });

    const config = {
        demissao: existeDemissao,
        advertencia: existeAdvertencia,
        decreto44745: existeDecreto44745,
        reincidencia,
        penalidadeVigente,
        tacAssinadoNosUltimos3Anos,
        minGrausObrigatorio // ← novo campo
    };

    this.calcularPena(config);
    this.inicializarTooltips();
    },
    
  calcularPena(config) {
    let html = "";
    if (config.demissao) {
      html = "<h5>Demissão, Destituição, Cassação de Aposentadoria ou Disponibilidade</h5><h6 class='text-danger'>Celebração de TAC impossível</h6>";
    } else {
      html = this.calcularPorTotal(config);
    }
    document.querySelector('#areaResultado').innerHTML = html;
  },
  
  calcularPorTotal(config) {
    const campos = [
        "naturezaPontos","gravidadePontos","danoPontos",
        "atenuantesPontos","agravantesPontos",
        "bonsAntecedentesPontos","mausAntecedentesPontos"
    ];

    const camposAAA = new Set([
        "atenuantesPontos","agravantesPontos",
        "bonsAntecedentesPontos","mausAntecedentesPontos"
    ]);

    let valores = {};
    for (let id of campos) {
        let el   = document.getElementById(id);
        let raw  = (el.value ?? "").toString().trim();

        // 🔒 Bloqueio de ponto flutuante só nos AAA
        if (camposAAA.has(id) && /[.,]/.test(raw)) {
        alert('Os campos "Atenuantes, Agravantes e Antecedentes" devem ser preenchidos com números inteiros.');
        // Normaliza: troca vírgula por ponto, converte e trunca para inteiro
        const n = Math.trunc(Number(raw.replace(',', '.'))) || 0;
        el.value = String(n);
        raw = el.value;
        }

        // Converte para inteiro (fallback)
        let val = parseInt(raw || "0", 10);
        if (isNaN(val)) val = 0;

        // Limites (0–24)
        if (val > 24) {
        alert("Valor não pode ser maior que 24.");
        el.value = "0";
        val = 0;
        }
        if (val < 0) {
        el.value = "0";
        val = 0;
        }

        valores[id] = val;
    }

    const grausBase = valores["naturezaPontos"]
                    + valores["gravidadePontos"]
                    + valores["danoPontos"]
                    - valores["atenuantesPontos"]
                    + valores["agravantesPontos"]
                    - valores["bonsAntecedentesPontos"]
                    + valores["mausAntecedentesPontos"];

    // 👉 mantém seu mínimo obrigatório, se houver
    let graus = grausBase;
    let minAplicado = false;
    if (config.minGrausObrigatorio && graus < config.minGrausObrigatorio) {
        graus = config.minGrausObrigatorio;
        minAplicado = true;
    }

    document.getElementById('totalGeral').textContent = graus;

    if (graus <= 15) {
        if (config.decreto44745) {
        return `<h5 title="Grau: ${graus}${minAplicado?' • mínimo Art. 178 aplicado':''}" data-bs-toggle="tooltip">Repreensão</h5>` + this.calcularMensagemTAC(config, 0);
        }
        return `<h5 title="Grau: ${graus}${minAplicado?' • mínimo Art. 178 aplicado':''}" data-bs-toggle="tooltip">Advertência</h5>` + this.calcularMensagemTAC(config, 0);
    } else if (graus <= 30) {
        return `<h5 title="Grau: ${graus}${minAplicado?' • mínimo Art. 178 aplicado':''}" data-bs-toggle="tooltip">Repreensão</h5>` + this.calcularMensagemTAC(config, 0);
    } else {
        const dias = Math.max(1, Math.floor(graus - 30));
        return `<h5 title="Grau: ${graus}${minAplicado?' • mínimo Art. 178 aplicado':''}" data-bs-toggle="tooltip">Suspensão de ${dias} dia(s)</h5>` + this.calcularMensagemTAC(config, dias);
    }
    },


  tacNaoPodeSerCelebrado(dias) { return dias > 30; },
  calcularMensagemTAC(config, dias) {
    const impossivel = this.tacNaoPodeSerCelebrado(dias) || config.reincidencia || config.penalidadeVigente || config.tacAssinadoNosUltimos3Anos;
    const titulo = impossivel ? "Celebração de TAC impossível" : "Celebração de TAC possível";
    return `<h6>${titulo}</h6><p class="mb-0 text-end small">A celebração de TAC deve observar as condições estabelecidas do DECRETO.</p>`;
  },
  onInputRange(prefixo, valor) {
    document.getElementById(prefixo + 'Pontos').value = valor;
    this.atualizarQualificador(prefixo, parseInt(valor, 10));
    this.atualizarCalculos();
  },
  atualizarQualificador(prefixo, valor) {
    if (!['natureza','gravidade','dano'].includes(prefixo)) return;
    const circle = document.getElementById(prefixo + 'Circulo');
    const label = document.getElementById(prefixo + 'Qualificador');
    circle.classList.remove('circulo-qualificador-leve','circulo-qualificador-medio','circulo-qualificador-grave');
    if (valor >= 17 && valor <= 24) {
      circle.classList.add('circulo-qualificador-grave');
      label.textContent = this.qualificadores[prefixo][2];
    } else if (valor >= 9 && valor <= 16) {
      circle.classList.add('circulo-qualificador-medio');
      label.textContent = this.qualificadores[prefixo][1];
    } else {
      circle.classList.add('circulo-qualificador-leve');
      label.textContent = this.qualificadores[prefixo][0];
    }
  },
  onChangeTotal(name, input) {
    input.value = Math.floor(parseFloat(input.value || '0'));
    const min = parseInt(input.min || '0', 10);
    const max = parseInt(input.max || '24', 10);
    if (parseInt(input.value, 10) < min) input.value = min;
    if (parseInt(input.value, 10) > max) input.value = max;
    const range = document.querySelector(`input[name="${name}"]`);
    if (range) range.value = input.value;
    this.atualizarQualificador(name, parseInt(input.value, 10));
    this.atualizarCalculos();
  }
};
$(function(){ Calc.init(); });