import { readFileSync, writeFileSync } from "fs";

export async function emitirCertificado(certificado: any) {

    console.log("\n========================================");
    console.log(" GERANDO CERTIFICADO HTML");
    console.log("========================================");

    let html = readFileSync(
        "./templates/certificado.html",
        "utf8"
    );

    html = html.replace(/{{id_certificado}}/g, certificado.id_certificado);
    html = html.replace(/{{universidade}}/g, certificado.universidade);
    html = html.replace(/{{aluno}}/g, certificado.aluno);
    html = html.replace(/{{curso}}/g, certificado.curso);
    html = html.replace(/{{carga_horaria}}/g, certificado.carga_horaria);
    html = html.replace(/{{data_emissao}}/g, certificado.data_emissao);
    html = html.replace(/{{status}}/g, certificado.status);

    html = html.replace(
        /{{status_coordenador}}/g,
        certificado.coordenador.assinado
            ? "✅ Assinado digitalmente"
            : "❌ Não assinado"
    );

    html = html.replace(
        /{{status_reitor}}/g,
        certificado.reitor.assinado
            ? "✅ Assinado digitalmente"
            : "❌ Não assinado"
    );

    const caminhoHTML = `./src/certificados/${certificado.id_certificado}.html`;

    writeFileSync(caminhoHTML, html);

    console.log("✔ HTML criado!");

    return caminhoHTML;
}