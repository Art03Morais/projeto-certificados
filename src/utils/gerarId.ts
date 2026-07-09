import { readFileSync, writeFileSync } from "fs";

const CAMINHO = "./src/database/contador.json";

export function gerarId() {

    const contador = JSON.parse(
        readFileSync(CAMINHO, "utf8")
    );

    contador.ultimo++;

    writeFileSync(
        CAMINHO,
        JSON.stringify(contador, null, 4)
    );

    return `CERT-${String(contador.ultimo).padStart(6, "0")}`;
}