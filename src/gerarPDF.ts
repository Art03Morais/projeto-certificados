import puppeteer from "puppeteer";
import path from "path";

export async function gerarPDF(certificado: any) {

    console.log("\n========================================");
    console.log(" GERANDO PDF");
    console.log("========================================");

    const browser = await puppeteer.launch({
        headless: true,
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox"
        ]
    });

    const page = await browser.newPage();

    const htmlPath = "file://" + path.resolve(`./src/certificados/${certificado.id_certificado}.html`);

    await page.goto(htmlPath, {
        waitUntil: "networkidle0"
    });

    const caminhoPDF = `./src/certificados/${certificado.id_certificado}.pdf`;

    await page.pdf({
        path: caminhoPDF,
        format: "A4",
        printBackground: true
    });

    await browser.close();

    console.log("✔ PDF criado!");

    return caminhoPDF;
}