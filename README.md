# projeto-certificados

# CertChain

Sistema de Certificados Digitais Baseado em Blockchain utilizando a rede Cardano.

## Sobre o projeto

O CertChain é um sistema desenvolvido para emitir certificados digitais de forma segura utilizando tecnologias Web3.

O sistema permite que uma instituição emita certificados acadêmicos, realize assinaturas digitais do Coordenador e do Reitor, publique o certificado na blockchain Cardano como um NFT e transfira esse NFT para a carteira do aluno.

Além do registro na blockchain, o PDF e a imagem do certificado são armazenados no IPFS, garantindo integridade, autenticidade e facilidade de verificação.

---

## Funcionalidades

- Criação de certificados digitais
- Assinatura do Coordenador
- Assinatura do Reitor
- Autenticação por senha antes das assinaturas
- Geração automática do HTML
- Geração automática do PDF
- Geração automática da imagem do certificado
- Upload do PDF para o IPFS
- Upload da imagem para o IPFS
- Mint de NFT na blockchain Cardano
- Transferência do NFT para a carteira do aluno
- Visualização do certificado na Lace Wallet

---

## Tecnologias utilizadas

- Bun
- TypeScript
- Cardano
- Lucid Evolution
- Blockfrost API
- Puppeteer
- Pinata
- IPFS
- HTML
- CSS
- JavaScript

---

## Estrutura do projeto

```
src/
│
├── assinaturas/
│   ├── assinarCoordenador.ts
│   └── assinarReitor.ts
│
├── blockchain/
│
├── certificados/
│
├── ipfs/
│
├── nft/
│
├── templates/
│
├── utils/
│
├── emitirCertificado.ts
├── gerarPDF.ts
├── server.ts
│
public/
│
certificado.json
```

---

## Fluxo do sistema

1. O Coordenador cria um certificado.
2. O Coordenador realiza sua assinatura digital.
3. O Reitor realiza sua assinatura digital.
4. O sistema gera automaticamente:
   - HTML
   - PDF
   - Imagem do certificado
5. O PDF é enviado ao IPFS.
6. A imagem é enviada ao IPFS.
7. O NFT é criado na blockchain Cardano.
8. O NFT é transferido para a carteira do aluno.

---

## Informações registradas na Blockchain

Cada NFT registra:

- Nome do certificado
- Nome do aluno
- Universidade
- Curso
- Carga horária
- Data de emissão
- Hash SHA-256 do PDF
- CID do PDF
- CID da imagem

---

## Como executar

### 1. Clone o repositório

```bash
git clone https://github.com/SEU-USUARIO/projeto-certificados.git
```

Entre na pasta do projeto:

```bash
cd projeto-certificados
```

---

### 2. Instale as dependências

```bash
bun install
```

---

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto contendo as credenciais necessárias.

Exemplo:

```env
BLOCKFROST_PROJECT_ID=SEU_PROJECT_ID

PINATA_JWT=SEU_TOKEN

COORDENADOR_PASSWORD=123456

REITOR_PASSWORD=654321
```

---

### 4. Execute o servidor

```bash
bun src/server.ts
```

O servidor iniciará em:

```
http://localhost:3000
```

---

### 5. Abra a interface

Abra o arquivo:

```
public/index.html
```

ou utilize um servidor local para servir os arquivos da pasta `public`.

---

## Demonstração

Durante a execução é possível:

- Criar certificados;
- Assinar como Coordenador;
- Assinar como Reitor;
- Gerar PDF automaticamente;
- Gerar imagem automaticamente;
- Enviar arquivos para o IPFS;
- Criar NFT na Cardano;
- Transferir NFT para a Lace Wallet do aluno.

---

## Trabalhos futuros

- Login institucional
- Integração com universidades
- Smart Contracts para automação das regras
- Assinaturas utilizando carteiras reais
- Aplicativo de validação pública
- Aplicativo para alunos
- Suporte a múltiplas universidades

---

## Autor

**Arthur Morais**

Projeto desenvolvido para a disciplina **Projetos Transversais I** utilizando a blockchain Cardano.
