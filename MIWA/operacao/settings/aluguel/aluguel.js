const fs = require("fs");

const { sendHours, saveJSON, isJsonIncludes, alerandom, letras, randomLetra, addNumberMais, identArroba, sendButton, sleep, contarMin, moment, sendFutureTime, allvaluerent, colors } = require("../config.js")

const { NomeDoBot, ownerName, prefix, ownerNumber } = require("../../../configs/configs.json");

//================GRUPOS==============\\

const groupspath = `./operacao/settings/aluguel/grupos.json`

if(!fs.existsSync(groupspath)) {saveJSON([{id: "@kawavk7", save: sendHours("MM"), gps: []}], groupspath)}

const grupos = JSON.parse(fs.readFileSync(groupspath))

function saveGroupsRent() {saveJSON(grupos, groupspath)}

const isSaveGroup = (from) => {
  nmr = 0
  for(i of grupos) {
    if(from == i.id) nmr += 1
  }
  return nmr > 0 ? true : false
}

const getSaveGroup = (from) => {
  nmr = -1
  caixa = []
  for(i of grupos) {
    nmr += 1
    if(from == i.id) caixa.push(nmr)
  }
  if(caixa.length > 0) {
    AB = caixa[0]
    return grupos[AB]
  }
}

function addGroupInRent(from, validado = false) {
  sn = validado != true && validado != false ? false : validado
  if(!isSaveGroup(from)) {
    grupos.push({id: from, limite: 3, validado: sn})
    saveGroupsRent()
  } else {
    getSaveGroup(from).validado = sn
    saveGroupsRent()
  }
}

function rmGroupInRent(from) {
  nmr = -1
  caixa = []
  for(i of grupos) {
    nmr += 1
    if(from == i.id) caixa.push(nmr)
  }
  if(caixa.length > 0) {
    AB = caixa[0]
    grupos.splice(AB, 1)
    saveGroupsRent()
  }
}

//================ALUGUEL==============\\

const rentpath = `./operacao/settings/aluguel/aluguel.json`

if(!fs.existsSync(rentpath)) {saveJSON([], rentpath)}

const aluguel = JSON.parse(fs.readFileSync(rentpath))

function saveRent() {saveJSON(aluguel, rentpath)}

const sendTimeDay = (nmr) => {
  if(Number(nmr) > 1) {
    return `${Number(nmr)} dias`
  } else {
    hh = Number(sendHours('HH'))
    mm = Number(sendHours('mm'))
    ss = Number(sendHours('ss'))
    txt = `${60 - ss} segundo${ss < 59 ? 's' : ''}`
    if(mm < 59) txt = `${60 - mm} minutos`
    if(hh < 23) txt = `${24 - hh} horas`
    return txt
  }
}

const sendTimeHours = (txt) => {
  nmr = Number(txt)
  if(nmr <= 36) return `${nmr} hora${nmr != 1 ? `s` : ``}`
  dias = Number(nmr / 24).toFixed(0)
  return `${dias} dia${dias != 1 ? `s` : ``}`
}

const sendLetterTime = (txt) => {
  nmr = Number(txt)
  if(nmr <= 36) return `${nmr}h`
  dias = Number(nmr / 24).toFixed(0)
  return `${dias}d`
}

const isGroupInRent = (from) => {
  AB = aluguel.map(i => i.id).indexOf(from)
  if(AB >= 0) return true
  return false
}

const getGroupRent = (from) => {
  AB = aluguel.map(i => i.id).indexOf(from)
  return aluguel[AB]
}

const valoresDeAluguel = allvaluerent.aluguel || {};
const valoresDeAluguelArray = Object.values(valoresDeAluguel);

const getValuesRent = (nmr) => {
  const valor = Object.values(valoresDeAluguel).find((v) => v && v.tempo === Number(nmr));
  return valor || { tempo: 0, valor: 0 };
}

async function addRent(from, matheuzinho, horas, transf) {
  transferencia = transf != undefined ? transf : 2
  addGroupInRent(from, true)
  if(!isJsonIncludes(aluguel, from)) {
    aluguel.push({
      id: from,
      nome: '',
      tempo: horas,
      totalRent: horas,
      horario: sendHours("HH:mm"),
      cliente: matheuzinho,
      save: Number(sendHours(horas > 48 ? "DD" : "HH")),
      transferir: transferencia,
      cortesia: false
    })
    saveRent()
  } else {
    AB = aluguel.map(i => i.id).indexOf(from)
    aluguel[AB].cortesia = false
    if(matheuzinho != undefined) aluguel[AB].cliente = matheuzinho
    aluguel[AB].totalRent = aluguel[AB].tempo + horas
    aluguel[AB].tempo += horas
    aluguel[AB].transferir += transferencia
    saveRent()
  }
}

const isCourtesyGroup = (from) => {
  if(isJsonIncludes(grupos[0].gps, from)) return true
  return false
}

function addCourtesy(reply, from) {
  if(isGroupInRent(from)) return reply(`Este grupo já está registrado no sistema de aluguel...`)
  addGroupInRent(from, true)
  ttr = 24
  aluguel.push({id: from, nome: ``, tempo: ttr, totalRent: ttr, horario: sendHours("HH:mm"), cliente: ``, save: Number(sendHours("HH")), cortesia: true})
  saveRent()
  grupos[0].gps.push(from)
  saveGroupsRent()
  reply(`💳 Card "courtesy 24h" liberado neste grupo com sucesso, válido até ${sendFutureTime([{valor: 1, type: `days`}])}`)
}

function tirarRent(from, reply, pc, q) {
  dias = q
  day = dias.slice(0, dias.length-1)
  if(!Number(day)) return reply(day+` não é número... Use ${pc} ${addNumberMais(nmrdn)}/30d`)
  if(Number(day) <= 0) return reply(`É necessário ao menos 1 hora de aluguel né`)
  if(dias.includes('.')) return reply("Não use números decimais")
  if(dias.slice(dias.length-1, dias.length).toLowerCase() === "h") { letra = 1
  } else if(dias.slice(dias.length-1, dias.length).toLowerCase() === "d") { letra = 24
  } else return reply("Retorne após o número uma letra como d/h, ex: 30d ou 24h")
  ttr = (Number(day)) * letra
  AB = aluguel.map(i => i.id).indexOf(from)
  aluguel[AB].tempo -= ttr
  saveRent()
  reply(`${q} retirad${letra == 1 ? "a" : "o"}${Number(day) > 1 ? 's' : ''} deste grupo`)
}

function delRent(reply, from) {
  AB = aluguel.map(i => i.id).indexOf(from)
  grupo = aluguel[AB].nome
  aluguel.splice(AB, 1)
  saveRent()
  rmGroupInRent(from)
  reply(`📍 Grupo ${grupo} deletado do aluguel com sucesso ✔`)
}

function rmRent(from) {
  AB = aluguel.map(i => i.id).indexOf(from)
  aluguel.splice(AB, 1)
  saveRent()
  rmGroupInRent(from)
}

async function rentContSystem(blackmd, sendMess, tempmsg) {
  if(aluguel.length > 0) {
    gp_numeral = -1
    function cobranca(cliente, nome, tempo) {
      blackmd.sendMessage(cliente, {text: `${tempmsg} @${cliente.split("@")[0]} 👋🏽😃\nSegundo consta em meus registros, o grupo ${nome} terminará o seu aluguel em ${Number(tempo) === (24 * 7) ? `1 semana (7 dias)` : Number(tempo / 24).toFixed(0) != 2 ? `${(Number(tempo / 24).toFixed(0)) - 1} dias` : `24 horas`}... Use o comando ${prefix}alugar para renovar o seu contrato com o melhor bot da região 📍\n_(OBS: Qualquer dúvida, contacte meu dono)_`, contextInfo: {mentionedJid: [cliente], forwardingScore: 1, isForwarded: true}})
    }
    for(a of aluguel) {
      gp_numeral += 1
      grupo = a.id
      cliente = a.cliente
      nome = a.nome
      cortesia = a.cortesia
      tempo = a.tempo
      save = a.save
      horario = a.horario
      if(tempo > 0) {
        if(a.tempo >= 48) {
          if(Number(a.save) !== Number(sendHours("DD")) && contarMin(sendHours("HH:mm")) >= contarMin(a.horario)) {
            total = a.tempo
            sub = a.tempo
            while(sub > (total - 24)) {
              sub -= 1
              if(sub == (24 * 2) || sub == (24 * 3) || sub == (24 * 7)) cobranca(cliente, nome, a.tempo)
            }
            a.tempo = sub
            a.save = sendHours("DD")
            saveRent()
          }
        } else {
          if(Number(a.save) !== Number(sendHours("HH"))) {
            if((a.tempo == 24) && !a.cortesia) cobranca(cliente, nome, a.tempo)
            a.tempo -= 1
            a.save = sendHours("HH")
            saveRent()
          }
        }
      } else {
        if(a.totalRent > 0) {
          a.totalRent = 0
          saveRent()
          sendButton(identArroba(numerodono), {text: `💆🏻‍♂�? ${tempmsg} meu chefe, o grupo ${nome} expirou o aluguel neste exato momento... Visto que o cliente @${cliente.split("@")[0]} não renovou contrato, clique no botão abaixo para deletar o aluguel do grupo dele e sair do mesmo automaticamente 🗑`, footer: NomeDoBot, mentions: [cliente]}, blackmd,
          [
            {type: 'cmd', text: '🚮 𝘿𝙀𝙇𝙀𝙏𝘼𝙍 𝘼𝙇𝙐𝙂𝙐𝙀𝙇', command: prefix+'rmrent '+grupo},
            {type: 'cmd', text: '📑 𝙇𝙄𝙎𝙏𝘼𝙍 𝘼𝙇𝙐𝙂𝙐𝙀𝙇', command: prefix+'listrent'},
            {type: 'cmd', text: '🎭 𝘼𝙏𝙐𝘼𝙇𝙄𝙕𝘼𝙍 𝙂𝙍𝙐𝙋𝙊𝙎', command: prefix+'attgp'}
          ])
        }
      }
    }
  }
}

module.exports = { groupspath, grupos, saveGroupsRent, addGroupInRent, rmGroupInRent, aluguel, saveRent, sendTimeDay, sendTimeHours, sendLetterTime, isGroupInRent, getGroupRent, addRent, isCourtesyGroup, addCourtesy, tirarRent, delRent, rentContSystem, valoresDeAluguel, getValuesRent, getSaveGroup, isSaveGroup, rmRent }