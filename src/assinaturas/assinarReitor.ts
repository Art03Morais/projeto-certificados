import { readFileSync, writeFileSync } from "fs";
import { carteiraReitor } from "../blockchain/cardano";

export async function assinarReitor() {

    const certificado = JSON.parse(
        readFileSync("./certificado.json", "utf8")
    );

    if (!certificado.coordenador.assinado) {
        throw new Error("O coordenador precisa assinar primeiro.");
    }

    if (certificado.reitor.assinado) {
        return {
            txHash: certificado.reitor.txHash
        };
    }

    const lucid = await carteiraReitor();

    const address = await lucid.wallet().address();

    const tx = await lucid
        .newTx()
        .attachMetadata(777, {
            certificado: certificado.id_certificado,
            assinatura: "REITOR",
            data: new Date().toISOString()
        })
        .pay.ToAddress(address, {
            lovelace: 2_000_000n
        })
        .complete();

    const signed = await tx.sign.withWallet().complete();

    const txHash = await signed.submit();

    certificado.reitor.assinado = true;
    certificado.reitor.txHash = txHash;

    writeFileSync(
        "./certificado.json",
        JSON.stringify(certificado, null, 4)
    );

    return { txHash };
}