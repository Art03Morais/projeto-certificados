# CertChain

Sistema de Certificados Digitais utilizando Blockchain Cardano.

## Descrição

O CertChain é um sistema desenvolvido para emissão, autenticação e entrega de certificados digitais utilizando a blockchain Cardano.

O projeto permite que um certificado seja:

- Criado pelo coordenador;
- Assinado digitalmente pelo coordenador;
- Assinado digitalmente pelo reitor;
- Convertido em PDF;
- Publicado no IPFS;
- Transformado em NFT;
- Transferido para a carteira do aluno.

Cada certificado possui um NFT único contendo seus metadados e um link para o PDF armazenado no IPFS.

---

# Tecnologias utilizadas

- TypeScript
- Bun
- Cardano
- Lucid Evolution
- Blockfrost
- Puppeteer
- Pinata IPFS
- HTML
- CSS
- JavaScript

---

# Estrutura do projeto

```
src/
 ├── assinaturas/
 ├── blockchain/
 ├── certificados/
 ├── ipfs/
 ├── nft/
 ├── templates/
 ├── utils/
 └── server.ts
```

---

# Pré-requisitos

Instalar:

- Bun
- Node.js
- Carteira Lace
- Conta Blockfrost
- Conta Pinata

---

# Configuração

Criar um arquivo `.env` contendo:

```
BLOCKFROST_API_KEY=...
PINATA_JWT=...
```

---

# Instalação

Clone o projeto

```
git clone <link-do-repositorio>
```

Entre na pasta

```
cd projeto-certificados
```

Instale as dependências

```
bun install
```

---

# Executando

Inicie o servidor

```
bun src/server.ts
```

Abra o navegador

```
http://localhost:3000
```

---

# Fluxo do sistema

1. Criar certificado
2. Assinatura do Coordenador
3. Assinatura do Reitor
4. Geração do HTML
5. Geração do PDF
6. Geração da imagem
7. Upload do PDF para o IPFS
8. Upload da imagem para o IPFS
9. Mintagem do NFT
10. Transferência do NFT para a carteira do aluno

---

# Funcionalidades

- Emissão de certificados
- Assinaturas digitais
- Publicação em IPFS
- NFT na blockchain Cardano
- Visualização da imagem do NFT
- Transferência para o aluno
- Senha para autorização das assinaturas

---

# Autor

Arthur Morais