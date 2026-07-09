import { readFileSync, writeFileSync } from "fs";

import { carteiraCoordenador } from "../blockchain/cardano";

export async function transferirNFT() {

    console.log("\n========================================");
    console.log(" TRANSFERINDO NFT AO ALUNO");
    console.log("========================================");

    const certificado = JSON.parse(
        readFileSync("./certificado.json", "utf8")
    );

    if (certificado.status === "ENTREGUE") {
        throw new Error("Este certificado já foi entregue.");
    }

    const lucid = await carteiraCoordenador();

    const unit = certificado.nft.unit;

    console.log("NFT:");
    console.log(unit);

    console.log("Buscando UTxOs...");

    const utxos =
        await lucid.wallet().getUtxos();

    const nftUtxo =
        utxos.find(
            (u) => u.assets[unit] === 1n
        );

    if (!nftUtxo) {
        throw new Error("NFT não encontrado na carteira do coordenador.");
    }

    console.log("UTxO encontrado:");
    console.log(nftUtxo.txHash);

    console.log("Criando transação...");

    const tx = await lucid
        .newTx()
        .collectFrom([nftUtxo])
        .pay.ToAddress(
            certificado.wallet_aluno,
            {
                lovelace: 2_000_000n,
                [unit]: 1n
            }
        )
        .complete();

    console.log("Assinando...");

    const signed =
        await tx.sign.withWallet().complete();

    console.log("Enviando...");

    const txHash =
        await signed.submit();

    console.log("Transferência concluída!");

    certificado.status = "ENTREGUE";
    certificado.nft.transfer_tx = txHash;

    writeFileSync(
        "./certificado.json",
        JSON.stringify(certificado, null, 4)
    );

    return {
        txHash
    };

}

if (import.meta.main) {
    transferirNFT().catch(console.error);
}