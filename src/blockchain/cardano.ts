import { Blockfrost, Lucid } from "@lucid-evolution/lucid";
import dotenv from "dotenv";

dotenv.config();

const provider = new Blockfrost(
    process.env.BLOCKFROST_API_URL!,
    process.env.BLOCKFROST_PROJECT_ID!
);

export async function carteiraCoordenador() {
    const lucid = await Lucid(provider, "Preview");

    lucid.selectWallet.fromSeed(
        process.env.COORDENADOR_SEED_PHRASE!
    );

    return lucid;
}

export async function carteiraReitor() {
    const lucid = await Lucid(provider, "Preview");

    lucid.selectWallet.fromSeed(
        process.env.REITOR_SEED_PHRASE!
    );

    return lucid;
}