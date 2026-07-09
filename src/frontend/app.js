// ============================
// ELEMENTOS
// ============================

const loginScreen = document.getElementById("loginScreen");
const dashboard = document.getElementById("dashboard");

const btnEntrar = document.getElementById("btnEntrar");
const btnSair = document.getElementById("btnSair");

const btnCriar = document.getElementById("btnCriar");
const btnCoord = document.getElementById("btnCoord");
const btnReitor = document.getElementById("btnReitor");
const btnMint = document.getElementById("btnMint");
const btnTransferir = document.getElementById("btnTransferir");

const tituloPerfil = document.getElementById("tituloPerfil");

const aluno = document.getElementById("aluno");
const curso = document.getElementById("curso");
const carga = document.getElementById("carga");
const data = document.getElementById("data");
const walletAluno = document.getElementById("walletAluno");

const status = document.getElementById("status");
const cid = document.getElementById("cid");
const policy = document.getElementById("policy");
const unit = document.getElementById("unit");
const mintTx = document.getElementById("mintTx");
const transferTx = document.getElementById("transferTx");

const log = document.getElementById("log");

const modalSenha = document.getElementById("modalSenha");
const campoSenha = document.getElementById("campoSenha");
const btnConfirmarSenha = document.getElementById("btnConfirmarSenha");
const btnCancelarSenha = document.getElementById("btnCancelarSenha");

let tipoAssinatura = "";

// Timeline

const stepCriado = document.getElementById("stepCriado");
const stepCoord = document.getElementById("stepCoord");
const stepReitor = document.getElementById("stepReitor");
const stepNFT = document.getElementById("stepNFT");
const stepEntrega = document.getElementById("stepEntrega");

let perfil = "coordenador";

// ============================
// LOG
// ============================

function escreverLog(texto){

    const hora = new Date().toLocaleTimeString();

    log.textContent +=
`\n[${hora}] ${texto}`;

    log.scrollTop = log.scrollHeight;

}

// ============================
// LOGIN
// ============================

btnEntrar.onclick = ()=>{

    perfil =
        document.querySelector(
            "input[name=perfil]:checked"
        ).value;

    loginScreen.classList.add("hidden");

    dashboard.classList.remove("hidden");

    tituloPerfil.innerText =
        perfil === "coordenador"
        ? "Coordenador"
        : "Reitor";

    escreverLog(
        "Login realizado."
    );

    atualizarTela();

}

btnSair.onclick = ()=>{

    dashboard.classList.add("hidden");

    loginScreen.classList.remove("hidden");

}

// ============================
// BUSCAR STATUS
// ============================

async function atualizarTela(){

    const resposta =
        await fetch(`${API}/status`);

    const cert =
        await resposta.json();

    aluno.value = cert.aluno;

    curso.value = cert.curso;

    carga.value = cert.carga_horaria;

    data.value = cert.data_emissao;

    walletAluno.value =
        cert.wallet_aluno;

    status.value =
        cert.status;

    cid.value =
        cert.ipfs_cid;

    policy.value =
        cert.nft.policy_id;

    unit.value =
        cert.nft.unit;

    mintTx.value =
        cert.nft.tx_hash;

    transferTx.value =
        cert.nft.transfer_tx;

    atualizarTimeline(cert);

    atualizarPermissoes(cert);

}

// ============================
// TIMELINE
// ============================

function limparTimeline(){

    [
        stepCriado,
        stepCoord,
        stepReitor,
        stepNFT,
        stepEntrega

    ].forEach(s=>{

        s.className="step";

    });

}

// ============================
// TIMELINE
// ============================

function atualizarTimeline(cert){

    limparTimeline();

    if(cert.status==="CRIADO"){

        stepCriado.classList.add("active");

    }

    if(cert.coordenador.assinado){

        stepCriado.classList.add("done");
        stepCoord.classList.add("active");

    }

    if(cert.reitor.assinado){

        stepCriado.classList.add("done");
        stepCoord.classList.add("done");
        stepReitor.classList.add("active");

    }

    if(cert.status==="PUBLICADO"){

        stepCriado.classList.add("done");
        stepCoord.classList.add("done");
        stepReitor.classList.add("done");
        stepNFT.classList.add("active");

    }

    if(cert.status==="ENTREGUE"){

        stepCriado.classList.add("done");
        stepCoord.classList.add("done");
        stepReitor.classList.add("done");
        stepNFT.classList.add("done");
        stepEntrega.classList.add("active");

    }

}

// ============================
// BOTÕES
// ============================

function esconderTodos(){

    btnCriar.style.display="none";
    btnCoord.style.display="none";
    btnReitor.style.display="none";
    btnMint.style.display="none";
    btnTransferir.style.display="none";

}

function atualizarPermissoes(cert){

    esconderTodos();

    if(perfil==="coordenador"){

    btnCriar.style.display="block";

}

    if(perfil==="coordenador"){

        if(cert.status==="CRIADO"
            && !cert.coordenador.assinado){

            btnCoord.style.display="block";

        }

        if(cert.coordenador.assinado
            && cert.reitor.assinado
            && cert.status!=="PUBLICADO"
            && cert.status!=="ENTREGUE"){

            btnMint.style.display="block";

        }

        if(cert.status==="PUBLICADO"){

            btnTransferir.style.display="block";

        }

    }

    if(perfil==="reitor"){

        if(cert.coordenador.assinado
            && !cert.reitor.assinado){

            btnReitor.style.display="block";

        }

    }

}

// ============================
// CRIAR CERTIFICADO
// ============================

btnCriar.onclick = async ()=>{

    escreverLog("Criando certificado...");

    const resposta = await fetch(

        `${API}/criar-certificado`,

        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                aluno:aluno.value,

                curso:curso.value,

                carga_horaria:carga.value,

                data_emissao:data.value,

                wallet_aluno:walletAluno.value

            })

        }

    );

    const json = await resposta.json();

    escreverLog(json.mensagem);

    atualizarTela();

}

// ============================
// ASSINATURA COORDENADOR
// ============================

btnCoord.onclick = async ()=>{

    const senha = prompt("Digite a senha do Coordenador:");

    if(senha === null) return;

    escreverLog("Solicitando assinatura do Coordenador...");

    btnCoord.disabled = true;

    const resposta = await fetch(

        `${API}/assinar-coordenador`,

        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify({
                senha
            })

        }

    );

    const json = await resposta.json();

    if(json.sucesso){

        escreverLog("✔ Coordenador assinou.");

        escreverLog(
            "TX: " +
            json.dados.txHash
        );

    }else{

        escreverLog(
            "Erro: " +
            json.erro
        );

    }

    btnCoord.disabled = false;

    atualizarTela();

}

// ============================
// ASSINATURA REITOR
// ============================

btnReitor.onclick = async ()=>{

    const senha = prompt("Digite a senha do Reitor:");

    if(senha === null) return;

    escreverLog("Solicitando assinatura do Reitor...");

    btnReitor.disabled = true;

    const resposta = await fetch(

        `${API}/assinar-reitor`,

        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify({
                senha
            })

        }

    );

    const json = await resposta.json();

    if(json.sucesso){

        escreverLog("✔ Reitor assinou.");

        escreverLog(
            "TX: " +
            json.dados.txHash
        );

    }else{

        escreverLog(
            "Erro: " +
            json.erro
        );

    }

    btnReitor.disabled = false;

    atualizarTela();

}

// ============================
// PUBLICAR NFT
// ============================

btnMint.onclick = async ()=>{

    escreverLog("Enviando PDF para IPFS...");

    btnMint.disabled = true;

    const resposta = await fetch(

        `${API}/mint`,

        {
            method:"POST"
        }

    );

    const json = await resposta.json();

    if(json.sucesso){

        escreverLog("✔ NFT publicado.");

        escreverLog(
            "TX: " +
            json.dados.txHash
        );

    }else{

        escreverLog(
            "Erro: " +
            json.erro
        );

    }

    btnMint.disabled = false;

    atualizarTela();

}

// ============================
// TRANSFERIR NFT
// ============================

btnTransferir.onclick = async ()=>{

    escreverLog("Transferindo NFT...");

    btnTransferir.disabled = true;

    const resposta = await fetch(

        `${API}/transferir`,

        {
            method:"POST"
        }

    );

    const json = await resposta.json();

    if(json.sucesso){

        escreverLog("✔ NFT entregue ao aluno.");

        escreverLog(
            "TX: " +
            json.dados.txHash
        );

    }else{

        escreverLog(
            "Erro: " +
            json.erro
        );

    }

    btnTransferir.disabled = false;

    atualizarTela();

}



