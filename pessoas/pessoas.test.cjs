const { test } = require("node:test");
const assert = require("node:assert/strict");
const { run, spec, csv, select } = require("./pessoas.js");

test("cenário inicial e exportação do recorte", () => {
  const data=run();
  assert.equal(Object.keys(data.metrics).length,6);
  assert.ok(data.rows.some(row=>typeof row[spec.measure]==="number"));
  const original=structuredClone(data.rows);
  const sorted=select(data.rows,"",0,-1);
  assert.deepEqual(data.rows,original);
  assert.equal(sorted.length,original.length);
  assert.ok(csv(data.cols,sorted).startsWith("\uFEFF"));
  assert.match(csv(["A"],[["=teste"]]), /'=teste/);
  assert.deepEqual(select([["Árvore"],["Lago"]],"arvo"),[["Árvore"]]);
  assert.throws(()=>run(""));
});
test("validação sem eco de identificadores",()=>{
  const r=run();
  assert.equal(r.metrics["Sem alertas"],1);
  assert.equal(r.metrics["CPFs inválidos"],1);
  assert.equal(r.rows[0][3],26);
  assert.doesNotMatch(JSON.stringify(r.rows),/123\.456|Teste|5500/);
});
test("duplicação com outra máscara e data ISO",()=>{
  const [x]=JSON.parse(spec.example);
  const r=run(JSON.stringify([x,{...x,cpf:"12345678909",birthDate:"2000-02-29",phones:[null]}]));
  assert.equal(r.metrics["CPFs repetidos"],2);
  assert.equal(r.rows[1][3],26);
  assert.match(r.rows[1][5],/Tipo 1/);
  assert.throws(()=>run("[null]"));
});
