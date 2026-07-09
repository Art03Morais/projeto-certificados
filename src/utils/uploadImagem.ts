import { readFileSync } from "fs";
import * as dotenv from "dotenv";

dotenv.config();

export async function uploadImagem(caminhoImagem: string) {

    console.log("Lendo imagem:", caminhoImagem);

    const imagem = readFileSync(caminhoImagem);

    console.log("Imagem lida.");
    console.log("Tamanho:", imagem.length, "bytes");

    const form = new FormData();

    form.append(
        "file",
        new Blob([imagem]),
        "certificado.png"
    );

    console.log("Enviando imagem para Pinata...");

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

        console.log(await resposta.text());

        throw new Error("Falha ao enviar imagem para o IPFS.");

    }

    const json = await resposta.json();

    console.log("CID da imagem:");
    console.log(json.IpfsHash);

    return json.IpfsHash;

}