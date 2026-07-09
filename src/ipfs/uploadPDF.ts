import { readFileSync } from "fs";
import * as dotenv from "dotenv";

dotenv.config();

export async function uploadPDF(caminhoPDF: string) {

    console.log("Lendo PDF:", caminhoPDF);

    const pdf = readFileSync(caminhoPDF);

    console.log("PDF lido.");
    console.log("Tamanho:", pdf.length, "bytes");

    const form = new FormData();

    form.append(
        "file",
        new Blob([pdf]),
        "certificado.pdf"
    );

    console.log("Enviando para Pinata...");

    const resposta = await fetch(
        "https://api.pinata.cloud/pinning/pinFileToIPFS",
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.PINATA_JWT}`
            },
            body: form
        }
    );

    console.log("Resposta recebida da Pinata.");

    if (!resposta.ok) {

        console.log("Erro da Pinata:");
        console.log(await resposta.text());

        throw new Error("Falha ao enviar para o IPFS.");

    }

    const json = await resposta.json();

    console.log("CID:", json.IpfsHash);

    return json.IpfsHash;
}