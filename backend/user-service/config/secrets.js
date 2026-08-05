// config/secrets.js

const fs = require("fs");

// =========================
// DESENVOLVIMENTO LOCAL
// =========================
require("dotenv").config();

function getSecret(name) {
  return process.env[name];
}

// =========================
// PRODUÇÃO (AWS Fargate)
// =========================

// function getSecret(name) {
//   return process.env[name];
// }

// Caso futuramente queira usar arquivos de segredo (Docker Swarm/Kubernetes),
// basta trocar pela implementação abaixo:
//
// function getSecret(name) {
//   try {
//     return fs.readFileSync(`/run/secrets/${name}`, "utf8").trim();
//   } catch {
//     return process.env[name];
//   }
// }

module.exports = { getSecret };
