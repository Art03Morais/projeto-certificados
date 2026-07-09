import {
    carteiraCoordenador
} from "./cardano";

import {
    paymentCredentialOf,
    scriptFromNative
} from "@lucid-evolution/utils";

export async function getPolicy() {

    const lucid = await carteiraCoordenador();

    const address =
        await lucid.wallet().address();

    const keyHash =
        paymentCredentialOf(address).hash;

    return scriptFromNative({
        type: "sig",
        keyHash
    });

}