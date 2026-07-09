import { carteiraCoordenador } from "./blockchain/cardano";

const lucid = await carteiraCoordenador();

const utxos = await lucid.wallet().getUtxos();

console.log(
    JSON.stringify(
        utxos,
        (_, v) => typeof v === "bigint" ? v.toString() : v,
        2
    )
);