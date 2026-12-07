const SUPABASE_URL = 'https://uyoficgsibbabrdboffi.supabase.co';

const SUPABASE_ANON_KEY = 'sb_publishable_DfP1vjlIFynKh_KeKd0Wtg_Zb6X2Ex-';

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);
// Contador para identificar cada dispositivo
let contadorDispositivos = 0;

// Adiciona um novo dispositivo ao formulário
function adicionarDispositivo() {

    contadorDispositivos++;

    let id = contadorDispositivos;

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
            list="listaDispositivos"
            placeholder="Digite ou selecione um dispositivo"
            onchange="atualizarCamposDispositivo(${id})"
        >

        <datalist id="listaDispositivos">
            <option value="STC-72">
            <option value="VPAC-16">
            <option value="Sarjeta de Pavimento">
            <option value="Tamponamento do Rejeitoduto">
            <option value="Lançamento de Aduelas">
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

    // Dispositivos especiais: somente unidades
    if (
        tipo === "Tamponamento do Rejeitoduto" ||
        tipo === "Lançamento de Aduelas"
    ) {

        campos.innerHTML = `
            <h4>Produção</h4>

            <label>Unidades diárias:</label>
            <input type="number" min="0" step="any"
                placeholder="Quantidade do dia">

            <label>Unidades totais:</label>
            <input type="number" min="0" step="any"
                placeholder="Quantidade acumulada">
        `;

    }
    // Dispositivos da lista: escavação, gabarito e concretagem
    else if (
        tipo === "STC-72" ||
        tipo === "VPAC-16" ||
        tipo === "Sarjeta de Pavimento"
    ) {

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
        `;

    }

    // Dispositivo digitado que não está na lista: todos os campos
    else if (tipo !== "") {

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

            <h4>Produção em unidades</h4>

            <label>Unidades diárias:</label>
            <input type="number" min="0" step="any">

            <label>Unidades totais:</label>
            <input type="number" min="0" step="any">
        `;

    }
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
            'input[list="listaDispositivos"]'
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

        // 4. Dispositivos especiais
        if (
            tipo === "Tamponamento do Rejeitoduto" ||
            tipo === "Lançamento de Aduelas"
        ) {
            adicionarDetalhe("Unidades diárias", 0, "");
            adicionarDetalhe("Unidades totais", 1, "");
        }

        // 5. Demais dispositivos
        else {

            adicionarTitulo("ESCAVAÇÃO", [0, 1]);

            adicionarDetalhe("Metros lineares no dia", 0, "m");
            adicionarDetalhe("Metros lineares total", 1, "m");

            adicionarTitulo("APLICAÇÃO DE GABARITO", [2, 3]);

            adicionarDetalhe("Metros lineares no dia", 2, "m");
            adicionarDetalhe("Metros lineares total", 3, "m");

            adicionarTitulo("CONCRETAGEM", [4, 5, 6]);

            adicionarDetalhe("Metros cúbicos no dia", 4, "m³");
            adicionarDetalhe("Metros lineares no dia", 5, "m");
            adicionarDetalhe("Metros lineares total", 6, "m");

            if (
                tipo !== "STC-72" &&
                tipo !== "VPAC-16" &&
                tipo !== "Sarjeta de Pavimento"
            ) {
                adicionarTitulo("PRODUÇÃO EM UNIDADES", [7, 8]);

                adicionarDetalhe("Unidades diárias", 7, "");
                adicionarDetalhe("Unidades totais", 8, "");
            }
        }

        // 6. Adiciona o dispositivo à mensagem
        if (tipo !== "" && detalhes.length > 0) {
            mensagem += "\n\n*" + tipo + "*\n" +
                detalhes.join("\n");
        }
    });

    // 7. Adiciona as observações, se existirem
    let observacoes = document.getElementById("observacoes").value;

    if (observacoes.trim() !== "") {
        mensagem += "\n\n*Observações:*\n" + observacoes;
    }

    // 8. Exibe a mensagem no formulário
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
            'input[list="listaDispositivos"]'
        ).value.trim();

        if (!tipo) return;

        let valores = dispositivo.querySelectorAll(
            '#camposDispositivo-' +
            dispositivo.id.replace("dispositivo-", "") +
            ' input[type="number"]'
        );

        // Dispositivos especiais
        if (
            tipo === "Tamponamento do Rejeitoduto" ||
            tipo === "Lançamento de Aduelas"
        ) {

            adicionarRegistro(tipo, "Produção", "Unidades diárias", "un", valores[0].value);
            adicionarRegistro(tipo, "Produção", "Unidades totais", "un", valores[1].value);

        } else {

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

            // Dispositivo digitado fora da lista
            if (
                tipo !== "STC-72" &&
                tipo !== "VPAC-16" &&
                tipo !== "Sarjeta de Pavimento"
            ) {
                adicionarRegistro(tipo, "Produção", "Unidades diárias", "un", valores[7].value);
                adicionarRegistro(tipo, "Produção", "Unidades totais", "un", valores[8].value);
            }
        }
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