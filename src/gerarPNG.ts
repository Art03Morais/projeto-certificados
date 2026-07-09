import puppeteer from "puppeteer";
import path from "path";
import { readFileSync } from "fs";

async function main() {

    const certificado = JSON.parse(
        readFileSync("./certificado.json","utf8")
    );

    const browser = await puppeteer.launch({
        headless: true,
        args:[
            "--no-sandbox",
            "--disable-setuid-sandbox"
        ]
    });

    const page = await browser.newPage();

    await page.setViewport({
        width: 1200,
        height: 900
    });

    const htmlPath = "file://" + path.resolve(`./src/certificados/${certificado.id_certificado}.html`);

    await page.goto(htmlPath,{
        waitUntil:"networkidle0"
    });

    await page.screenshot({
        path: `./src/certificados/${certificado.id_certificado}.png`,
        fullPage:true
    });

    await browser.close();

    console.log("--------------------------------");
    console.log("Imagem PNG criada.");
    console.log("--------------------------------");

}

main();