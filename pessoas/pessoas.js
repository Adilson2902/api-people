// Núcleo independente para uso local no navegador ou Node.js.
"use strict";
const laboratorio = (() => {
  const spec = {
    "id": "pessoas",
    "example": "[\n {\"firstName\":\"Pessoa\",\"lastName\":\"Teste\",\"cpf\":\"123.456.789-09\",\"birthDate\":\"29-02-2000\",\"phones\":[{\"type\":\"MOBILE\",\"number\":\"+5500000000000\"}]},\n {\"firstName\":\"B\",\"lastName\":\"Teste\",\"cpf\":\"00000000000\",\"birthDate\":\"2026-02-30\",\"phones\":[]}\n]",
    "params": [
      [
        "date",
        "Data de referência",
        "2027-01-01"
      ],
      [
        "min",
        "Idade mínima",
        0,
        0,
        120,
        1
      ],
      [
        "birth",
        "Nascimento",
        "Opcional",
        [
          "Opcional",
          "Obrigatório"
        ]
      ]
    ],
    "measure": 2,
    "max": 200000
  };
  function check(ok, message) {
    if (!ok) throw new Error(message);
  }
  const round = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const sum = list => list.reduce((n,x) => n+x, 0);
  const mean = list => list.length ? sum(list) / list.length : 0;
  const fold = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function number(x, min=-1e9, max=1e9, integer=false) {
    const text=String(x).trim().replace(",",".");
    const n=Number(text);
    check(/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text) && n>=min && n<=max && (!integer || Number.isInteger(n)),
      "Informe "+(integer?"um inteiro":"um número")+" de "+min+" a "+max+".");
    return n;
  }
  function date(s) {
    const d=Date.parse(s+"T00:00:00Z");
    check(/^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(d) && new Date(d).toISOString().startsWith(s),
      "Informe uma data válida no formato AAAA-MM-DD.");
    return d/86400000;
  }

  function compute(input, p) {
    let data;
    try { data=JSON.parse(input); } catch { throw Error("JSON inválido. Confira as aspas e vírgulas."); }
    const object=x=>x!==null && typeof x==="object" && !Array.isArray(x);

    const records=Array.isArray(data)?data:[data];
    check(records.length && records.length<=500 && records.every(object),"Use de 1 a 500 objetos JSON.");
    const counts=list=>{
      const map=new Map();
      for(const v of list) if(v) map.set(v,(map.get(v)||0)+1);
      return map;
    };

    const ref=date(p.date), types=["HOME","MOBILE","COMMERCIAL"];
    function cpf(s) {
      if(typeof s!=="string"||!/^(\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(s)) return "";
      const d=s.replace(/\D/g,"");
      if(/^(\d)\1+$/.test(d)) return "";
      for(let end=9;end<=10;end++) {
        let t=0;
        for(let i=0;i<end;i++) t+=Number(d[i])*(end+1-i);
        if((t*10%11)%10!==Number(d[end])) return "";
      }
      return d;
    }
    const keys=records.map(x=>cpf(x.cpf)), usage=counts(keys);
    let invalid=0, repeated=0, phoneCount=0;
    const ages=[];
    const rows=records.map((x,i)=>{
      const issues=[];
      for(const key of ["firstName","lastName"]) {
        const s=x[key];
        if(typeof s!=="string"||!s.trim()||s.length<2||s.length>100) issues.push(key);
      }
      if(!keys[i]) {issues.push("CPF inválido"); invalid++;}
      else if(usage.get(keys[i])>1) {issues.push("CPF repetido"); repeated++;}
      let age="—";
      if(x.birthDate!=null) {
        try {
          const iso=x.birthDate.trim().replace(/^(\d{2})-(\d{2})-(\d{4})$/,"$3-$2-$1");
          if(date(iso)>ref) issues.push("Nascimento futuro");
          else {
            age=Number(p.date.slice(0,4))-Number(iso.slice(0,4))-(p.date.slice(5)<iso.slice(5)?1:0);
            ages.push(age); if(age<p.min) issues.push("Idade insuficiente");
          }
        } catch { issues.push("Data inválida"); }
      } else if(p.birth==="Obrigatório"||p.min) issues.push("Nascimento ausente");
      const phones=Array.isArray(x.phones)?x.phones:[];
      phoneCount+=phones.length;
      if(!phones.length) issues.push("Sem telefone");
      phones.forEach((f,j)=>{
        if(!types.includes(f?.type)) issues.push("Tipo "+(j+1));
        const s=f?.number;
        if(typeof s!=="string"||!s.trim()||s.length<13||s.length>14) issues.push("Número "+(j+1));
      });
      return [i+1,issues.length?"Revisar":"OK",issues.length,age,phones.length,issues.join(", ")||"—"];
    });
    return {metrics:{"Sem alertas":rows.filter(x=>!x[2]).length,"Pessoas":rows.length,"CPFs inválidos":invalid,"CPFs repetidos":repeated,
      "Telefones":phoneCount,"Idade média":ages.length?round(mean(ages)):"—"},
      cols:["Posição","Situação","Alertas","Idade","Telefones","Campos a revisar"],rows,
      note:"Cada posição corresponde ao objeto na entrada, a partir de 1. Os números após Tipo e Número indicam a posição do telefone."};
  }

  function run(input=spec.example, options={}) {
    check(typeof input==="string" && input.trim().length>0 && input.length<=spec.max,
      "Informe dados de entrada dentro do limite indicado.");
    const p={};
    for (const [key,label,value,lo,hi,step] of spec.params) {
      const raw=options[key] ?? value;
      if (Array.isArray(lo)) {
        check(lo.includes(raw),"Escolha uma opção para "+label+".");
        p[key]=raw;
      } else if (typeof value==="number") {
        p[key]=number(raw,lo,hi,step===1);
      } else {
        p[key]=String(raw).trim();
        check(p[key].length<=100,"Reduza o campo "+label+".");
      }
    }
    const output=compute(input.trim(),p);
    check(output.rows.length && output.rows.length<=5000,"A análise deve produzir de 1 a 5000 linhas.");
    check(output.rows.every(row=>row.length===output.cols.length),"A tabela tem dimensões inconsistentes.");
    check([...Object.values(output.metrics), ...output.rows.flat()].every(v=>typeof v!=="number" || Number.isFinite(v)),
      "Os valores ultrapassaram a precisão disponível.");
    return output;
  }
  function csv(cols,rows) {
    const cell=v=>{
      let s=String(v);
      if(typeof v==="string" && /^[\s\uFEFF]*[=+@-]/u.test(s)) s="'"+s;
      return '"'+s.replaceAll('"','""')+'"';
    };
    return "\uFEFF"+[cols,...rows].map(row=>row.map(cell).join(";")).join("\r\n");
  }
  function select(rows,term="",column=-1,direction=1) {
    const wanted=fold(term.trim());
    const filtered=rows.filter(row=>row.some(value=>fold(value).includes(wanted)));
    if(column>=0) filtered.sort((a,b)=>direction * (typeof a[column]==="number" && typeof b[column]==="number"
      ? a[column]-b[column] : String(a[column]).localeCompare(String(b[column]),"pt-BR",{numeric:true})));
    return filtered;
  }
  return {spec,run,csv,select};
})();
if (typeof module !== "undefined") module.exports=laboratorio;
