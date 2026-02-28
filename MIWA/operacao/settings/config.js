//kawakizinho domina hahaha\\

const { downloadContentFromMessage } = require('@whiskeysockets/baileys');

// MÓDULOS ABAIXO.. 

const path = require('path');
const fs = require('fs-extra');
const fetch = require('node-fetch');
const colors = require("colors");
const moment = require('moment-timezone');

// FUNÇÕES ABAIXO... 

const { chyt, upload, nit, supre } = require('../../arquivos/funcoes/functions.js');

const allvaluerent = path.join(__dirname, './valores.json');
const valores = JSON.parse(fs.readFileSync(allvaluerent, 'utf8'));

const { sendButton, EnvButton, sendRoulette } = require(`./botoes.js`)

// FUNÇÃO DO BAILES PRA PUXAR MÍDIA ENVIADA, E EXECUTAR AÇÃO..
const getFileBuffer = async (mediakey, MediaType) => {
  
const stream = await downloadContentFromMessage(mediakey, MediaType);

let buffer = Buffer.from([]);
for await(const chunk of stream) {
buffer = Buffer.concat([buffer, chunk]);
}
return buffer;
};

// Tudo abaixo await sleep(1000) vai demorar 1 segundo pra funcionar, 1000 é igual 1 segundo..
const sleep = async (ms) => {return new Promise(resolve => setTimeout(resolve, ms));
};

function saveJSON(inter, caminho){
fs.writeFileSync(caminho, JSON.stringify(inter, null, 2))}

const isJsonIncludes = (json, value) => {
if(JSON.stringify(json).includes(value)) return true
return false
}

const alerandom = (nmr) => {
return Math.floor(Math.random()*nmr)
}

var letras = `abcdefghijklmnopqrstuvwxyz`

const randomLetra = letras[alerandom(letras.length)].toUpperCase()

const pushnamesPath = path.join(__dirname, 'pushnames.json');

if (!fs.existsSync(pushnamesPath)) {
  fs.writeFileSync(pushnamesPath, '{}'); // criar arquivo vazio
}

const pushnames = JSON.parse(fs.readFileSync(pushnamesPath, 'utf8'));

const getname = (nmr) => {
  buscar = nmr.includes(`@s.whatsapp.net`) ? nmr : nmr.replace(new RegExp("[()+-/ +/]", "gi"), "") + `@s.whatsapp.net`
  kawakizinho = JSON.stringify(pushnames).includes(buscar) ? pushnames[pushnames.map(i => i.id).indexOf(buscar)].nick : "usuário"
  return kawakizinho
}

const addNumberMais = (nmr) => {
  usu = (nmr.includes("@s.whatsapp.net") ? nmr : identArroba(nmr)).split("@")[0]
  return "+" + usu.slice(0, 2) + " " + usu.slice(2, 4) + " " + usu.slice(4, usu.length - 4) + "-" + usu.slice(usu.length - 4, usu.length)
}

const identArroba = (txt) => {
  txt = String(txt);
  return txt.includes('@') ? txt.split('@')[1].replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net" : txt.replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net"
}

const rmLetras = (txt) => {
  return txt.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "");
}

const contarDias = (dias) => {
  if(!dias.includes("/")) return "Tem que colocar em /, ex: 01/01/2024"
  barra = 0
  for(i of dias) {
    if(i == "/") barra += 1
  }
  if(barra <= 0 || barra > 2) return "Revise o formato da data pfvr... Receio que você não tenha colocado o formato correto DD/MM/YYYY"
  var [aa, bb, cc] = dias.split("/")
  year = cc.length == 2 ? "20" + cc : cc
  if(Number(aa) < 1 || Number(aa) > 31) return `Os dias vão de 1 até no mxm 31`
  if(Number(bb) < 1 || Number(bb) > 12) return `Os meses vão de 1 até no mxm 12`
  if(Number(year) < 1 || Number(aa) > 100000000) return `Os anos vão de 1 até no mxm 100000000`
  day = Number(year) * 365
  day += Number(bb) * 30
  day += Number(aa)
  return day
}

const converterDias = (dias) => {
  nmr = Number(dias)
  if(nmr < 0) return "A quantidade de dias precisa ser ≥ 0"
  year = (nmr - (nmr % 365)) / 365
  mm = ((nmr % 365) - ((nmr % 365) % 30)) / 30
  day = (nmr % 365) % 30
  txt = year > 0 ? year + ` Ano${year != 1 ? "s" : ""}${day > 0 ? mm > 0 ? ", " : " e " : "  "}` : ``
  txt += mm > 0 ? mm + ` M${mm != 1 ? "eses" : "ês"}${day > 0 ? " e " : "  "}` : ``
  txt += day > 0 ? day + ` Dia${day != 1 ? "s" : ""}  ` : ``
  return txt.slice(0, txt.length - 2)
}

const contarMin = (base_a) => {
  if(contar(String(base_a), `:`) != 1) return `É necessário o uso dos : no horário, seguindo apenas horas e minutos`
  var [a, b] = base_a.split(':')
  return Number(Number(a) * 60) + Number(b)
}

const converterMin = (base_b) => {
  if(Number(base_b) === 0) return `00:00`
  if(!Number(base_b)) return `Precisa ser um número`
  nmr = Number(base_b)
  b = nmr % 60
  a = (nmr - b) / 60
  return `${a < 10 ? `0` + a : a}:${b < 10 ? `0` + b : b}`
}

const sendHours = (formato) => {moment.locale("pt")
return moment.tz('America/Sao_Paulo').format(formato)}

const sendFutureTime = (dados) => {
  hr = moment.tz('America/Sao_Paulo')
  for(i of dados) {
    hr = hr.add(i.valor, i.type)
  }
  return hr.calendar()
}

module.exports = { sendHours, isJsonIncludes, allvaluerent, colors, getname, contarDias, alerandom, letras, randomLetra, addNumberMais, identArroba, sendButton, sleep, contarMin, moment, sendFutureTime, saveJSON, rmLetras, getFileBuffer }