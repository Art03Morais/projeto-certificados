import puppeteer from "puppeteer";
import path from "path";

export async function gerarImagem(certificado: any) {

    console.log("\n========================================");
    console.log(" GERANDO IMAGEM");
    console.log("========================================");

    const browser = await puppeteer.launch({
        headless: true,
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox"
        ]
    });

    const page = await browser.newPage();

    await page.setViewport({
        width: 1400,
        height: 990,
        deviceScaleFactor: 2
    });

    const htmlPath =
        "file://" +
        path.resolve(
            `./src/certificados/${certificado.id_certificado}.html`
        );

    await page.goto(htmlPath, {
        waitUntil: "networkidle0"
    });

    const caminhoImagem =
        `./src/certificados/${certificado.id_certificado}.png`;

    await page.screenshot({
        path: caminhoImagem,
        fullPage: true
    });

    await browser.close();

    console.log("✔ Imagem criada!");

    return caminhoImagem;

}