import { readFileSync, writeFileSync, existsSync } from "fs";
import { assinarCoordenador } from "./assinaturas/assinarCoordenador";
import { assinarReitor } from "./assinaturas/assinarReitor";
import { uploadPDF } from "./ipfs/uploadPDF";
import { mintNFT } from "./nft/mintNFT";
import { transferirNFT } from "./nft/transferirNFT";
import { gerarId } from "./utils/gerarId";
import { emitirCertificado } from "./emitircertificado";
import { gerarPDF } from "./gerarPDF";
import { gerarImagem } from "./utils/gerarImagem";
import { uploadImagem } from "./utils/uploadImagem";

function servirArquivo(caminho: string, tipo: string) {

  if (!existsSync(caminho)) {

    return new Response("Arquivo não encontrado.", {
      status: 404
    });

  }

  return new Response(
    readFileSync(caminho),
    {
      headers: {
        "Content-Type": tipo
      }
    }
  );

}

const PORT = 3000;

console.log(`🚀 Inicializando servidor na porta ${PORT}...`);

Bun.serve({
    port: PORT,

    idleTimeout: 120,

    async fetch(req) {
    const url = new URL(req.url);

// ==========================
// FRONTEND
// ==========================

if (url.pathname === "/" && req.method === "GET") {

  return servirArquivo(
    "./src/frontend/index.html",
    "text/html"
  );

}

if (url.pathname === "/style.css" && req.method === "GET") {

  return servirArquivo(
    "./src/frontend/style.css",
    "text/css"
  );

}

if (url.pathname === "/app.js" && req.method === "GET") {

  return servirArquivo(
    "./src/frontend/app.js",
    "application/javascript"
  );

}

    // ==========================
    // STATUS
    // ==========================
    if (url.pathname === "/api/status" && req.method === "GET") {
      try {
        const certificado = readFileSync("./certificado.json", "utf8");

        return Response.json(JSON.parse(certificado));

      } catch (err: any) {

        return Response.json(
          { sucesso: false, erro: err.message },
          { status: 500 }
        );
      }
    }

// ==========================
// CRIAR CERTIFICADO
// ==========================

if (
    url.pathname === "/api/criar-certificado"
    && req.method === "POST"
) {

    try {

        const dados = await req.json();

        const certificado = JSON.parse(
            readFileSync("./certificado.json","utf8")
        );
        certificado.id_certificado = gerarId();

        certificado.aluno = dados.aluno;

        certificado.curso = dados.curso;

        certificado.carga_horaria = dados.carga_horaria;

        certificado.data_emissao = dados.data_emissao;

        certificado.wallet_aluno = dados.wallet_aluno;

        certificado.status = "CRIADO";

        certificado.hash_pdf = "";

        certificado.ipfs_cid = "";

        certificado.nft = {
            policy_id:"",
            asset_name:certificado.id_certificado,
            unit:"",
            tx_hash:"",
            transfer_tx:""
        };

        certificado.coordenador.assinado = false;
        certificado.reitor.assinado = false;

        certificado.coordenador.txHash = "";
        certificado.reitor.txHash = "";

        writeFileSync(
            "./certificado.json",
            JSON.stringify(certificado,null,2)
        );

        return Response.json({

            sucesso:true,

            mensagem:"Certificado criado.",

            dados:certificado

        });

    }

    catch (err) {

    console.error("ERRO COMPLETO:");
    console.error(err);

    return Response.json(
        {
            sucesso: false,
            erro: String(err)
        },
        {
            status: 500
        }
    );

}

}

    // ==========================
    // ASSINATURA COORDENADOR
    // ==========================
    if (url.pathname === "/api/assinar-coordenador" && req.method === "POST") {

      try {

        const body = await req.json();

        if (body.senha !== "coord123") {

          return Response.json({

            sucesso: false,

            erro: "Senha do coordenador incorreta."

    });

}

        const resultado = await assinarCoordenador();

        return Response.json({
          sucesso: true,
          mensagem: "Coordenador assinou com sucesso.",
          dados: resultado
        });

      } catch (err: any) {

        return Response.json(
          {
            sucesso: false,
            erro: err.message
          },
          {
            status: 500
          }
        );
      }

    }

    // ==========================
    // ASSINATURA REITOR
    // ==========================
    if (url.pathname === "/api/assinar-reitor" && req.method === "POST") {

      try {

        const body = await req.json();

        if (body.senha !== "reitor123") {

          return Response.json({

            sucesso: false,

            erro: "Senha do reitor incorreta."

    });

}

        const resultado = await assinarReitor();

        return Response.json({
          sucesso: true,
          mensagem: "Reitor assinou com sucesso.",
          dados: resultado
        });

      } catch (err: any) {

        return Response.json(
          {
            sucesso: false,
            erro: err.message
          },
          {
            status: 500
          }
        );
      }

    }

    // ==========================
    // MINT NFT
    // ==========================
    if (url.pathname === "/api/mint" && req.method === "POST") {

      try {

        const certificado = JSON.parse(
    readFileSync("./certificado.json", "utf8")
);

    console.log("Gerando HTML...");
    await emitirCertificado(certificado);

    console.log("Gerando PDF...");
    await gerarPDF(certificado);
    

    console.log("Gerando imagem...");
    await gerarImagem(certificado);

      const caminhoPDF =
    `./src/certificados/${certificado.id_certificado}.pdf`;

      console.log("Enviando PDF para o IPFS...");
console.log("Arquivo:", caminhoPDF);

const cid = await uploadPDF(caminhoPDF);

console.log("CID recebido:", cid);

certificado.ipfs_cid = cid;

const caminhoImagem =
    `./src/certificados/${certificado.id_certificado}.png`;

console.log("Enviando imagem para o IPFS...");

const imagemCid =
    await uploadImagem(caminhoImagem);

console.log("CID da imagem:", imagemCid);

certificado.imagem_cid = imagemCid;

console.log("Mintando NFT...");

       const resultado = await mintNFT(certificado);

  // Atualiza o certificado
  certificado.status = "PUBLICADO";
  certificado.hash_pdf = resultado.hashPDF;

  certificado.nft.policy_id = resultado.policyId;
  certificado.nft.unit = resultado.unit;
  certificado.nft.tx_hash = resultado.txHash;

  // Salva no certificado.json
  writeFileSync(
    "./certificado.json",
    JSON.stringify(certificado, null, 2)
);

return Response.json({
  sucesso: true,
  mensagem: "NFT emitido com sucesso.",
  dados: resultado
});

      } catch (err: any) {

        return Response.json(
          {
            sucesso: false,
            erro: err.message
          },
          {
            status: 500
          }
        );
      }

    }

    // ==========================
    // ENTREGA
    // ==========================
    if (url.pathname === "/api/transferir" && req.method === "POST") {

      try {

        const resultado = await transferirNFT();

        return Response.json({
          sucesso: true,
          mensagem: "NFT entregue ao aluno.",
          dados: resultado
        });

      } catch (err: any) {

        return Response.json(
          {
            sucesso: false,
            erro: err.message
          },
          {
            status: 500
          }
        );
      }

    }

    // ==========================
    // 404
    // ==========================

    return new Response("Rota não encontrada.", {
      status: 404
    });

  }

});

console.log(`✅ Servidor rodando em http://localhost:${PORT}`);