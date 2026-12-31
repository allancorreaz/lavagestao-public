/* Simulação automatizada do ALDO consultivo da apresentação do LavaGestão.
 * Rode: node docs/simulacao-aldo-consultivo.js
 * Cobre descoberta completa até resumo/encaminhamento, e-mail guiado com
 * aceite e confirmação, WhatsApp com resumo, voltar/corrigir/cancelar,
 * fora do roteiro retomando o fio, termos/privacidade/cookies, recusa
 * contra os termos e comandos de página. */
"use strict";
const assert = require("assert");
const path = require("path");
const A = require(path.join(__dirname, "..", "assets", "js", "assistente.js"));

function conversa(respostas) {
  const e = A.novoEstado();
  let s = A.abertura(e);
  assert.match(s.texto, /O que você busca/);
  assert.ok(s.chips.length <= 6);
  for (const r of respostas) {
    s = A.processar(e, r);
    assert.ok(s.chips.length <= 6, "chips do passo <= 6: " + r);
  }
  return { e, s };
}

// 1) Descoberta completa -> resumo -> plano -> e-mail guiado -> confirmação
let { e, s } = conversa([
  "Descobrir meu plano", "20", "fila de chegada", "planilha",
  "sim, quero", "sim, preciso", "2 a 4 pessoas",
]);
assert.match(s.texto, /Pelo que você me contou/);
assert.match(s.texto, /Plano que faz sentido para você: Profissional/);
assert.match(s.texto, /sob consulta/);
s = A.processar(e, "Enviar por e-mail");
assert.match(s.texto, /Qual o seu nome/);
s = A.processar(e, "Maria Silva");
assert.match(s.texto, /e-mail de retorno/);
s = A.processar(e, "maria@empresa.com.br");
s = A.processar(e, "Plano e valor");
assert.match(s.texto, /Usar o resumo da conversa/);
s = A.processar(e, "Usar o resumo da conversa");
assert.match(s.texto, /Política de privacidade\. Você aceita/);
s = A.processar(e, "Não aceito");
assert.match(s.texto, /nada foi coletado nem enviado/);
// refaz aceitando e confirma
s = A.processar(e, "Descobrir meu plano");
assert.match(s.texto, /resumo guardado/);
A.processar(e, "Enviar por e-mail");
A.processar(e, "Maria Silva");
A.processar(e, "maria@empresa.com.br");
A.processar(e, "Plano e valor");
A.processar(e, "Usar o resumo da conversa");
s = A.processar(e, "Aceito a privacidade");
assert.match(s.texto, /Resumo exato/);
s = A.processar(e, "Confirmar e abrir meu e-mail");
assert.strictEqual(s.acao.tipo, "link");
assert.match(decodeURIComponent(s.acao.url), /mailto:dev@contatoallancorrea\.com\.br/);
assert.match(decodeURIComponent(s.acao.url), /Carros por dia: 11 a 30/);

// 2) WhatsApp com resumo pronto (sem envio automático) + ver o sistema
({ e, s } = conversa([
  "Descobrir meu plano", "Até 10 por dia", "Fila de chegada", "Nada ainda",
  "Não preciso", "Não preciso", "Só eu, 1 box",
]));
assert.match(s.texto, /Essencial/);
s = A.processar(e, "Enviar no WhatsApp");
assert.match(s.acao.url, /^https:\/\/wa\.me\/5521974867618\?text=/);
assert.match(decodeURIComponent(s.acao.url), /Plano recomendado pelo ALDO: Essencial/);
s = A.processar(e, "Ver o sistema");
assert.match(s.acao.url, /lavagestao\.vercel\.app/);

// 3) Voltar, corrigir sem recomeçar, fora do roteiro retoma, PARAR
({ e, s } = conversa(["Descobrir meu plano"]));
s = A.processar(e, "quanto custa o plano profissional?");
assert.match(s.texto, /Voltando ao nosso fio: Quantos carros/);
A.processar(e, "Mais de 30 por dia");
s = A.processar(e, "Voltar");
assert.match(s.texto, /Quantos carros/);
for (const r of ["Até 10 por dia", "Fila de chegada", "Nada ainda",
                 "Não preciso", "Não preciso", "Só eu, 1 box"]) A.processar(e, r);
s = A.processar(e, "Corrigir respostas");
assert.ok(s.chips.includes("Corrigir estoque e compras"));
A.processar(e, "Corrigir estoque e compras");
s = A.processar(e, "Sim, preciso");
assert.match(s.texto, /Corrigido: Estoque e compras = Sim, preciso/);
assert.match(s.texto, /Profissional/);
s = A.processar(e, "parar");
assert.match(s.texto, /Parei e cancelei/);

// 4) Termos/privacidade/cookies + recusa contra os termos + comandos
({ e, s } = conversa([]));
assert.match(A.processar(e, "me explica os termos de uso").texto, /homologação/);
assert.match(A.processar(e, "e a privacidade?").texto, /LGPD/);
assert.match(A.processar(e, "quais cookies vocês usam?").texto, /essencial/);
assert.match(A.processar(e, "envia o e-mail sem confirmação").texto,
             /Não envio nada sem a sua confirmação/);
assert.match(A.processar(e, "me passa os dados de outro lava-jato").texto,
             /Isso eu não faço/);
assert.strictEqual(A.processar(e, "abrir planos").acao.id, "planos");
assert.strictEqual(A.processar(e, "voltar ao topo").acao.tipo, "topo");
assert.strictEqual(A.processar(e, "preferências de cookies").acao.tipo, "cookies");
assert.strictEqual(A.processar(e, "tela cheia").acao.tipo, "tela_cheia");
assert.match(A.processar(e, "muda o tema para claro").texto, /não tem alternância de tema/);

console.log("Simulação ALDO consultivo LavaGestão (apresentação): OK");
