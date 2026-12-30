const SUPABASE_URL = 'https://uyoficgsibbabrdboffi.supabase.co';

const SUPABASE_ANON_KEY = 'sb_publishable_DfP1vjlIFynKh_KeKd0Wtg_Zb6X2Ex-';

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);
// Contador para identificar cada dispositivo
let contadorDispositivos = 0;

// Relação de dispositivos por local
const dispositivosPorLocal = {

    "CWA 002 - GREIDE COLADO": ["BSTC-006", "BSTC-009", "DA-01", "DA-03", "DCD-02", "DCD-03", "SARJETA DE PAVIMENTO LADO ESQUERDO", "SARJETA DE PAVIMENTO LADO DIREITO", "STC-74", "STC-73", "STC-70", "STC-71", "Canal-04 (SIT)", "VPAC-19", "DES-6 (VPAC-19)", "DES-8 (VPAC-16)", "DED-06.2A (DA-03)", "CCS-1", "CCS-2", "CCS-5", "CCS-6", "CCS-9", "CX-01 (VPAC-16)", "CX-16 (BSTC 09)"],

    "CWA 003 - ATERRO 1": ["BSTC-02", "BSTC-03", "BSTC-10", "DA-08", "DA-09", "DAD-01", "SARJETA DE PAVIMENTO LADO ESQUERDO", "SARJETA DE PAVIMENTO LADO DIREITO", "STC-61", "STC-59", "STC-55", "STC-56", "STC-57", "STC-58", "STC-54", "STC-53", "STC-52", "STC-51", "Canal-05", "Canal-06", "Canal-07", "Canal-08", "VPAC-01", "VPAC-02", "VPAC-11", "DED-06A", "DES (VPAC-11)", "DEB", "CCS-12", "CCS-13", "CCS-14", "CCS-16", "CX-08", "CX-09", "CX-10", "CX-11"],

    "CWA 005 - CORTE 2": ["STC-29", "STC-28", "VPCC-03", "VPCC-04", "VPCC-02", "DES-13 (160x480)"],

    "CWA 006 - ATERRO 2": ["DA-06", "DA-07", "SARJETA DE PAVIMENTO LADO ESQUERDO", "SARJETA DE PAVIMENTO LADO DIREITO", "STC-32", "STC-31", "STC-30", "STC-62", "STC-63", "STC-64", "STC-65", "STC-66", "VPCC-05", "VPCC-06", "VPAC-03", "VPAC-04", "VPAC-05", "VPAC-06", "VPAC-12", "VPAC-13", "DED-06.1A", "DED-06.2A", "DES-19", "DES-20", "DES-21", "DES-22", "CX-04", "CX-05", "CX-14", "CX-17", "CX-15", "TAMPONAMENTO DO REJEITODUTO (TRECHO 1)", "TAMPONAMENTO DO REJEITODUTO (TRECHO 2)", "TAMPONAMENTO DO REJEITODUTO (TRECHO 3)", "TAMPONAMENTO DO REJEITODUTO (TRECHO 4)", "TAMPONAMENTO DO REJEITODUTO (TRECHO 5)", "TAMPONAMENTO DO REJEITODUTO (TRECHO 6)", "CANALETA PROVISÓRIA (CONTENÇÃO)"],

    "CWA 007 - ATERRO 3": [],

    "CWA 010 - ACESSO PROVISÓRIO": [],

    "CWA 011 - NOVO EMBOQUE": ["CANAL CAVA/ SUMP"],

    "PLANO DE CHUVA": ["CANALETA ADME"]

};


// Atualiza a lista de dispositivos conforme o local
function atualizarListaDispositivos() {

    let local = document.getElementById("localExecucao").value;

    let lista = dispositivosPorLocal[local] || [];

    document.querySelectorAll(".dispositivo-item").forEach(function(dispositivo) {

        let id = dispositivo.id.replace("dispositivo-", "");

        let datalist = document.getElementById("listaDispositivos-" + id);

        datalist.innerHTML = "";

        lista.forEach(function(nome) {

            let opcao = document.createElement("option");
            opcao.value = nome;

            datalist.appendChild(opcao);

        });

    });

}


// Adiciona um novo dispositivo ao formulário
function adicionarDispositivo() {

    contadorDispositivos++;

    let id = contadorDispositivos;

    let local = document.getElementById("localExecucao").value;

    let lista = dispositivosPorLocal[local] || [];

    let opcoes = lista.map(function(nome) {
        return `<option value="${nome}">`;
    }).join("");

    let novoDispositivo = document.createElement("div");

    novoDispositivo.className = "dispositivo-item";
    novoDispositivo.id = "dispositivo-" + id;

    novoDispositivo.innerHTML = `
        <hr>

        <h3>Dispositivo ${id}</h3>

        <label>Selecione o dispositivo:</label>

        <input
            type="text"
            id="tipoDispositivo-${id}"
            list="listaDispositivos-${id}"
            placeholder="Digite ou selecione um dispositivo"
            onchange="atualizarCamposDispositivo(${id})"
        >

        <datalist id="listaDispositivos-${id}">
            ${opcoes}
        </datalist>

        <div id="camposDispositivo-${id}"></div>

        <button type="button" onclick="removerDispositivo(${id})">
            Remover dispositivo
        </button>
    `;

    document.getElementById("dispositivosContainer")
        .appendChild(novoDispositivo);
}


function removerDispositivo(id) {

    let dispositivo = document.getElementById("dispositivo-" + id);

    dispositivo.remove();

}


function atualizarCamposDispositivo(id) {

    let tipo = document.getElementById("tipoDispositivo-" + id).value;

    let campos = document.getElementById("camposDispositivo-" + id);

    // Limpa os campos anteriores
    campos.innerHTML = "";

    // Não exibe os campos se nenhum dispositivo estiver preenchido
    if (tipo === "") {
        return;
    }

    // Todos os dispositivos terão os quatro grupos de produção
    campos.innerHTML = `

        <h4>Escavação</h4>

        <label>Metros lineares no dia (m):</label>
        <input type="number" min="0" step="any">

        <label>Metros lineares totais (m):</label>
        <input type="number" min="0" step="any">

        <h4>Aplicação de Gabarito</h4>

        <label>Metros lineares no dia (m):</label>
        <input type="number" min="0" step="any">

        <label>Metros lineares totais (m):</label>
        <input type="number" min="0" step="any">

        <h4>Concretagem</h4>

        <label>Metros cúbicos no dia (m³):</label>
        <input type="number" min="0" step="any">

        <label>Metros lineares no dia (m):</label>
        <input type="number" min="0" step="any">

        <label>Metros lineares totais (m):</label>
        <input type="number" min="0" step="any">

        <h4>Produção em Unidades</h4>

        <label>Unidades diárias:</label>
        <input type="number" min="0" step="any">

        <label>Unidades totais:</label>
        <input type="number" min="0" step="any">

    `;

}


function gerarMensagemWhatsApp() {

    // 1. Identificação do apontamento
    let nome = document.getElementById("nomeApontador").value;
    let data = document.getElementById("dataApontamento").value;
    let local = document.getElementById("localExecucao").value;

    // Verifica os campos obrigatórios
    if (nome === "" || data === "" || local === "") {
        alert("Preencha o nome, a data e o local de execução!");
        return;
    }

    // Formata a data
    let dataFormatada = new Date(data + "T00:00:00")
        .toLocaleDateString("pt-BR");

    // 2. Monta o cabeçalho da mensagem
    let mensagem =
        "*RELATÓRIO DIÁRIO*\n\n" +
        "*Apontador:* " + nome + "\n" +
        "*Data:* " + dataFormatada + "\n" +
        "*Local:* " + local;

    // 3. Busca os dispositivos adicionados
    let dispositivos = document.querySelectorAll(".dispositivo-item");

    dispositivos.forEach(function(dispositivo) {

        let tipo = dispositivo.querySelector(
            'input[id^="tipoDispositivo-"]'
        ).value;

        let valores = dispositivo.querySelectorAll(
            '#camposDispositivo-' +
            dispositivo.id.replace("dispositivo-", "") +
            ' input[type="number"]'
        );

        let detalhes = [];

        // Função para adicionar somente campos preenchidos
        function adicionarDetalhe(rotulo, indice, unidade) {

            if (valores[indice] && valores[indice].value !== "") {
                detalhes.push(
                    rotulo + ": " +
                    valores[indice].value + " " + unidade
                );
            }
        }

        // Função para adicionar título somente se algum campo do grupo tiver valor
        function adicionarTitulo(rotulo, indices) {

            let temValor = indices.some(function(indice) {
                return valores[indice] && valores[indice].value !== "";
            });

            if (temValor) {
                detalhes.push("\n*" + rotulo + "*");
            }
        }

        // 4. Escavação
        adicionarTitulo("ESCAVAÇÃO", [0, 1]);

        adicionarDetalhe("Metros lineares no dia", 0, "m");
        adicionarDetalhe("Metros lineares total", 1, "m");

        // 5. Aplicação de gabarito
        adicionarTitulo("APLICAÇÃO DE GABARITO", [2, 3]);

        adicionarDetalhe("Metros lineares no dia", 2, "m");
        adicionarDetalhe("Metros lineares total", 3, "m");

        // 6. Concretagem
        adicionarTitulo("CONCRETAGEM", [4, 5, 6]);

        adicionarDetalhe("Metros cúbicos no dia", 4, "m³");
        adicionarDetalhe("Metros lineares no dia", 5, "m");
        adicionarDetalhe("Metros lineares total", 6, "m");

        // 7. Produção em unidades
        adicionarTitulo("PRODUÇÃO EM UNIDADES", [7, 8]);

        adicionarDetalhe("Unidades diárias", 7, "");
        adicionarDetalhe("Unidades totais", 8, "");

        // 8. Adiciona o dispositivo à mensagem
        if (tipo !== "" && detalhes.length > 0) {
            mensagem += "\n\n*" + tipo + "*\n" +
                detalhes.join("\n");
        }
    });

    // 9. Adiciona as observações, se existirem
    let observacoes = document.getElementById("observacoes").value;

    if (observacoes.trim() !== "") {
        mensagem += "\n\n*Observações:*\n" + observacoes;
    }

    // 10. Exibe a mensagem no formulário
    document.getElementById("mensagemWhatsApp").value = mensagem;
}


async function copiarMensagemWhatsApp() {

    // Busca o texto gerado
    let mensagem = document.getElementById("mensagemWhatsApp").value;

    // Verifica se existe uma mensagem
    if (mensagem.trim() === "") {
        alert("Primeiro, gere a mensagem para copiar!");
        return;
    }

    // Copia a mensagem
    try {

        await navigator.clipboard.writeText(mensagem);

        alert("Mensagem copiada com sucesso! Agora é só colar no WhatsApp.");

    } catch (erro) {

        alert("Não foi possível copiar a mensagem. Tente novamente.");

    }
}


async function enviarApontamento() {

    let nome = document.getElementById("nomeApontador").value.trim();
    let data = document.getElementById("dataApontamento").value;
    let local = document.getElementById("localExecucao").value.trim();
    let observacoes = document.getElementById("observacoes").value.trim();

    // Validação dos campos obrigatórios
    if (!nome || !data || !local) {
        alert("Preencha o nome, a data e o local de execução!");
        return;
    }

    // Gera um único ID para todo o apontamento
    const idApontamento = crypto.randomUUID();

    // Lista que receberá os registros
    let registros = [];

    // Adiciona uma linha para cada quantidade preenchida
    function adicionarRegistro(dispositivo, servico, descricao, unidade, quantidade) {

        if (quantidade === "") return;

        registros.push({
            id_apontamento: idApontamento,
            data: data,
            apontador: nome,
            local: local,
            dispositivo: dispositivo,
            servico: servico,
            descricao: descricao,
            unidade: unidade,
            quantidade: Number(quantidade),
            observacoes: observacoes || null
        });
    }

    // Percorre os dispositivos adicionados
    let dispositivos = document.querySelectorAll(".dispositivo-item");

    dispositivos.forEach(function(dispositivo) {

        let tipo = dispositivo.querySelector(
            'input[id^="tipoDispositivo-"]'
        ).value.trim();

        if (!tipo) return;

        let valores = dispositivo.querySelectorAll(
            '#camposDispositivo-' +
            dispositivo.id.replace("dispositivo-", "") +
            ' input[type="number"]'
        );

        // Escavação
        adicionarRegistro(tipo, "Escavação", "Quantidade diária", "m", valores[0].value);
        adicionarRegistro(tipo, "Escavação", "Quantidade total", "m", valores[1].value);

        // Aplicação de gabarito
        adicionarRegistro(tipo, "Aplicação de Gabarito", "Quantidade diária", "m", valores[2].value);
        adicionarRegistro(tipo, "Aplicação de Gabarito", "Quantidade total", "m", valores[3].value);

        // Concretagem
        adicionarRegistro(tipo, "Concretagem", "Quantidade diária", "m³", valores[4].value);
        adicionarRegistro(tipo, "Concretagem", "Quantidade linear diária", "m", valores[5].value);
        adicionarRegistro(tipo, "Concretagem", "Quantidade linear total", "m", valores[6].value);

        // Produção em unidades
        adicionarRegistro(tipo, "Produção", "Unidades diárias", "un", valores[7].value);
        adicionarRegistro(tipo, "Produção", "Unidades totais", "un", valores[8].value);

    });

    // Verifica se existe produção ou observação
    if (registros.length === 0) {

        if (observacoes === "") {
            alert("Informe uma quantidade de produção ou descreva a ocorrência do dia!");
            return;
        }

        // Registra o dia sem produção
        registros.push({
            id_apontamento: idApontamento,
            data: data,
            apontador: nome,
            local: local,
            dispositivo: "Sem produção",
            servico: "Sem produção",
            descricao: "Não houve produção no dia",
            unidade: "—",
            quantidade: null,
            observacoes: observacoes
        });
    }

    // Envia os registros ao Supabase
    try {

        const { error } = await supabaseClient
            .from("apontamentos")
            .insert(registros);

        if (error) {
            throw error;
        }

        alert("Apontamento salvo com sucesso!");

        // Limpa o formulário somente após salvar
        document.getElementById("formularioApontamento").reset();
        document.getElementById("dispositivosContainer").innerHTML = "";

        contadorDispositivos = 0;

    } catch (erro) {

        console.error("Erro ao salvar apontamento:", erro);
        alert("Não foi possível salvar o apontamento. Tente novamente.");

    }
}
