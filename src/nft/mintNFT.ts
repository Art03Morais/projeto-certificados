import { createHash } from "crypto";
import { readFileSync } from "fs";

import { carteiraCoordenador } from "../blockchain/cardano";
import { getPolicy } from "../blockchain/policy";

import {
    mintingPolicyToId
} from "@lucid-evolution/utils";

export async function mintNFT(certificado: any) {

    console.log("\n========================================");
    console.log(" ENTROU NO MINT");
    console.log("========================================");

    const pdf = readFileSync(
        `./src/certificados/${certificado.id_certificado}.pdf`
    );

    const hashPDF = createHash("sha256")
        .update(pdf)
        .digest("hex");

    const lucid = await carteiraCoordenador();

    const coordenadorAddress =
        await lucid.wallet().address();

    console.log("Carteira do coordenador:");
    console.log(coordenadorAddress);

    const policy =
        await getPolicy();

    const policyId =
        mintingPolicyToId(policy);

    console.log("Policy ID:");
    console.log(policyId);

    const assetName =
        certificado.id_certificado;

    const assetNameHex =
        Buffer.from(assetName).toString("hex");

    const unit =
        policyId + assetNameHex;

    console.log("Asset Unit:");
    console.log(unit);

    const metadata = {
    [policyId]: {
        [assetName]: {

            name: assetName,

            image: `ipfs://${certificado.imagem_cid}`,

            mediaType: "image/png",

            description:
                "Certificado Digital emitido pela Universidade.",

            files: [
                {
                    name: `${assetName}.pdf`,
                    mediaType: "application/pdf",
                    src: `ipfs://${certificado.ipfs_cid}`
                }
            ],

            aluno: certificado.aluno,

            universidade: certificado.universidade,

            curso: certificado.curso,

            cargaHoraria: certificado.carga_horaria,

            dataEmissao: certificado.data_emissao,

            hashPDF

        }
    }
};

    console.log("Criando transação...");

    const utxos = await lucid.wallet().getUtxos();

console.log("UTxOs disponíveis:");
for (const u of utxos) {
    console.log(
        u.txHash,
        "#",
        u.outputIndex,
        Object.fromEntries(
            Object.entries(u.assets).map(([k, v]) => [k, v.toString()])
        )
    );
}

    const tx = await lucid
        .newTx()
        .attachMetadata(721, metadata)
        .mintAssets({
            [unit]: 1n
        })
        .attach.MintingPolicy(policy)
        .pay.ToAddress(
            coordenadorAddress,
            {
                lovelace: 2_000_000n,
                [unit]: 1n
            }
        )
        .complete();

    console.log("Transação criada.");

    console.log("Assinando...");

    const signed =
        await tx.sign.withWallet().complete();

    console.log("Transação assinada.");

    console.log("SUBMETENDO...");

    const txHash =
        await signed.submit();

    console.log("TX HASH:");
    console.log(txHash);

    console.log("NFT emitido com sucesso!");

    return {
        txHash,
        policyId,
        unit,
        hashPDF
    };

}