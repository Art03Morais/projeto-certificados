import { carteiraCoordenador } from "./blockchain/cardano";

const lucid = await carteiraCoordenador();

console.log(await lucid.wallet().address());