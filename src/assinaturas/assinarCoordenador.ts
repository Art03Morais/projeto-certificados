import { readFileSync, writeFileSync } from "fs";
import { carteiraCoordenador } from "../blockchain/cardano";

export async function assinarCoordenador() {

    const certificado = JSON.parse(
        readFileSync("./certificado.json", "utf8")
    );

    if (certificado.coordenador.assinado) {
        return {
            txHash: certificado.coordenador.txHash
        };
    }

    const lucid = await carteiraCoordenador();

    const address = await lucid.wallet().address();

    const tx = await lucid
        .newTx()
        .attachMetadata(777, {
            certificado: certificado.id_certificado,
            assinatura: "COORDENADOR",
            data: new Date().toISOString()
        })
        .pay.ToAddress(address, {
            lovelace: 2_000_000n
        })
        .complete();

    const signed = await tx.sign.withWallet().complete();

    const txHash = await signed.submit();

    certificado.coordenador.assinado = true;
    certificado.coordenador.txHash = txHash;

    writeFileSync(
        "./certificado.json",
        JSON.stringify(certificado, null, 4)
    );

    return { txHash };
}