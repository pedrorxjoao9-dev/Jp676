const { downloadContentFromMessage, relayWAMessage, mentionedJid, processTime, MediaType, Browser, MessageType, Presence, Mimetype, Browsers, delay, getLastMessageInChat, WA_DEFAULT_EPHEMERAL, generateWAMessageFromContent, proto, logger, makeInMemoryStore, getContentType, INativeFlowMessage, prepareWAMessageMedia } = require('@whiskeysockets/baileys');

const yts = require('yt-search')

async function downloadMediaMessage(message) {
  const stream = await downloadContentFromMessage(message, 'sticker');
  let buffer = Buffer.from([]);
  for await (const chunk of stream) {
    buffer = Buffer.concat([buffer, chunk]);
  }
  return buffer;
}


const models = {
  'ChatGPT-4o': 'chatgpt-4o',
  'ChatGPT-4o Mini': 'chatgpt-4o-mini',
  'Claude 3 Opus': 'claude-3-opus',
  'Claude 3.5 Sonnet': 'claude-3-sonnet',
  'Llama 3': 'llama-3',
  'Llama 3.1 (Pro)': 'llama-3-pro',
  'Perplexity AI': 'perplexity-ai',
  'Mistral Large': 'mistral-large',
  'Gemini 1.5 Pro': 'gemini-1.5-pro'
};


const { Boom, axios, crypto, util, P, linkfy, request, cheerio, ms, ffmpeg, qrterminal, exec, spawn, exebreak, moment, color, time, hora, date, getBuffer, vdddsf, convertSticker, recognize, fetchJson, fetchText, fetch, getBase64, createExif, writeExifImg, upload, nit, addBanned, unBanned, BannedExpired, cekBannedUser, validmove, setGame, addComandosId, deleteComandos, getComandoBlock, getComandos, addComandos, palavrasANA, quizanimais, garticArchives, whatMusicAr, enigmaArchive, quizFutebol, getpc, supre, wait, getExtension, generateMessageID, vyroEngine, getGroupAdmins, getMembros, emoji, sendPoll, getRandom, banner2, banner3, temporizador, chyt, kyun, TimeCount, simih, botoff, colors, os, arcloud, ytdl, psycatgames, MultiDownload, AssemblyAI, obeso, countDays, timeDate, Limit_CMD, capitalizeFirstLetter, shuffle, pushnames, formatNumber, formatNumberDecimal, awaitMessage, listCommands, extractMetadata, extractDDD, extractStateFromNumber, extractStateFromDDD, addFilter, isFiltered, identArroba, sendHours, contarDias, converterMin, contarMin, converterDias, contar, alerandom, chalk, pino  } = require('./definitions.js');

const { sendButton2, EnvButton2, sendRoulette2 } = require(`./operacao/settings/botoes.js`)

//================FORCA===================\\
const { saveUsuForcaGame, usuarios_forca, addUsuarioForca, rmUsuarioForca, addAcertoUsuForca, addErroUsuForca, existIdForcaGameInUsu, registrarIdNaForca, addVitoriaForca, addDerrotaForca, getUsuDatabaseForca, saveForcaWord, forcaWord, sendPathForcaGame, existSomeWordForcaGame, existThemeWordForcaGame, getThemeWordForcaGame, getRandomWordForcaGame, rgWordForcaGame, rmThemeForcaGame, rmWordForcaGame, isForcaGame, saveForcaGame, startForcaGame, resetForcaGame, restartForcaGame, getJSONforcaGame, letraFoiJogada, isTrueLetter, isLetterFinishForcaGame, registrarLetraForca, getWordSplitForcaGame, getErrEmojiForcaGame, sendTextForcaGame, jogarLetraForcaGame } = require("./database/forca/forca.js")
//==============fim==============//

//================ALL-VIP===================\\

const { vip, saveVip, addVip, rmVip, delVip, getUsuVip, isOnlyVip, isAdvencedVip, isInfinityVip, vipTime, vipgp, saveGroupVip, addGroupVip, delGroupVip, getGroupVip, isOnlyGroupVip, isAdvencedGroupVip, isInfinityGroupVip, vipGroupTime, valoresVIP } = require("./operacao/settings/all-vip/vip-config.js")
//================FIM===================\\

const { linguagem, mess, getInfo, destrava, destrava2, tabela, namoro1, namoro2, tools, advices, ban, joguinhodavelhajs, joguinhodavelhajs2, nescessario, setting, logoslink, ftlogo, premium, rgtake, muted, countMessage, sendVideoAsSticker, sendImageAsSticker, sendVideoAsSticker2, sendImageAsSticker2, sotoy, daily, comandos, limitefll, antispam, anotar, enviarfiguUrl, getFileBuffer, DLT_FL, sleep, ANT_LTR_MD_EMJ, packname, getName, chaves, grupos, aluguel, sendRouletteButton, sendListB, sendListIOS, sendRoulette, sendPayment, GenerateQRpix, sendButton, nmrCriador, payment, criarPagamentoPix, verificarPix , figname, GRUPO, imgdesban, logocapa, links, fs } = require('./definitions.js');

const { openclosegp, saveOpenCloseGP,rgGroupOCfunc, getGroupOpenCloseFunc, addOpenCloseGP, rmOpenCloseGP, isIDopenCloseGP, ABRIR_E_FECHAR_GRUPO, getLastOpenCloseGP } = require("./database/abrir-fechar-grupo/index.js")

const { botoes, antipv, antipv2, antipv3, visualizarmsg, numero_dono1, numero_dono2, numero_dono3, numero_dono4, numero_dono5, numero_dono6, msgantipv1, msgantipv2, API_KEY_MIWA, API_KEY_INVERTEXTO, API_KEY_API, API_KEY_BLACK, API_KEY_BRONXYS, API_KEY_BRONXYS2, API_KEY_ZEROTWO, API_KEY_RED, blacksite, zerosite, okarunsite, annysite, miwasite } = require("./configs/nescessario.json");

const BaseYuxinzesite = `http://speedhosting.cloud:2009`

const { NomeDoBot, ownerName, prefix, ownerNumber, criador, instaCriador } = require('./configs/configs.json');

const getIDbyWhatsLink = (whatsapp) => {
  return whatsapp.split('app.com/')[1].split('?mode')[0]
}


const at = ["1", "0"]

const { moedas, saveCoins, registrarUsuInVirtualBalance, addCoinsInVirtualBalance, rmCoinsInVirtualBalance, getSepCoins, getCoinsUsu, gerarkey, gerarTypeKey, validarKey, allKeysRentSystem, groupspath,saveGroupsRent, courtesyGroup, addGroupInRent, rmGroupInRent, saveRent, sendTimeDay, sendTimeHours, sendLetterTime, isGroupInRent, addRent, tirarRent, delRent, rentContSystem, addCourtesy, isCourtesyGroup, getGroupRent, valoresDeAluguel, getValuesRent, existKeyRentSystem, getClientKey, rmTypeKey, getSaveGroup, isSaveGroup } = require("./operacao/settings/config-keys.js")

const { stars, saveStar, getStarUsu, getUsuStar, existsUsuStar, addStar, rmStar, addComentStar, getRandomComent, resetStar, staymessage, saveStayMessage, addMessageInSM, rmMessageInSM } = require("./operacao/settings//avalie/estrelas.js")

const { waitFriendZone, saveWaitFriendZone, dbFriendZone, saveDBfriendZone, getDBFZuser, isGroupOfPedidoFriendZone, userEstaNamorando, gerarPedidoDeNamoro, userPediuAlguemEmNamoro, cancelarPedidoDeNamoro, isWaitUsuFZ_namoro, deletarAntigoPedidoDeNamoro, aceitarPedidoDeNamoro, recusarPedidoDeNamoro, userEstaCasado, isUserMencFZ, gerarPedidoDeCasamento, userPediuAlguemEmCasamento, cancelarPedidoDeCasamento, isWaitUsuFZ_casamento, aceitarPedidoDeCasamento, recusarPedidoDeCasamento, terminarOuDivorciar, aniversarioDeNamoroOuCasamento } = require("./database/namoro-casamento/relacionamento.js")

const pinterestVideo = require('./arquivos/js/pinterestVideo.js')

const { v4: uuidv4 } = require('uuid');

function formatUptime(uptime) {
    let hours = Math.floor(uptime / 3600);
    let minutes = Math.floor((uptime % 3600) / 60);
    let seconds = Math.floor(uptime % 60);
    return `${hours}h ${minutes}m ${seconds}s`;
}

const revealmsg = JSON.parse(fs.readFileSync("./arquivos/revealmsg.json"))
const FormData = require("form-data");
const { fundo1, fundo2, imgnazista, imggay, imgcorno, imggostosa, imggostoso, imgfeio, imgvesgo, imgbebado, imggado, matarcmd, deathcmd, beijocmd, chutecmd, tapacmd, rnkgay, rnkgado, rnkcorno, rnkgostoso, rnkgostosa, rnknazista, rnkotaku, rnkpau, suruba, minado_bomb, thumbnail, imgsigma, imgbeta, imgbaiano, imgbaiana, imgcarioca, imglouco, imglouca, imgsafada, imgsafado, imgmacaco, imgmacaca, imgputa, rnksigma, rnkbeta, rnkbaiano, rnkbaiana, rnkcarioca, rnklouco, rnklouca, rnksafada, rnksafado, rnkmacaco, rnkmacaca, rnkputa } = require("./configs/links_img.json");

const II = "```";

function verificarAmbiente() {
  const plataforma = os.platform();
  const hostname = os.hostname();

  if (plataforma === 'android') {
    return '𝚃𝙴𝚁𝙼𝚄𝚇';
  } else if (hostname.includes('heroku') || hostname.includes('aws') || hostname.includes('google')) {
    return '𝙷𝙾𝚂𝚃';
  } else {
    return '𝙷𝙾𝚂𝚃';
  }
}
const ambiente = verificarAmbiente();


const path = require('path');

var numerodono_ofc = setting.ownerNumber.replace(new RegExp("[()+-/ +/]", "gi"), "");

process.on('uncaughtException', function (err) {
console.error((new Date).toUTCString() + ' uncaughtException:', err.message);
console.error(err.stack);
});

var semfoto = `https://telegra.ph/file/1523c1871a80285c2b2e8.jpg`

const getallcases = () => {
  findindex = fs.readFileSync("miwa.js").toString().match(/case\s+'(.+?)'/g)
  cstt = []
  for(i of findindex) {
    cstt.push(i.split(`'`)[1])
  }
  return cstt
}

const allCases = getallcases();

const getSimilarity = require(`./src/similaridade.js`)

const rmLetras = (txt) => {
  return txt.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "");
}

const existCmd = (txt) => {
  cmd = txt.toLowerCase()
  nmr = 0
  for(i of allCases) {
    if(cmd == i) nmr += 1
  }
  if(nmr > 0) return true
  return false
}

const similarityCmd = (txt) => {
  getsmlrt = getSimilarity(allCases, txt)
  if(rmLetras(getsmlrt.nome).includes(`nao encontrado`)) return [{comando: getsmlrt.nome, porcentagem: getsmlrt.porcentagem}]
  return [{comando: prefix+getsmlrt.nome, porcentagem: Number(getsmlrt.porcentagem).toFixed(1)}]
}

async function startmiwa() {

module.exports = miwa = async(upsert, miwa, qrcode) => {
async function startFunctionNaga() {
const nmrdn_dono2 = setting.ownerNumber.replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net";

for (const info of upsert?.messages || []) {

const from = info.key.remoteJid;
const isGroup = from.endsWith('@g.us');
const isStatus = from.endsWith('@broadcast');

const VRF_JSON_GRUPO = fs.existsSync(`./database/grupos/activation_gp/${from}.json`) ? true : false;

if(VRF_JSON_GRUPO) {
var jsonGp = JSON.parse(fs.readFileSync(`./database/grupos/activation_gp/${from}.json`));
}

const blacksite = "https://blacksystemofc.com.br";

const music = JSON.parse(fs.readFileSync("./database/usuarios/music.json"))

if(VRF_JSON_GRUPO && jsonGp[0].x9 && info.messageStubType){
    switch(info.messageStubType){
    case 29:
        await delay(1000);
        await miwa.sendMessage(info.key.remoteJid, {text: `*@${info.messageStubParameters[0].split("@")[0]}* foi promovido(a) ao cargo de adminstrador do grupo por: *@${info.participant.split("@")[0]}*.`, contextInfo: {forwardingScore: 50000, isForwarded: true, mentionedJid: [info.messageStubParameters[0], info.participant], remoteJid: info.key.remoteJid}});
    break
    
    case 30:
        await delay(1000);
        await miwa.sendMessage(info.key.remoteJid, {text: `O(a) adminstrador(a) *@${info.messageStubParameters[0].split("@")[0]}* foi rebaixado(a) à membro comum por: *@${info.participant.split("@")[0]}*.`, contextInfo: {forwardingScore: 50000, isForwarded: true, mentionedJid: [info.messageStubParameters[0], info.participant], remoteJid: info.key.remoteJid}});
    break
  }
}

if (!info.message) return;
if (upsert.type === "append") return;

const baileys = require('@whiskeysockets/baileys');
const chalk = require('chalk');
const moment = require('moment-timezone');
const type = baileys.getContentType(info.message);
const content = JSON.stringify(info.message);
const pushname = info.pushName || 'Usuário'; // Usando pushName consistentemente

const typeColors = {
  image: chalk.hex('#3498db'), // Azul
  video: chalk.hex('#9b59b6'), // Roxo
  text: chalk.hex('#2ecc71'), // Verde
  sticker: chalk.hex('#e67e22'), // Laranja
  audio: chalk.hex('#e74c3c'), // Vermelho
  document: chalk.hex('#95a5a6'), // Cinza
  contacts: chalk.hex('#1abc9c') // Verde-água
};


if (visualizarmsg) {
  miwa.readMessages([info.key]);
  if (from === "status@broadcast") {
    // Verifica se miwa.user e miwa.user.id estão definidos
    if (!miwa.user || !miwa.user.id) {
      console.error('Erro: miwa.user não está definido. Verifique a inicialização do client.');
      return;
    }
    const me = miwa.user.id.split(':')[0] + '@s.whatsapp.net';
    const dataHora = moment().tz('America/Sao_Paulo').format('DD/MM/YYYY HH:mm:ss');
    const userName = chalk.bold.cyan(pushname);
    const statusType = (typeColors[type] || chalk.hex('#fff'))(type.toUpperCase());
    const statusNumber = chalk.yellow(info.key.participant.split('@')[0]);
    console.log(
      `${chalk.gray('──────────────────────────────')}\n` +
      `${chalk.green('📱 Status visualizado de')} ${userName}\n` +
      `${chalk.green('🔢 Número:')} ${statusNumber}\n` +
      `${chalk.green('📦 Tipo:')} ${statusType}\n` +
      `${chalk.green('⏰ Em:')} ${chalk.blue(dataHora)}\n` +
      `${chalk.gray('──────────────────────────────')}`
    );

    setTimeout(async () => {
      if (isStatus) {
        // Obter o conteúdo do status
        let statusContent = '';
        if (info.message.conversation) {
          statusContent = info.message.conversation; // Texto do status
        } else if (info.message.imageMessage) {
          statusContent = '[Imagem]'; // Indica que é uma imagem
          // Para enviar a imagem, você precisaria baixar a mídia
        } else if (info.message.videoMessage) {
          statusContent = '[Vídeo]'; // Indica que é um vídeo
        }

        // Enviar a mensagem com o conteúdo do status
 //       await miwa.sendMessage(supre, {
 //         text: `${pushname} acabou de postar um status e eu visualizei, Senhor🫦🫦🫦 ${statusContent} `,
//        }, { quoted: selokawapaulo });

        // Enviar a reação ao status
        await miwa.sendMessage(
          from,
          { react: { key: info.key, text: '💚' } },
          { statusJidList: [info.key.participant, me] }
        );
      }
    }, 5000);
  }
} else {
  if (from === "status@broadcast") return;
}


global.prefix;
global.blocked;
//Body Msg 

var body = info.message?.conversation || info.message?.viewOnceMessageV2?.message?.imageMessage?.caption || info.message?.viewOnceMessageV2?.message?.videoMessage?.caption || info.message?.imageMessage?.caption || info.message?.videoMessage?.caption || info.message?.extendedTextMessage?.text || info.message?.viewOnceMessage?.message?.videoMessage?.caption || info.message?.viewOnceMessage?.message?.imageMessage?.caption || info.message?.documentWithCaptionMessage?.message?.documentMessage?.caption || info.message?.buttonsMessage?.imageMessage?.caption || info.message?.buttonsResponseMessage?.selectedButtonId || info.message?.listResponseMessage?.singleSelectReply?.selectedRowId || info.message?.templateButtonReplyMessage?.selectedId || info?.text || info.message?.editedMessage?.message?.protocolMessage?.editedMessage?.extendedTextMessage?.text || info.message?.editedMessage?.message?.protocolMessage?.editedMessage?.imageMessage?.caption || info.message?.conversation || info.message?.viewOnceMessageV2?.message?.imageMessage?.caption || info.message?.viewOnceMessageV2?.message?.videoMessage?.caption || info.message?.imageMessage?.caption || info.message?.videoMessage?.caption || info.message?.extendedTextMessage?.text || info.message?.viewOnceMessage?.message?.videoMessage?.caption || info.message?.viewOnceMessage?.message?.imageMessage?.caption || info.message?.documentWithCaptionMessage?.message?.documentMessage?.caption || info.message?.buttonsMessage?.imageMessage?.caption || info.message?.buttonsResponseMessage?.selectedButtonId || info.message?.listResponseMessage?.singleSelectReply?.selectedRowId || info.message?.templateButtonReplyMessage?.selectedId || JSON.parse(info.message?.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson || '{}')?.id ||
           info?.text || '';

var Procurar_String = info.message?.conversation || info.message?.viewOnceMessageV2?.message?.imageMessage?.caption || info.message?.viewOnceMessageV2?.message?.videoMessage?.caption || info.message?.imageMessage?.caption || info.message?.videoMessage?.caption || info.message?.extendedTextMessage?.text || info.message?.viewOnceMessage?.message?.videoMessage?.caption || info.message?.viewOnceMessage?.message?.imageMessage?.caption || info.message?.documentWithCaptionMessage?.message?.documentMessage?.caption || info.message?.buttonsMessage?.imageMessage?.caption || ""


const args = body.trim().split(/ +/).slice(1);

const budy2 = body.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "");

const infoSystem = require('os')

if(isGroup && fs.existsSync(`./database/grupos/activation_gp/${from}.json`) && jsonGp[0].multiprefix) {
var prefix = jsonGp[0]?.prefixos[jsonGp[0]?.prefixos?.indexOf(String(body)?.trim()?.charAt(0))] || jsonGp[0].prefixos[0]
}

if(isGroup && fs.existsSync(`./database/grupos/activation_gp/${from}.json`) && !jsonGp[0].multiprefix) {var prefix = setting.prefix} else if(!isGroup) {var prefix = setting.prefix};

var isCmd = body.trim().startsWith(prefix);

const command = isCmd ? budy2.trim().slice(1).split(/ +/).shift().toLocaleLowerCase(): null;

const q_2 = budy2.trim().split(/ +/).slice(1).join(' ');

const q = args.join(' ');

var budy = (type === 'conversation') ? info.message?.conversation : (type === 'extendedTextMessage') ? info.message?.extendedTextMessage?.text : '';

var budy3 = budy.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "");

var PR_String = Procurar_String.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "");

const q_ofc = PR_String.trim().split(/ +/).slice(1).join(" ");

//======================================\\

try {var groupMetadata = isGroup ?  await miwa.groupMetadata(from): ""} catch {return}

const groupName = isGroup ? groupMetadata.subject : '';

const sender = isGroup ? info.key.participant && info.key.participant.includes(':') ? info.key.participant.split(':')[0] + '@s.whatsapp.net' : info.key.participant : info.key.remoteJid;

const messagesC = PR_String.slice(0).trim().split(/ +/).shift().toLowerCase();

const { AdicionarSaldo, AdicionarUser, VerSaldo, ConfirmarPagamento } = require("./arquivos/js/dinheiro.js")
// Adiciona 500$ de saldo automaticamente, a partir da primeira mensagem ou executar comando em grupo ou no privado do bot.
const saldoAddRegistro = VerSaldo(sender)
try {
if (saldoAddRegistro === undefined) AdicionarUser(sender)
valor = 0
AdicionarSaldo(sender, valor)
} catch (err) {
console.error(err)
}

const arg = body.substring(body.indexOf(' ') + 1);

const isJsonIncludes = (json, value) => {
if(JSON.stringify(json).includes(value)) return true
return false
}

const permuteFigPackName = (secondtxt, usu = sender) => {
    if(isJsonIncludes(figname, usu)) {
      AB = figname.map(i => i.id).indexOf(usu)
      if(isJsonIncludes(figname[AB].fig, "pack")) {
        BC = figname[AB].fig.map(i => i.mod).indexOf("pack")
        return figname[AB].fig[BC].pack
    } else return secondtxt
  } else return secondtxt
}


const permuteFigAuthorName = (secondtxt, usu = sender) => {
    if(isJsonIncludes(figname, usu)) {
      AB = figname.map(i => i.id).indexOf(usu)
      if(isJsonIncludes(figname[AB].fig, "author")) {
        BC = figname[AB].fig.map(i => i.mod).indexOf("author")
        return figname[AB].fig[BC].author
    } else return secondtxt
  } else return secondtxt
}


const botNumber = await miwa.user.id.split(':')[0]+'@s.whatsapp.net';
const argss = body.split(/ +/g);
const testat = body;
const ants = body;

const groupDesc = isGroup ? groupMetadata.desc : ''

const groupMembers = isGroup ? groupMetadata.participants : ''

const isnit = nit.includes(sender) 

const issupre = supre.includes(sender)

const ischyt = chyt.includes(sender)

const groupAdmins = isGroup ? getGroupAdmins(groupMembers) : ''

const somembros = isGroup ? getMembros(groupMembers) : ''

const versão = "𝟷𝟶.𝟼.𝟶"

const nmrdn = setting.ownerNumber.replace(new RegExp("[()+-/ +/]", "gi"), "") + `@s.whatsapp.net` || isnit

const numerodono = [`${nmrdn}`, `${numero_dono1}@s.whatsapp.net`, `${numero_dono2}@s.whatsapp.net`, `${numero_dono3}@s.whatsapp.net`, `${numero_dono4}@s.whatsapp.net`, `${numero_dono5}@s.whatsapp.net`, `${numero_dono6}@s.whatsapp.net`]


const { ads, saveADS, addGroupInAds, getGroupAds, addAds, isIDads, rmAds, adsFunc, adsStartList, addAdminAds, getAdminAds, rmAdminAds, existAdminAds } = require("./arquivos/mensagens programadas/ads system.js")

setInterval(() => ABRIR_E_FECHAR_GRUPO(miwa), 30000);

const dirGroup = `./database/grupos/activation_gp/${from}.json`

const nescj = "./configs/nescessario.json"

if(isGroup && !fs.existsSync(dirGroup)){
var data = [{
    name: groupName,
    groupId: from, 
    x9: false, 
    antiimg: false, 
    antivideo: false,
    antiaudio: false, 
    antisticker: false,
    antidoc: false,
    antictt: false,
    antiloc: false, 
    antilinkgp: false,
    antilinkhard: false, 
    antilinkeasy: false, 
    antifake: false, 
    antiporn: false,
    Odelete: false, 
    antispam: false, 
    antinotas: false, 
    anticatalogo: false, 
    visuUnica: false, 
    registrarFIGUS: false, 
    soadm: false, 
    listanegra: [], 
    advertir: [], 
    prefixos: [`${setting.prefix}`],
    advertir2: [], 
    legenda_estrangeiro: "0",
    legenda_documento: "0", 
    legenda_video: "0",
    legenda_imagem: "0", 
    multiprefix: false, 
    ausentes: [], 
    ANTI_DDD: {
      active: false,
      listaProibidos: []
    },
    antipalavrao: {
        active: false,
        palavras: []
     },
     limitec: {
        active: false,
        quantidade: null
     },
    wellcome: [{
        bemvindo1: false,
        legendabv: "Olá #numerodele#, seja bem vindo (a) ao grupo: #nomedogp#",
        legendasaiu: "O #numerodele# Saiu do Grupo: #nomedogp# , Depois de Dar o Cuzinho Bem Gostoso pro Kawaki e depois de Mama o Boruto!"
      },
      {
        bemvindo2: false,
        legendabv: "Olá #numerodele#, seja bem vindo (a) ao grupo: #nomedogp#",
        legendasaiu: 0
      }],
    simi1: false, 
    autosticker: false, 
    autoresposta: false,
    jogos: false, 
    bangp: false, 
    modo_rpg: false
}]
    fs.writeFileSync(dirGroup, JSON.stringify(data, null, 2) + '\n')
}

const sendVideo = (id, link, desc, zero) => {
return miwa.sendMessage(id, {video: {url: link}, caption: desc, mentions: [sender], mimetype: 'video/mp4'}, {quoted: info})
}

const dataGp = isGroup ? JSON.parse(fs.readFileSync(dirGroup)) : undefined 

var DFNMULTIP = `./database/func/prefixo/multip_${from}.json`

function setGp(index){
fs.writeFileSync(dirGroup, JSON.stringify(index, null, 2) + '\n')}

function setNes(index){
fs.writeFileSync(nescj, JSON.stringify(index, null, 2) + '\n')}


const adivinha = info.key.id.length > 21 ? 'Android' : info.key.id.substring(0, 2) == '3A' ? 'iPhone' : 'WhatsApp Web';

const quoted = info.quoted ? info.quoted : info

const isBot = info.key.fromMe ? true : false

const SoDono = numerodono.includes(sender) || isBot || isnit || issupre || ischyt

dfndofc = setting.ownerNumber+"@s.whatsapp.net"

const DonoOficial = dfndofc.includes(sender) 

const isBotGroupAdmins = groupAdmins.includes(botNumber) || false

const isGroupAdmins = groupAdmins.includes(sender) || false || DonoOficial

const isListaBrancaG = nescessario.listabrancaG.includes(sender)

const isBanned = ban.includes(sender)

const isVisualizar = nescessario.visualizarmsg

const isVerificado = nescessario.verificado

const isWelcomePrivate = nescessario.welcomepv

const isAudioMenu = nescessario.menu_audio

const isAntiPv = nescessario.antipv 

const isAntiPv2 = nescessario.antipv2

const isAntiPv3 = nescessario.antipv3

const isBotoff = nescessario.botoff

const listanegraG = nescessario.listanegraG

const listabrancaG = nescessario.listabrancaG

const isAnticall = nescessario.anticall

const TOKEN_GPT = nescessario.TOKEN_GPT

const isCmdpremium = nescessario.cmd_premium

const isBlockCmdG = nescessario.blockCmdG

const isButtons = nescessario.botoes

const isCargo = issupre ? "𝚖𝚎𝚞 𝚌𝚛𝚒𝚊𝚍𝚘𝚛" : ischyt ? "𝚖𝚎𝚞 𝚌𝚛𝚒𝚊𝚍𝚘𝚛" : SoDono ? "𝙼𝙴𝚄 𝙳𝙾𝙽𝙾" : isGroupAdmins ? "𝙰𝙳𝙼𝙸𝙽𝙸𝚂𝚃𝚁𝙰𝙳𝙾𝚁": "𝙼𝙴𝙼𝙱𝚁𝙾 𝙲𝙾𝙼𝚄𝙼"

const isVip = isOnlyVip(sender)
  
var levelnol = '*error* 0 °-°'

var consulta = '[⚙️] consultando dados, aguarde um momento❗'

const isJoguin = isGroup ? joguinhodavelhajs.includes(sender) : false

const isAntiImg = isGroup ? dataGp[0].antiimg : undefined

const isLimitCmd = isGroup ? dataGp[0]?.Limitar_CMD : undefined

const isAntiVid = isGroup ? dataGp[0].antivideo : undefined

const isAntiAudio = isGroup ? dataGp[0].antiaudio : undefined

const isAntiSticker = isGroup ? dataGp[0].antisticker : undefined

const Antidoc = isGroup ? dataGp[0].antidoc : undefined

const isAntiCtt = isGroup ? dataGp[0].antictt : undefined

const Antiloc = isGroup ? dataGp[0].antiloc : undefined

const isAntiDDD = isGroup ? dataGp[0].ANTI_DDD.active : undefined

const isAntilinkgp = isGroup ? dataGp[0].antilinkgp : undefined

const isAntiLinkHard = isGroup ? dataGp[0].antilinkhard : undefined

const isAntiLinkEasy = isGroup ? dataGp[0].antilinkeasy : undefined

const isAntiPorn = isGroup ? dataGp[0].antiporn : undefined

const isAntifake = isGroup ? dataGp[0].antifake : undefined

const IS_DELETE = nescessario.Odelete

const So_Adm = isGroup ? dataGp[0].soadm : undefined

const isX9VisuUnica = isGroup ? dataGp[0].visuUnica : undefined

const ADVT = isGroup ? dataGp[0].advertir: undefined

const ADVT2 = isGroup ? dataGp[0].advertir2: undefined

const isx9 = isGroup ? dataGp[0].x9 : undefined

const isMultiP = isGroup ? dataGp[0].multiprefix : undefined

const isAntiNotas = isGroup ? dataGp[0].antinotas : undefined

const isAnticatalogo = isGroup ? dataGp[0].anticatalogo : undefined

const isWelkom = isGroup ? dataGp[0].wellcome[0].bemvindo1 : undefined

const isWelkom2 = isGroup ? dataGp[0].wellcome[1].bemvindo2 : undefined

const isSimi = isGroup ? dataGp[0].simi1 : undefined

const isAutofigu = isGroup ? dataGp[0].autosticker : undefined

const isAutorepo = isGroup ? dataGp[0].autoresposta : undefined

const isModobn =  isGroup ? dataGp[0].jogos : undefined

const isBanchat = isGroup ? dataGp[0].bangp : undefined

const isLevelingOn = isGroup ? dataGp[0].level : undefined

const isPalavrao = isGroup ? dataGp[0].antipalavrao.active : undefined

const isPalavras = isGroup ? dataGp[0].antipalavrao.palavras : undefined

const isAntiFlood = isGroup ? dataGp[0].limitec.active : undefined

const isLimitec = isGroup ? dataGp[0].limitec.quantidade : undefined

const isModoAluguel = nescessario.modo_aluguel

const isModoRPG = isGroup ? dataGp[0].modo_rpg : undefined

if(!isVerificado) {
var selo = {key: {fromMe: false, participant: `0@s.whatsapp.net`, ... {}}, message: {"contactMessage": {"displayName": `👑 KAWAKI VK7👑`, "vcard": `BEGIN:VCARD\nVERSION:3.0\nN:XL;👑 KAWAKI VK7👑,;;;\nFN:👑 KAWAKI VK7👑,\nitem1.TEL;waid=${nmrCriador.split('@')[0]}:${nmrCriador.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`}}}
var selokawa = { "key": { "participant": "13135550002@s.whatsapp.net", "remoteJid": "status@broadcast", "fromMe": false }, "message": { "contactMessage": { "displayName": "Meta AI", "vcard": `BEGIN:VCARD\nVERSION:3.0\nN:;Meta AI;;;\nFN:Meta AI\nitem1.TEL;waid=13135550002:13135550002\nitem1.X-ABLabel:Celular\nEND:VCARD`, "contextInfo": { "forwardingScore": 1, "isForwarded": true }}}}
} else {
var selokawa = info
} 

const sendAudio = (id, link, tipo, zero) => {
return miwa.sendMessage(id, {audio: {url: link}, mimetype: tipo, ptt: true}, {quoted: selokawa})
}

const testkin = "😉"

const menc_prt = info.message?.extendedTextMessage?.contextInfo?.participant

const menc_jid = args?.join(" ").replace("@", "") + "@s.whatsapp.net"

const menc_jid2 = info.message?.extendedTextMessage?.contextInfo?.mentionedJid

const sender_ou_n = q.includes("@") ? menc_jid : sender

const mrc_ou_numero = q.length > 6 && !q.includes("@") ? q.replace(new RegExp("[()+-/ +/]", "gi"), "") + `@s.whatsapp.net` : menc_prt 
const menc_os2 = q.includes("@") ? menc_jid : menc_prt 

const marc_tds = q.includes("@") ? menc_jid : q.length > 6 && !q.includes("@") ? q.replace(new RegExp("[()+-/ +/]", "gi"), "") + `@s.whatsapp.net` : menc_prt 

const menc_prt_nmr = q.length > 12 ? q.replace(new RegExp("[()+-/ +/]", "gi"), "") + `@s.whatsapp.net` : menc_prt



var isUrl = (url) => {
if(linkfy.find(url)[0]) return true
return false
}

const time2 = moment().tz('America/Sao_Paulo').format('HH:mm:ss');

if(time2 > "00:00:00" && time2 < "05:00:00"){
    var tempo = 'Boa noite'
    var tempo2 = '𝐁𝐨𝐚 𝐧𝐨𝐢𝐭𝐞'
} if(time2 > "05:00:00" && time2 < "12:00:00"){
    var tempo = 'Bom dia'
    var tempo2 = '𝐁𝐨𝐦 𝐝𝐢𝐚'
} if(time2 > "12:00:00" && time2 < "18:00:00"){
    var tempo = 'Boa tarde'
    var tempo2 = '𝐁𝐨𝐚 𝐭𝐚𝐫𝐝𝐞'
} if(time2 > "18:00:00"){
    var tempo = 'Boa noite'
    var tempo2 = '𝐁𝐨𝐚 𝐧𝐨𝐢𝐭𝐞'
}

if(!isCmd && info.key.fromMe) return

/*const reply = (texto) => {
miwa.sendMessage(from, { text: texto, contextInfo: {
forwardingScore: 100000, isForwarded: true, forwardedNewsletterMessageInfo: {newsletterJid: "120363391979063389@newsletter", newsletterName: '𝐌𝐈𝐖𝐀 𝐁𝐄𝐓𝐀'}
}, 
mentions: [menc_os2],
mentions: [sender]
});
}*/

const reply = async(str, ops = {}) => {
   let { reagir, id, options, trim, exec, ephemeral, quoted } = Object.assign({reagir: false, id: from, quoted: info, options: {}, trim: true, exec: true}, (typeof ops == 'object' ? ops : {}));
  if (!str) return await reply("[§] – Sem texto...", {reagir: "😾", id: from, quoted: info}); 
  await miwa.sendPresenceUpdate('available', id); 
  await miwa.sendPresenceUpdate('composing', id);
  if (exec) { 
    try { str = await eval(str); if (typeof str !== 'string') str = (JSON.stringify(str, null, '\t') == '{}') ? util.inspect(str) : JSON.stringify(str, null, '\t') } catch { str = trim ? str.trim() : str }; } else { str = trim ? str.trim() : str };
    const res = await miwa.sendMessage(id, {text: str, ...options}, {quoted: quoted});
    if (reagir && res) await testkin(info, reagir)
}

var channel = reply

async function sendUrlText(id, textCaption, title, desc, imageUrl, linkAcess, quotedThis) {
  await miwa.sendMessage(id, {text: textCaption, contextInfo: {externalAdReply: {title: title, body: desc, thumbnail: await getBuffer(imageUrl), mediaType: 1, sourceUrl: linkAcess}}}, {quoted: quotedThis})
}
  
async function replyWithNewsletter(text, options = {}, quotedThis = info) {
await miwa.sendMessage(from, {text: text, contextInfo: options}, {quoted: quotedThis})
.catch(async(error) => {
await miwa.sendMessage(from, {text: 'Ocorreu um erro ao encaminhar a mensagem pré-definida na função.'}, {quoted: selokawa});
});
}

async function replyWithReaction(text, options = {}, quotedThis = info) {
await miwa.sendMessage(from, options)
await miwa.sendMessage(from, {text: text}, {quoted: quotedThis})
.catch(async(error) => {
await miwa.sendMessage(from, {text: 'Ocorreu um erro ao encaminhar a mensagem pré-definida na função.'}, {quoted: selokawa});
});
}

const sendSticker = async(ChatID, FileN, quotedThis) => {
await miwa.sendMessage(ChatID, {sticker: {url: FileN}}, {quoted: selokawa})
.catch(async(error) => {
await miwa.sendMessage(from, {text: 'Ocorreu um erro ao enviar o sticker.'}, {quoted: selokawa});
});
}

const sendImage = async(ChatID, FileN) => {
await miwa.sendMessage(ChatID, {image: {url: FileN}}, {quoted: selokawa}).catch(async(error) => {
await miwa.sendMessage(from, {text: 'Ocorreu um erro ao enviar a imagem.'}, {quoted: selokawa});
})
}

const sendText = async(ChatID, texto) => {
await miwa.sendMessage(ChatID, {text: texto}).catch(async(error) => {
await miwa.sendMessage(from, {text: 'Ocorreu um erro ao encaminhar o texto pré-definido na função.'}, {quoted: selokawa});
});
}

const sendMentions = async(local, teks) => {
memberr = []; vy = teks.includes('\n') ? teks.split('\n') : [teks]
for(vz of vy) {for(zn of vz.split(' ')) {if(zn.includes('@')) memberr.push(parseInt(zn.split('@')[1])+'@s.whatsapp.net')}};
await miwa.sendMessage(local, {text: teks.trim(), mentions: memberr}, {quoted: selokawa}).catch(async(e) => {
await miwa.sendMessage(from, {text: 'Ocorreu um erro ao encaminhar a mensagem pré-definida na função.'}, {quoted: selokawa});
});
}

const mentions = async(teks = '', mb, id) => {
(id == null || id == undefined || id == false) ? await miwa.sendMessage(from, {text: teks.trim(), mentions: mb}) : await miwa.sendMessage(from, {text: teks.trim(), mentions: mb}, {quoted: selokawa})
}
	
const mention = async(teks = '', ms = info) => {
memberr = []
vy = teks.includes('\n') ? teks.split('\n') : [teks]
for(vz of vy) { 
for(zn of vz.split(' ')) {
if(zn.includes('@')) memberr.push(parseInt(zn.split('@')[1])+'@s.whatsapp.net')
}
}
await miwa.sendMessage(from, {text: teks.trim(), mentions: memberr}, {quoted: ms}).catch(async(e) => {
await miwa.sendMessage(from, {text: 'Ocorreu um erro ao encaminhar a mensagem pré-definida na função.'}, {quoted: selokawa});
});
}

const mentionSemQuoted = async(teks) => {
memberr = []
vy = teks.includes('\n') ? teks.split('\n') : [teks]
for(vz of vy){ for(zn of vz.split(' ')){
if(zn.includes('@')) memberr.push(parseInt(zn.split('@')[1])+'@s.whatsapp.net')
}}
await miwa.sendMessage(from, {text: teks.trim(), mentions: memberr}).catch(async(e) => {
await miwa.sendMessage(from, {text: 'Ocorreu um erro ao encaminhar a mensagem pré-definida na função.'}, {quoted: selokawa});
});
}

var downoff = 'Sistema apresenta instabilidades... Pfvr, volte mais tarde.'

var downon = 'Sistema cancelou a operação, devido a demora na resposta...'


const mencionarIMG = async(teks = '', FileN, thisQuoted = info) => {
memberr = []
vy = teks.includes('\n') ? teks.split('\n') : [teks]
for(vz of vy) { 
for(zn of vz.split(' ')) {
if(zn.includes('@')) memberr.push(parseInt(zn.split('@')[1])+'@s.whatsapp.net');
}
}
await miwa.sendMessage(from, {image: {url: FileN}, caption: teks.trim(), mentions: memberr}, {quoted: thisQuoted}).catch(async(error) => {
await miwa.sendMessage(from, {text: 'Ocorreu um erro ao encaminhar a imagem e o texto pré-definidos na função.'}, {quoted: selokawa});
});
}

const reagir = async (idgp, emj) => {
await miwa.sendMessage(idgp, {react: {text: emj, key: info.key}});
}

const verificarN = async(sla) => {
const [result] = await miwa.onWhatsApp(sla)
if(result == undefined) {
reply("Este usuário não é existente no WhatsApp")
} else {
reply(`${sla} Número inserido é existente no WhatsApp com o id: ${result.jid}`)
}
}

if(isGroup && isBotGroupAdmins && !isGroupAdmins && !SoDono && !info.key.fromMe) {
if(menc_jid2?.length >= groupMembers.length - 1) { 
await miwa.sendMessage(from, {text: mess.markingAllMember()}, {quoted: selokawa});
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, {delete: {remoteJid: from, fromMe: false, id: info.key.id, participant: sender}});
}, 500);
}
miwa.groupParticipantsUpdate(from, [sender], "remove");
}
}

if(isAutofigu && isGroup) {
async function autofiguf() {
setTimeout(async() => {    
if(budy.includes(`${prefix}sticker`) || budy.includes(`${prefix}s`) || budy.includes(`${prefix}stk`) || budy.includes(`${prefix}st`) || budy.includes(`${prefix}fsticker`) || budy.includes(`${prefix}f`) || budy.includes(`${prefix}fstiker`)) return
if(type == 'imageMessage') {
var pack = `↧ ❪🤖ฺ࣭࣪͘ꕸ▸ 𝐂𝐫𝐢𝐚𝐝𝐚 𝐩𝐨𝐫:\n• ↳ ${NomeDoBot}\n—\n↧ ❪🕵🏻‍♂️ฺ࣭࣪͘ꕸ▸ 𝐏𝐫𝐨𝐩𝐫𝐢𝐞𝐭𝐚𝐫𝐢𝐨:\n• ↳ ${ownerName}`
var author2 = `↧ ❪👤ฺ࣭࣪͘ꕸ▸ 𝐒𝐨𝐥𝐢𝐜𝐢𝐭𝐚𝐝𝐨 𝐩𝐨𝐫:\n• ↳ ${pushname}\n—\n↧ ❪☁️ฺ࣭࣪͘ꕸ▸ 𝐆𝐫𝐮𝐩𝐨:\n• ↳ ${groupName}`
owgi = await getFileBuffer(info.message.imageMessage, 'image')
let encmediaa = await sendImageAsSticker2(miwa, from, owgi, selo, { packname:pack, author:author2})
DLT_FL(encmediaa)
}
if(type == 'videoMessage') {
if((isMedia && info.message.videoMessage.seconds < 10)) {
var pack = `↧ ❪🤖ฺ࣭࣪͘ꕸ▸ 𝐂𝐫𝐢𝐚𝐝𝐚 𝐩𝐨𝐫:\n• ↳ ${NomeDoBot}\n—\n↧ ❪🕵🏻‍♂️ฺ࣭࣪͘ꕸ▸ 𝐏𝐫𝐨𝐩𝐫𝐢𝐞𝐭𝐚𝐫𝐢𝐨:\n• ↳ ${ownerName}`
var author2 = `↧ ❪👤ฺ࣭࣪͘ꕸ▸ 𝐒𝐨𝐥𝐢𝐜𝐢𝐭𝐚𝐝𝐨 𝐩𝐨𝐫:\n• ↳ ${pushname}\n—\n↧ ❪☁️ฺ࣭࣪͘ꕸ▸ 𝐆𝐫𝐮𝐩𝐨:\n• ↳ ${groupName}`
owgi = await getFileBuffer(info.message.videoMessage, 'video')
let encmedia = await sendVideoAsSticker2(miwa, from, owgi, selo, { packname:pack, author:author2})
DLT_FL(encmedia)
}
} 
}, 1000)
}
autofiguf().catch((error) => {
console.log(error)
})
}



const barrinha = (parte, todo, value = true) => {
  nmr = ((parte / todo) * 10).toFixed(0)
  pc = ((parte / todo) * 100).toFixed(1)
  return `〘${"█".repeat(nmr) + "▒".repeat(10 - nmr)}〙${value == true ? pc+"%" : value == false ? "" : ""}`
}

const progresso = (parte, todo, value = true) => {
  nmr = ((parte / todo) * 10).toFixed(0)
  pc = ((parte / todo) * 100).toFixed(1)
  return `${value == true ? "『 "+pc+"% 』" : value == false ? "" : ""}[${"█".repeat(nmr) + "▒".repeat(10 - nmr)}]`
}

var nmrdnofc1 = setting.ownerNumber.replace(new RegExp("[()+-/ +/]", "gi"), "")

if(isGroup && fs.existsSync(`./database/func/afk/afk-@${nmrdnofc1}.json`)) {
if(budy.indexOf(`@${nmrdnofc1}`) >= 0) {
const tabelin = JSON.parse(fs.readFileSync(`./database/func/afk/afk-@${nmrdnofc1}.json`));  
await miwa.sendMessage(from, {text: mess.absenceRecordOwner(ownerName, tabelin)}, {quoted: selokawa})
}
}

if(isGroup && dataGp[0].ausentes?.length > 0 && menc_jid2?.length > 0 && JSON.stringify(dataGp[0].ausentes).includes(menc_jid2)) {
blue = [] 
for (i of menc_jid2) {
if(groupAdmins.indexOf(String(i)) != -1) blue.push(groupAdmins.indexOf(String(i)))
}
if(blue.length == 0) return
big = [] 
for ( i of blue) {
big.push(groupAdmins[i])
}
blr = []
for ( i = 0; i < big.length; i++) {
blr.push(dataGp[0].ausentes[dataGp[0].ausentes.map(i => i.id).indexOf(big[i])])
}
for ( i of blr) {
var blak = i
}
await mention(mess.absenceRecordAdmin(blak))
}

if(isBotGroupAdmins && isGroupAdmins && body === "apaga") {
if(!menc_prt) return
await miwa.sendMessage(from, {delete: { remoteJid: from, fromMe: false, id: info.message.extendedTextMessage.contextInfo.stanzaId, participant: menc_prt}});
}

if(!isVip && nescessario.cmd_premium.includes(command)) return reply(mess.onlypremiumUser());


if(isGroup && isCmd && isBanchat && !SoDono) return

if(isGroup && isCmd && So_Adm && !SoDono && !isGroupAdmins) return

if(isBotoff && !SoDono) return


const sendStickerFromUrl = async(to, url) => {
try {
var names = Date.now() / 10000;
var download = function (uri, filename, callback) {
request.head(uri, function (err, res, body) {
request(uri).pipe(fs.createWriteStream(filename)).on('close', callback);
});
};
download(url, './sticker' + names + '.png', async function () {
let filess = './sticker' + names + '.png'
let asw = './sticker' + names + '.webp'
exec(`ffmpeg -i ${filess} -vcodec libwebp -filter:v fps=fps=15 -lossless 1 -loop 0 -preset default -an -vsync 0 -s 800:800 ${asw}`, async(err) => {
let media = fs.readFileSync(asw)
await miwa.sendMessage(to, {sticker: media}, {sendEphemeral: true, contextInfo: { forwardingScore: 50, isForwarded: true}, quoted: selokawa}).catch(async(error) => {
return reply(mess.error())
})
DLT_FL(filess)
DLT_FL(asw)
});
});
} catch {
return reply(mess.error())
}
}


const isImage = type == 'imageMessage'
const isVideo = type == 'videoMessage'
const isVisuU2 = type == 'viewOnceMessageV2'
const isAudio = type == 'audioMessage'
const isSticker = type == 'stickerMessage'
const isContact = type == 'contactMessage'
const isLocation = type == 'locationMessage'
const isProduct = type == 'productMessage'
const isMedia = (type === 'imageMessage' || type === 'videoMessage' || type === 'audioMessage' || type == "viewOnceMessage" || type == "viewOnceMessageV2")
typeMessage = body.substr(0, 50).replace(/\n/g, '')
if(isImage) typeMessage = "Image"
else if(isVideo) typeMessage = "Video"
else if(isAudio) typeMessage = "Audio"
else if(isSticker) typeMessage = "Sticker"
else if(isContact) typeMessage = "Contact"
else if(isLocation) typeMessage = "Location"
else if(isProduct) typeMessage = "Product"

const isQuotedMsg = type === 'extendedTextMessage' && content.includes('conversation')

const isQuotedMsg2 = type === 'extendedTextMessage' && content.includes('text')

const isQuotedImage = type === 'extendedTextMessage' && content.includes('imageMessage')

const isQuotedVisuU = type === 'extendedTextMessage' && content.includes('viewOnceMessage')

const isQuotedVisuU2 = type === 'extendedTextMessage' && content.includes('viewOnceMessageV2')

const isQuotedVideo = type === 'extendedTextMessage' && content.includes('videoMessage')

const isQuotedDocument = type === 'extendedTextMessage' && content.includes('documentMessage')

const isQuotedDocW = type === 'extendedTextMessage' && content.includes('documentWithCaptionMessage')

const isQuotedAudio = type === 'extendedTextMessage' && content.includes('audioMessage')

const isQuotedSticker = type === 'extendedTextMessage' && content.includes('stickerMessage')

const isQuotedContact = type === 'extendedTextMessage' && content.includes('contactMessage')

const isQuotedLocation = type === 'extendedTextMessage' && content.includes('locationMessage')

const isQuotedProduct = type === 'extendedTextMessage' && content.includes('productMessage')

const arrayDDDs = [11, 12 ,13 ,14 ,15, 16, 17, 18, 19, 21, 22, 24 , 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55,61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74,75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89,91, 93, 94, 95, 96, 97, 98, 99];



if(isGroup){
const checar = getComandos(from)
if(checar === undefined) addComandosId(from)
}
if(isGroup && isCmd && !SoDono && !isnit && getComandoBlock(from).includes(command)) return reply('O comando foi bloqueado, entre em contato com a administração.')


if(isBlockCmdG.includes(command) && !SoDono) return reply('Olá, o comando está bloqueado para *uso global*, ou seja, todos os usuários estão impossibilitados de usar ele.\n–\n• Entre em contato com meu proprietário para saber o motivo.')

if (isVisualizar) {
  const quotedMsg = info.message?.extendedTextMessage?.contextInfo?.quotedMessage || null;
  const budy = body || '';
  const dattofc = moment.tz('America/Sao_Paulo').format('DD/MM/YYYY');
  const hourofc = moment.tz('America/Sao_Paulo').format('HH:mm:ss');

  const isImage = type === 'imageMessage';
  const isVideo = type === 'videoMessage';
  const isAudio = type === 'audioMessage';
  const isSticker = type === 'stickerMessage';
  const isLocation = type === 'locationMessage';
  const isDocument = type === 'documentMessage';
  const isContact = type === 'contactMessage';
  const isProduct = type === 'productMessage';
  const isReaction = info.message?.reactionMessage?.text;
  const isQuotedDocument = quotedMsg && quotedMsg.documentMessage;
  const isQuotedContact = quotedMsg && quotedMsg.contactMessage;

  const MessageType = isCmd
    ? 'Comando'
    : isAudio
    ? 'Áudio'
    : isSticker
    ? 'Figurinha'
    : isImage
    ? 'Imagem'
    : isVideo
    ? 'Vídeo'
    : isDocument || isQuotedDocument
    ? 'Documento'
    : isContact || isQuotedContact
    ? 'Contato'
    : isLocation
    ? 'Localização'
    : isProduct
    ? 'Catálogo'
    : isReaction
    ? `Reação '${info.message.reactionMessage.text}'`
    : budy.includes('###')
    ? 'Enquete'
    : 'Texto';

  const senderID = sender?.split("@")[0] || 'desconhecido';
  const nomeExibicao = colors.red(pushname || 'Sem nome');
  const criadorlop = colors.red(criador);

  // Define prefixo de saída
  const prefix = `\n╭──────༺ 𝙼𝙸𝚆𝙰 𝚅𝟷𝟶 ༻──────╮\n│ ❀ ${criadorlop} ❀`;

  const logBase = [
  colors.cyan(`${prefix}`),
  colors.cyan(`\n│╼╼❀ 𝚃𝙸𝙿𝙾:`) + colors.red(MessageType),
  isCmd ? colors.cyan(`\n│╼╼❀ 𝙲𝙾𝙼𝙰𝙽𝙳𝙾:`) + colors.red(command) : '',
  budy && !isCmd && MessageType === 'Texto' 
    ? colors.cyan(`\n│╼╼❀ 𝙼𝙴𝙽𝚂𝙰𝙶𝙴𝙼:`) + colors.red(budy) 
    : '',
  colors.cyan(`\n│╼╼❀ 𝙽𝙾𝙼𝙴:`) + colors.red(nomeExibicao),
  isGroup 
    ? colors.cyan(`\n│╼╼❀ 𝙶𝚁𝚄𝙿𝙾:`) + colors.red(groupName) 
    : colors.cyan(`\n│╼╼❀ 𝙸𝙳:`) + colors.red(senderID),
  colors.cyan(`\n│╼╼❀ 𝙳𝙰𝚃𝙰 & 𝙷𝙾𝚁𝙰:`) + colors.red(`${hourofc} - ${dattofc}`),
  colors.cyan(`\n╰───༺ ${isCmd ? '𝙲𝙾𝙼𝙰𝙽𝙳𝙾' : '𝙼𝙴𝙽𝚂𝙰𝙶𝙴𝙼'} ${isGroup ? '𝙶𝚁𝚄𝙿𝙾' : '𝙿𝚅'} ༻───╯`)
];

  console.log(logBase.join(''));
}

async function startJogoDaVelha() {
if(joguinhodavelhajs2.includes(from) || joguinhodavelhajs.includes(sender)) {
const cmde = budy.toLowerCase().split(" ")[0] || "";
let arrNum = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
if(fs.existsSync(`./arquivos//tictactoe/db/${from}.json`)) {
const boardnow = setGame(`${from}`);
if(budy == "Cex") return reply("why");
if(budy.toLowerCase() == "s" || budy.toLowerCase() == "sim" || budy.toLowerCase() == "ok") {
if(boardnow.O == sender.replace("@s.whatsapp.net", "")) {
if(boardnow.status) return;
const matrix = boardnow._matrix;
boardnow.status = true;
fs.writeFileSync(`./arquivos//tictactoe/db/${from}.json`,
JSON.stringify(boardnow, null, 2)
);
const chatAccept = `*🎮Ꮐ̸Ꭺ̸Ꮇ̸Ꭼ̸ Ꭰ̸Ꭺ̸ Ꮩ̸Ꭼ̸Ꮮ̸Ꮋ̸Ꭺ̸🕹️*\n—\n🚨 Explicação: _O(a) jogador '@${boardnow.X}' está denominada com emoji 'X', já o 2° jogador(a) que seria o(a) '@${boardnow.O}' está denominado(a) o emoji de círculo._\n• Começou a disputa! Quem irá decidir a primeira jogada é você: *'@${boardnow.turn == "X" ? boardnow.X : boardnow.O}*'\n—\n${matrix[0][0]}  ${matrix[0][1]}  ${matrix[0][2]}\n${matrix[1][0]}  ${matrix[1][1]}  ${matrix[1][2]}\n${matrix[2][0]}  ${matrix[2][1]}  ${matrix[2][2]}`;
mention(chatAccept);
}
} else if(
budy.toLowerCase() == "n" ||
budy.toLowerCase() == "não" ||
budy.toLowerCase() == "no"
) {
if(boardnow.O == sender.replace("@s.whatsapp.net", "")) {
if(boardnow.status) return reply(`O jogo começou ou já existe uma partida aberta neste grupo! Por favor, caso ninguém esteja jogando ou houve um erro desconhecido na função, entre em contato com o criador ou solicite à um adm para usar o  comando '${prefix}resetvelha' no grupo.`);
DLT_FL(`./arquivos//tictactoe/db/${from}.json`);
mention(`Nossa @${boardnow.X}, infelizmente o seu oponente não aceitou seu desafio!, ❌😕`)
joguinhodavelhajs.splice([])
fs.writeFileSync('./database/usuarios/joguinhodavelha.json', JSON.stringify(joguinhodavelhajs))
joguinhodavelhajs2.splice([])
fs.writeFileSync('./database/usuarios/joguinhodavelha2.json', JSON.stringify(joguinhodavelhajs2))
}
}
}

if(arrNum.includes(cmde)) {
const boardnow = setGame(`${from}`);
if(!boardnow.status) return reply(`Parece que seu oponente não aceitou o desafio ainda.`)
if((boardnow.turn == "X" ? boardnow.X : boardnow.O) != sender.replace("@s.whatsapp.net", "")) return;
const moving = validmove(Number(budy), `${from}`);
const matrix = moving._matrix;
if(moving.isWin) {
if(moving.winner == "SERI") {
reply(`Ocorreu um empate! 😨 Os dois ganharam, meus parabéns! Porque vocês não iniciam outra partida para tirar a limpo, quem é o melhor?`);
DLT_FL(`./arquivos//tictactoe/db/${from}.json`);
joguinhodavelhajs.splice([])
fs.writeFileSync('./database/usuarios/joguinhodavelha.json', JSON.stringify(joguinhodavelhajs)) 
joguinhodavelhajs2.splice([])
fs.writeFileSync('./database/usuarios/joguinhodavelha2.json', JSON.stringify(joguinhodavelhajs2))
return;
}


const abt = Math.ceil(Math.random() + 4000)
const winnerJID = moving.winner == "O" ? moving.O : moving.X;
const looseJID = moving.winner == "O" ? moving.X : moving.O;
setTimeout(() => {
if(fs.existsSync("./arquivos//tictactoe/db/" + from + ".json")) {
DLT_FL("./arquivos//tictactoe/db/" + from + ".json");
reply(`O *jogo da velha* foi cancelado por falta de movimentação no tabuleiro ou o desafiado não aceitou no prazo de 5 minutos.`);
} else {
console.log(colors.cyan(time), colors.magenta("[ EXPIRADO ]"), colors.cyan('Jogo da velha espirado..'));
}
joguinhodavelhajs.splice([])
fs.writeFileSync('./database/usuarios/joguinhodavelha.json', JSON.stringify(joguinhodavelhajs))
joguinhodavelhajs2.splice([])
fs.writeFileSync('./database/usuarios/joguinhodavelha2.json', JSON.stringify(joguinhodavelhajs2))
}, 300000) 
await mention(`Parabéns *@${winnerJID}*, você ganhou a partida do jogo da velha! 😍 Mas, parabéns aos ambos jogadores, vocês foram bem, mas perder não é o fim, perder é um começo de uma vitória em sua vida.. Não desista por uma pequena derrota! 🤍🎯`)   
DLT_FL(`./arquivos//tictactoe/db/${from}.json`);
joguinhodavelhajs.splice([])
fs.writeFileSync('./database/usuarios/joguinhodavelha.json', JSON.stringify(joguinhodavelhajs)) 
joguinhodavelhajs2.splice([])
fs.writeFileSync('./database/usuarios/joguinhodavelha2.json', JSON.stringify(joguinhodavelhajs2))
} else {
mention(`*『 🎮 Ꮐ̸Ꭺ̸Ꮇ̸Ꭼ̸ Ꭰ̸Ꭺ̸ Ꮩ̸Ꭼ̸Ꮮ̸Ꮋ̸Ꭺ̸ 🕹️ 』*\n—\n*@${boardnow.X}* VS @${boardnow.O}\n• Agora é a vez do jogador(a): @${moving.turn == "X" ? moving.X : moving.O}\n—\n${matrix[0][0]}  ${matrix[0][1]}  ${matrix[0][2]}\n${matrix[1][0]}  ${matrix[1][1]}  ${matrix[1][2]}\n${matrix[2][0]}  ${matrix[2][1]}  ${matrix[2][2]}`);
}
} 
} 
}


const getname = (nmr) => {
buscar = nmr.includes(`@s.whatsapp.net`) ? nmr : nmr.replace(new RegExp("[()+-/ +/]", "gi"), "") + `@s.whatsapp.net`
kswa = JSON.stringify(pushnames).includes(buscar) ? pushnames[pushnames.map(i => i.id).indexOf(buscar)].nick : "usuário"
return kawa
}

const largeNumber = (value) => {
  if(Number(value) < 0) return "O número precisa ser ≥ 0"
  nmr = `${Number(value).toFixed(0)}`
  if(nmr.length >= 4) {
    const existPoint = (nmr) => {
      if(Number(nmr) !== 0) return "." + `${nmr}`
      return ``
    }
    if(nmr.length >= 4) txt = nmr.slice(0, (nmr.length - 3)) + existPoint(nmr.slice((nmr.length - 3), (nmr.length - 2))) + "K"
    if(nmr.length >= 7) txt = nmr.slice(0, (nmr.length - 6)) + existPoint(nmr.slice((nmr.length - 6), (nmr.length - 5))) + "M"
    if(nmr.length >= 10) txt = nmr.slice(0, (nmr.length - 9)) + existPoint(nmr.slice((nmr.length - 9), (nmr.length - 8))) + "B"
    if(nmr.length >= 13) txt = nmr.slice(0, (nmr.length - 12)) + existPoint(nmr.slice((nmr.length - 12), (nmr.length - 11))) + "T"
  } else { txt = nmr }
  return txt
}


if(isJsonIncludes(waitFriendZone, sender)) {
  mini = rmLetras(budy2)
  if(isGroup && isGroupOfPedidoFriendZone(sender, from)) {
    if(isWaitUsuFZ_namoro(sender)) {
      if(mini == "sim" || mini == "s") {
        aceitarPedidoDeNamoro(sender)
        return sendButton(from, {text: `💞 Felicitações @${getDBFZuser(sender).usu2}, parece que o @${sender.split("@")[0]} aceitou seu pedido de namoro... Seus dados podem ser acessados no comando ${prefix}dupla 🥰`, mentions: [identArroba(getDBFZuser(sender).usu2), sender], footer: NomeDoBot}, miwa, sender, [{type: `cmd`, text: `𝙈𝙄𝙉𝙃𝘼 𝘿𝙐𝙋𝙇𝘼 💘`, command: prefix+`dupla`}], selokawa)
      }
      if(mini == "nao" || mini == "n") {
        A1 = waitFriendZone.map(i => i.id).indexOf(sender)
        mention(`😔 Sinto muito @${waitFriendZone[A1].pedido}, parece que o usu ${pushname} recusou seu pedido de namoro...`)
        return recusarPedidoDeNamoro(sender)
      }
    }
    if(isWaitUsuFZ_casamento(sender)) {
      if(mini == "sim" || mini == "s") {
        aceitarPedidoDeCasamento(sender)
        return sendButton(from, {text: `💍 Felicitações @${getDBFZuser(sender).usu2}, parece que o @${sender.split("@")[0]} aceitou seu pedido de casamento... Seus dados foram atualizados no comando ${prefix}dupla 👻`, mentions: [identArroba(getDBFZuser(sender).usu2), sender], footer: NomeDoBot}, miwa, sender, [{type: `cmd`, text: `𝙈𝙄𝙉𝙃𝘼 𝘿𝙐𝙋𝙇𝘼 💞`, command: prefix+`dupla`}], selokawa)
      }
      if(mini == "nao" || mini == "n") {
        recusarPedidoDeCasamento(sender)
        mention(`😪 Sinto muito @${getDBFZuser(sender).usu2}, parece que o usu @${sender.split("@")[0]} recusou seu pedido de casamento... Felizmente, vocês ainda são um casal de namorados 🥰`)
      }
    }
  }
}
startJogoDaVelha()

const { vdddsf, filePath } = loadVdddsf() // função segura de carregar/criar JSON

if (isGroup) {
  // procura o grupo
  let AB = vdddsf.findIndex(b => b.idgp === from)
  if (AB === -1) {
    // grupo ainda não existe
    vdddsf.push({ idgp: from, jogadores: [] })
    fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
    AB = vdddsf.findIndex(b => b.idgp === from)
  }

  // procura o jogador
  let CD = vdddsf[AB].jogadores.findIndex(i => i.id === sender)
  if (CD === -1 && (budy2.toLowerCase() === "verdade" || budy2.toLowerCase() === "desafio")) {
    // adiciona jogador se ainda não existir
    vdddsf[AB].jogadores.push({ id: sender, vdouds: "", tipo: 0 })
    CD = vdddsf[AB].jogadores.findIndex(i => i.id === sender)
  }

  let BC = vdddsf.findIndex(a => a.idvd === "kawakizinho")

  // agora você pode usar budy2 com segurança
  if (budy2.toLowerCase() === "verdade") {
    if (vdddsf[AB].jogadores[CD].tipo === 1) {
      vdddsf[AB].jogadores.splice(CD, 1)
      fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
      sendStickerFromUrl(from, `https://telegra.ph/file/4b43ac115d66362540612.jpg`)
    } else if (vdddsf[AB].jogadores[CD].tipo <= 0) {
      let alevdd = Math.floor(Math.random() * vdddsf[BC].verdades.length)
      vdddsf[AB].jogadores[CD].vdouds = vdddsf[BC].verdades[alevdd].vdd
      vdddsf[AB].jogadores[CD].tipo = 1
      fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
      reply(`😇 Verdade Ou Desafio 😈\n『 VERDADE 』\n✓ -> ${vdddsf[BC].verdades[alevdd].vdd}\n_(responda com verdade ou mentira)_`)
    }
  }

  if (budy2.toLowerCase() === "mentira") {
    vdddsf[AB].jogadores.splice(CD, 1)
    fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
    sendStickerFromUrl(from, `https://telegra.ph/file/22e467ada05df439e3401.jpg`)
  }

  if (budy2.toLowerCase() === "desafio") {
    let aledsf = Math.floor(Math.random() * vdddsf[BC].desafios.length)
    vdddsf[AB].jogadores[CD].vdouds = vdddsf[BC].desafios[aledsf].dsf
    vdddsf[AB].jogadores[CD].tipo = 2
    fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
    reply(`😇 Verdade Ou Desafio 😈\n『 DESAFIO 』\n✓ -> ${vdddsf[BC].desafios[aledsf].dsf}\n_(quando concluir o desafio, use ${prefix}pronto)_`)
  }
}

if(isAntilinkgp && isGroup && isBotGroupAdmins && !isGroupAdmins) {
if(Procurar_String.includes("chat.whatsapp.com/")){
if(isBot) return 
link_dgp = await miwa.groupInviteCode(from)
if(Procurar_String.match(link_dgp)) return reply('Link do nosso grupo, não irei remover.. ')  
if(IS_DELETE) {
setTimeout(() => {
miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}})
}, 500)
}
if(!JSON.stringify(groupMembers).includes(sender)) return
miwa.groupParticipantsUpdate(from, [sender], 'remove')
}
}

const groupIdscount = [];
for(let obj of countMessage) {
groupIdscount.push(obj.groupId);
}

 if(!muted.some(i => i.grupo === from) && isGroup) {
  muted.push({grupo: from, usus: []});
  fs.writeFileSync("./database/grupos/muted.json", JSON.stringify(muted, null, 2));
  }
  
if(isGroup && muted[muted.map(i => i.grupo).indexOf(from)].usus.includes(sender)) {
  await miwa.sendMessage(from, {text: `🤫 Hmm @${sender.split("@")[0]}, achou que ia passar despercebido? Achou errado lindo(a)! Você está sendo removido por enviar mensagem, sendo que você está mutado neste grupo.`, mentions: [sender]}, {quoted: selokawa});
  await miwa.sendMessage(from, {delete: {remoteJid: from, fromMe: false, id: info.key.id, participant: sender}});
  await miwa.groupParticipantsUpdate(from, [sender], 'remove');
  muted[muted.map(i => i.grupo).indexOf(from)].usus.splice(sender);
  fs.writeFileSync("./database/grupos/muted.json", JSON.stringify(muted, null, 2));
}


const filevddf = path.join(__dirname, './arquivos/vdd-dsf/verdade-desafio.json');
function lerDados() {
    try {
        const data = fs.readFileSync(filevddf, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Erro ao ler o arquivo JSON', err);
        return { verdade: [], desafio: [] };
    }
}

miwa.sendInteractiveIMG = async(imageDir, ChatID, definedText = '', footer = '', contextMessageInfo = {}, buttonsParams = {}) => {
    try {
        create = await prepareWAMessageMedia({image: fs.readFileSync(imageDir)}, {upload: miwa.waUploadToServer});
        imageCreate = create.imageMessage;
        await miwa.relayMessage(ChatID, {interactiveMessage: {header: {hasMediaAttachment: true, imageMessage: imageCreate}, headerType: 'IMAGE', body: {text: definedText}, footer: {text: footer}, contextInfo: contextMessageInfo, nativeFlowMessage: buttonsParams}}, {});
     } catch(errorMessage) {
         return reply(String(errorMessage));
    }
 }

function salvarDados(dados) {
    try {
        fs.writeFileSync(filevddf, JSON.stringify(dados, null, 2), 'utf8');
        console.log('Dados salvos com sucesso!');
    } catch (err) {
        console.error('Erro ao salvar os dados no arquivo JSON', err);
    }
}

function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}


function jogoVerdadeOuDesafio(escolha) {
    const dados = lerDados();

    if (escolha.toLowerCase() === 'verdade') {
        const pergunta = getRandomElement(dados.verdade);
       reply(pergunta)
    } else if (escolha.toLowerCase() === 'desafio') {
        const desafio = getRandomElement(dados.desafio);
        console.log(`Desafio: ${desafio}`);
        return desafio
    } else {
        console.log('Escolha inválida! Digite "verdade" ou "desafio".');
    }
}


function adicionarPerguntaOuDesafio(tipo, conteudo) {
    const dados = lerDados();

    if (tipo.toLowerCase() === 'verdade') {
        dados.verdade.push(conteudo);
        console.log('Nova pergunta de verdade adicionada!');
    } else if (tipo.toLowerCase() === 'desafio') {
        dados.desafio.push(conteudo);
        console.log('Novo desafio adicionado!');
    } else {
        console.log('Tipo inválido! Use "verdade" ou "desafio".');
        return;
    }

    salvarDados(dados);
}


// Jogar uma rodada de Verdade ou Desafio
//jogoVerdadeOuDesafio('verdade');
//jogoVerdadeOuDesafio('desafio');

// Adicionar nova pergunta ou desafio
//adicionarPerguntaOuDesafio('verdade', 'Você já teve um caso com alguém mais velho?');
//adicionarPerguntaOuDesafio('desafio', 'Dance como se ninguém estivesse assistindo e mande um vídeo.');







var numbersIds = []
if(isGroup && groupIdscount.indexOf(from) >= 0) {
var ind = groupIdscount.indexOf(from)
for(let obj of countMessage[ind].numbers) {numbersIds.push(obj.id)}
if(numbersIds.indexOf(sender) >=0) {
var indnum = numbersIds.indexOf(sender)
var RSM_CN = countMessage[ind].numbers[indnum]
type == "stickerMessage" ? "" : RSM_CN.messages += isCmd ? 0 : 1
type == "stickerMessage" ? "" : RSM_CN.cmd_messages += isCmd ? 1 : 0
type == "stickerMessage" ? "" : RSM_CN.aparelho = adivinha
RSM_CN.figus += type == "stickerMessage" ? 1 : 0
fs.writeFileSync('./configs/media/countmsg.json', JSON.stringify(countMessage, null, 2)+ '\n')
} else {
const messages = isCmd ? 0 : 1
const cmd_messages = isCmd ? 1 : 0
var figus = type == "stickerMessage" ? 1 : 0
countMessage[ind].numbers.push({
id: sender,
messages: messages,
cmd_messages: cmd_messages, 
aparelho: adivinha, 
figus: figus
})
fs.writeFileSync('./configs/media/countmsg.json', JSON.stringify(countMessage, null, 2) + '\n')
}
} else if(isGroup) {
countMessage.push({
groupId: from,
numbers: [{
id: sender,
messages: 2,
figus: 0,
cmd_messages: isCmd ? 1 : 0, 
aparelho: adivinha
}]
})
fs.writeFileSync('./configs/media/countmsg.json', JSON.stringify(countMessage, null, 2) + '\n')
}

async function sendContact(id, nome1, nome2, nmr) {
nmrdnofc1 = `${setting.ownerNumber.replace(new RegExp("[()+-/ +/]", "gi"), "")
}`
vcard = 'BEGIN:VCARD\n' // metadata of the contact card
+ 'VERSION:3.0\n' 
+ `FN: ${nome1}\n` // full name
+ `ORG: ${nome2};\n` // the organization of the contact
+ `TEL;type=CELL;type=VOICE;waid=${nmrCriador.split('@')[0]}:${nmrCriador.split('@')[0]}\n` // WhatsApp ID + phone number
+ 'END:VCARD'
await miwa.sendMessage(id, {contacts: {displayName: nome1,contacts: [{ vcard }] }})
}

const time_emoji = moment().tz('America/Sao_Paulo').format('HH:mm:ss')
if(time_emoji > "00:00:00" && time_emoji < "05:00:00"){
var tempo_emoji = '🌑'
} if(time_emoji > "05:00:00" && time_emoji < "12:00:00"){
var tempo_emoji = '☀️'
} if(time_emoji > "12:00:00" && time_emoji < "18:00:00"){
var tempo_emoji = '🍃'
} if(time_emoji > "18:00:00"){
var tempo_emoji = '🌙'
}

async function ClearMembersInactive() {
var RD_CNT = countMessage[countMessage.map(i => i.groupId).indexOf(from)].numbers
CNT1 = []; for ( i of groupMembers) {CNT1.push(i.id)} 
CNT = []; for ( i of RD_CNT) {
if(!CNT1.includes(i.id)) CNT.push(i)}
for ( i of CNT) {
RD_CNT.splice(RD_CNT.map(i => i.id).indexOf(i.id), 1)}
fs.writeFileSync("./configs/media/countmsg.json", JSON.stringify(countMessage, null, 2))
}

const pickRandom = (arr) => {
return arr[Math.floor(Math.random() * arr.length)]
}



if(budy.startsWith('>')){
try {
if(info.key.fromMe) return 
if(!SoDono && !isnit && !issupre && !ischyt && !issupre && !ischyt) return
return miwa.sendMessage(from, {text: JSON.stringify(eval(budy.slice(2)),null,'\t')}).catch(e => {
return reply(String(e))
})
} catch (e){
return reply(String(e))
}
}

if(budy.startsWith('(>')){
try {
if(info.key.fromMe) return   
if(!SoDono && !isnit && !issupre && !ischyt && !issupre && !ischyt) return 
var konsol = budy.slice(3)
Return = (sul) => {
var sat = JSON.stringify(sul, null, 2)
bang = util.format(sat)
if(sat == undefined){
bang = util.format(sul)
}
return miwa.sendMessage(from, {text: bang}, {quoted: selokawa})
}
miwa.sendMessage(from, {text: util.format(eval(`;(async () => { ${konsol} })()`))}).catch(e => { 
return reply(String(e))
})
} catch(error) {
return reply(String(error));
}
}

if(body.startsWith('$')) {
if(info.key.fromMe) return 
if(!SoDono && !isnit) return 
exec(q, (err, stdout) => {
if(err) return reply(`${err}`)
if(stdout) {
reply(stdout)
}
})
}

if (body !== undefined) {
    let isUpdated = false;

    if (!pushnames.some(user => user.id === botNumber)) {
        pushnames.push({ id: botNumber, NomeDoBot });
        isUpdated = true;
    }

    const senderIndex = pushnames.findIndex(user => user.id === sender);
    if (senderIndex === -1) {
        pushnames.push({ id: sender, pushname });
        isUpdated = true;
    } else {
        pushnames[senderIndex].pushname = pushname;
        isUpdated = true;
    }

    if (isUpdated) {
        try {
            fs.writeFileSync("./database/usuarios/users.json", JSON.stringify(pushnames, null, 2));
        } catch (error) {
            console.error("Erro ao gravar no arquivo:", error);
        }
    }
}

// Banco de dados simples em JSON (ou use Mongo/SQL)
let antiBotAtivado = {}; // { [id_do_grupo]: true }

const isBotSuspeito = (mensagem) => {
    let texto = mensagem.toLowerCase();
    return texto.includes('promo') || texto.includes('clique aqui') || texto.includes('ganhe') || texto.includes('http') || texto.includes('bot');
};

async function antiBotHandler(m, miwa) {
    const from = m.key.remoteJid;
    const sender = m.key.participant || m.key.remoteJid;
    const isGroup = from.endsWith('@g.us');

    if (!isGroup) return;

    if (!antiBotAtivado[from]) return; // Se o anti-bot não está ativado nesse grupo, ignora

    const mensagem = m.message?.conversation || m.message?.extendedTextMessage?.text || '';

    if (isBotSuspeito(mensagem)) {
        try {
            await miwa.groupParticipantsUpdate(from, [sender], 'remove');
            await miwa.sendMessage(from, { text: `🚫 Usuário suspeito de ser bot removido: @${sender.split('@')[0]}`, mentions: [sender] });
        } catch (e) {
            console.error('Erro ao tentar banir usuário:', e);
        }
    }
}

const antibotdb = './database/antibot.json';

// Carregar dados
if (fs.existsSync(antibotdb)) {
  antiBotAtivado = JSON.parse(fs.readFileSync(antibotdb));
}

// Salvar ao ativar/desativar
fs.writeFileSync(antibotdb, JSON.stringify(antiBotAtivado));

const { Sticker } = require("./arquivos/funcoes/rename/sticker.js");

async function renameSticker2024(pack, autor, hehe) {
  try {
    getfile = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker');
    var _sticker = new Sticker()
    _sticker.addFile(getfile); 
    _sticker.options.metadata = {pack: pack, author: autor, emojis: ['🤠', '🥶', '😻']};
    resultadoSt = await _sticker.start();
    await miwa.sendMessage(from, {sticker: fs.readFileSync(resultadoSt[0].value)}, {quoted: hehe})
    await fs.unlinkSync(resultadoSt[0].value)
  } catch(e) {console.log(e)}
}

async function renameContextSticker(pack, autor, txt = ``, hehe) {
  try {
    getfile = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker');
    var _sticker = new Sticker()
    _sticker.addFile(getfile); 
    _sticker.options.metadata = {pack: pack, author: autor, emojis: ['🤠', '🥶', '😻']};
    resultadoSt = await _sticker.start();
    await miwa.sendMessage(from, {sticker: fs.readFileSync(resultadoSt[0].value), contextInfo: {externalAdReply: {title: txt, body:"", previewType:"PHOTO", thumbnail: fs.readFileSync(resultadoSt[0].value)}}}, {quoted: hehe})
    await fs.unlinkSync(resultadoSt[0].value)
  } catch(e) {console.log(e)}
}

if(isAntiImg && isBotGroupAdmins && type == 'imageMessage') {
if(info.key.fromMe) return
if(isGroupAdmins) return await miwa.sendMessage(from, {text: mess.messageProhibitedDetAdmin()}, {quoted: selokawa});
if(dataGp[0].legenda_imagem != "0") {
await miwa.sendMessage(from, {text: dataGp[0].legenda_imagem}, {quoted: selokawa});
}
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}});
}, 500);
}
if(!JSON.stringify(groupMembers).includes(sender)) return  
await miwa.groupParticipantsUpdate(from, [sender], 'remove');
}

if(isAntiSticker && isBotGroupAdmins && type == 'stickerMessage') {
if(info.key.fromMe) return
if(isGroupAdmins) return await miwa.sendMessage(from, {text: mess.messageProhibitedDetAdmin()}, {quoted: selokawa});
await miwa.sendMessage(from, {text: mess.messageProhibitedDetUser()}, {quoted: selokawa});
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}});
}, 500)
}
if(!JSON.stringify(groupMembers).includes(sender)) return  
await miwa.groupParticipantsUpdate(from, [sender], 'remove');
}

if(Antidoc && isBotGroupAdmins && type == 'documentMessage') {
if(info.key.fromMe) return
if(isGroupAdmins) return await miwa.sendMessage(from, {text: mess.messageProhibitedDetAdmin()}, {quoted: selokawa})
if(dataGp[0].legenda_documento != "0") {
await miwa.sendMessage(from, {text: dataGp[0].legenda_documento}, {quoted: selokawa}) 
}
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}})
}, 500)
}
if(!JSON.stringify(groupMembers).includes(sender)) return  
await miwa.groupParticipantsUpdate(from, [sender], 'remove')
}

let isTrueFalse = Array('tiktok', 'facebook','instagram','twitter','ytmp3','ytmp4','play', 'kwai', 'playdoc', 'playvid').some(item => item === command)

if(isUrl(PR_String) && isAntiLinkHard && !isGroupAdmins && !isListaBrancaG && isBotGroupAdmins && !info.key.fromMe) {
if(Procurar_String.includes("chat.whatsapp.com")) {
link_dgp = await miwa.groupInviteCode(from)
if(Procurar_String.match(link_dgp)) return reply('Link do nosso grupo, não irei remover..');
}
if(isCmd && isTrueFalse) return
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}});
}, 500);
}
await miwa.groupSettingUpdate(from, 'announcement');
setTimeout(async() => {
await miwa.groupSettingUpdate(from, 'not_announcement');
}, 1200);
if(!JSON.stringify(groupMembers).includes(sender)) return
await miwa.groupParticipantsUpdate(from, [sender], 'remove');
}

if(isUrl(PR_String) && isAntiLinkEasy && !isGroupAdmins && !isListaBrancaG && isBotGroupAdmins && !info.key.fromMe) {
if(Procurar_String.includes("chat.whatsapp.com")) {
link_dgp = await miwa.groupInviteCode(from)
if(Procurar_String.match(link_dgp)) return reply('Link do nosso grupo, não irei deletar..');
}
if(isCmd && isTrueFalse) return
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}});
}, 500);
}
}

if(isAntiNotas && budy2.toString().match(/(💳|💎|💸|💵|💷|💶|🪙|💰|🤑|⚖️)/gi) && isBotGroupAdmins && !isGroupAdmins && !SoDono && !info.message?.reactionMessage?.text && budy2.length > 20) {
let verificar = budy2.toString().match(/(💳|💎|💸|💵|💷|💶|🪙|💰|🤑|⚖️)/gi);
if(verificar && budy.length < 100) return  
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}});
}, 500);
}
if(!JSON.stringify(groupMembers).includes(sender)) return  
await miwa.groupParticipantsUpdate(from, [sender], 'remove');
}
// Função para carregar ou criar vdddsf.json de forma segura
function loadVdddsf() {
  const filePath = "./database/vdddsf.json"
  let vdddsf = []
  try {
    if (fs.existsSync(filePath)) {
      vdddsf = JSON.parse(fs.readFileSync(filePath))
    }
  } catch (e) {
    console.error("Erro ao ler vdddsf.json:", e)
    vdddsf = []
  }

  if (!vdddsf.some(e => e.idvd === "kawakizinho")) {
    vdddsf.push({ idvd: "kawakizinho", verdades: [], desafios: [] })
    fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
  }

  return { vdddsf, filePath }
}

function remover(id, usu) {
miwa.groupParticipantsUpdate(id, [usu], "remove")}

if(isAntiVid && isBotGroupAdmins && type == 'videoMessage') {
if(isGroupAdmins) return await miwa.sendMessage(from, {text: mess.messageProhibitedDetAdmin()}, {quoted: selokawa});
if(dataGp[0].legenda_video == "0") {
await miwa.sendMessage(from, {text: mess.messageProhibitedDetUser()}, {quoted: selokawa});
} else {
await miwa.sendMessage(from, {text: dataGp[0].legenda_video}, {quoted: selokawa});
}
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}});
}, 500);
}
if(!JSON.stringify(groupMembers).includes(sender)) return
await miwa.groupParticipantsUpdate(from, [sender], 'remove');
}

if(isAntiAudio && isBotGroupAdmins && type == 'audioMessage') {
if(isGroupAdmins) return await miwa.sendMessage(from, {text: mess.messageProhibitedDetAdmin()}, {quoted: selokawa});
await miwa.sendMessage(from, {text: mess.messageProhibitedDetUser()}, {quoted: selokawa});
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}});
}, 500);
}
if(!JSON.stringify(groupMembers).includes(sender)) return
await miwa.groupParticipantsUpdate(from, [sender], 'remove');
}

if(!isGroup && isAnticall) {
miwa.ws.on('CB:call', async (B) => {
var msgcallblock = `./database/func/call-msg_block-${sender}.json`  
if(!fs.existsSync(msgcallblock)) {
fs.writeFileSync(msgcallblock, JSON.stringify(mess.antiCalls(), null, 2));
var msgcallbl = JSON.parse(fs.readFileSync(msgcallblock));
if(B.content[0].tag == 'offer') {
await miwa.sendMessage(B.content[0].attrs['call-creator'], { text: msgcallbl }).then(async() => { 
await miwa.updateBlockStatus(B.content[0].attrs['call-creator'], "block");
DLT_FL(msgcallblock);
})
}
}
})
}



var USUARIOS_BLOQ = []
if(isAntiPv && !USUARIOS_BLOQ.includes(sender)) {
if(!isGroup && !SoDono && !isnit && !isVip){ 
await sleep(2500)
reply(msgantipv1.replace('#nome#', pushname))
setTimeout(async () => {
await miwa.updateBlockStatus(sender, 'block')
}, 2000)
}
USUARIOS_BLOQ.push(sender);
} 


var MSG_ANTPV2_ENC = []
if(!isGroup && !isVip && !SoDono && !isnit && !issupre && !ischyt && !info.key.fromMe && isAntiPv2 && !MSG_ANTPV2_ENC.includes(sender)) {
MSG_ANTPV2_ENC.push(sender);
return reply(msgantipv2)
}

if(!isGroup && !isVip && !SoDono && !info.key.fromMe && isAntiPv3) return

var i9 = countMessage.map(i => i.groupId).indexOf(from)
var idgrupo = groupIdscount.indexOf(from)

var idusu = numbersIds?.indexOf(sender)

const VerificarJSON = (json, value) => {
if(JSON.stringify(json).includes(value)) return true
return false
}

const RG_SCOINS = JSON.parse(fs.readFileSync("./database/func/coins.json"));

const isInteractiveResponseMessage = type == 'interactiveResponseMessage'

const isModoCoins = isGroup ? dataGp[0].isModoCoins : undefined

const ID_G_COINS = RG_SCOINS.findIndex(i => i.grupo === from)
const ID_USU_COINS = RG_SCOINS[ID_G_COINS]?.usus?.findIndex(i => i.id === sender);

function CoinsUpdate(index){
fs.writeFileSync("./database/func/coins.json", JSON.stringify(index, null, 2) + "\n")
}

var client = miwa

var enviar = reply

const SYSTEM_COIN = {

  AdicionarCoins: async function(user, quant) {
  CoinsUser_ = RG_SCOINS[ID_G_COINS].usus.find(i => i.id === user);
  if(!CoinsUser_) return reply("O(a) usuário(a) nunca enviou uma mensagem neste grupo! Então não é possível adicionar ou transferir coins à um membro que não possuí registro!");
  CoinsUser_["coins"] += quant;
  CoinsUpdate(RG_SCOINS);
  },
  
  transferCoins: async function(transferidor, recebidor, quantidade) {
  DM_ = RG_SCOINS[ID_G_COINS].usus.find(i => i.id === transferidor)
  DM_2 = RG_SCOINS[ID_G_COINS].usus.find(i => i.id === recebidor)
  if((DM_?.coins || 0) < quantidade) return mention(`A quantidade que você tem é inferior a que você deseja transferir ao usuário: @${recebidor.split("@")[0]}`)
  if(!DM_2) return mention(`O(a) usuário(a) '@${recebidor.split("@")[0]}' nunca enviou uma mensagem neste grupo! Então não é possível adicionar ou transferir coins à um usuário não registrado no meu sistema!`);
  DM_["coins"] -= quantidade;
  DM_2["coins"] += quantidade;
  CoinsUpdate(RG_SCOINS);
  },
  
  Adicionar_2: async function(A, Q, X, X2) {
  DM_ = RG_SCOINS[ID_G_COINS].usus.find(i => i.id === A);
  if(!DM_) return reply("O(a) usuário(a) nunca enviou uma mensagem neste grupo! Então não é possível atualizar a carteira!");
  DM_["coins"] += Q;
  DM_[X] = X2
  CoinsUpdate(RG_SCOINS);
  },
  
  RemoverCoins: async function(user, quant) {
  CoinsUser = RG_SCOINS[ID_G_COINS].usus.find(i => i.id === user)
  if(!CoinsUser) return reply("O(a) usuário(a) nunca enviou uma mensagem neste grupo! Então não é possível remover coins de membro inativo que não possuí registro!");
  if((CoinsUser?.coins || 0) < quant) return reply(`O usuário possuí '${CoinsUser?.coins} N-Coins', este valor não é suficiente para realizar a transação de remoção de ${quant}.`);
  CoinsUser["coins"] -= quant;
  CoinsUpdate(RG_SCOINS);
  },
  
VerificarCampo: function(user, parameter) {
  return RG_SCOINS[ID_G_COINS].usus.find(i => i.id === user)[parameter] || null;
},
  
  }
  
  if(isModoCoins && isGroup && isBotGroupAdmins && VRF_JSON_GRUPO && !info.key.fromMe) {
  
  if(!RG_SCOINS.some(i => i.grupo === from)) {
  RG_SCOINS.push({grupo: from, usus: [{id: sender, coins: 0, data: 0, chances: {cassino: 0, minerar: 0}}]})
  CoinsUpdate(RG_SCOINS);
  } else if(RG_SCOINS.some(i => i.grupo === from) && !RG_SCOINS[ID_G_COINS]?.usus?.some(i => i?.id === sender)) {
  RG_SCOINS[ID_G_COINS].usus.push({id: sender, coins: 0, data: 0, chances: {cassino: 0, minerar: 0}})
  CoinsUpdate(RG_SCOINS);
  }
  
  if(isCmd && !info.message?.reactionMessage?.text && dattofc != SYSTEM_COIN.VerificarCampo(sender, "data")) {
  await mention(`${tempo}, usuário(a): @${sender.split('@')[0]}! Você ganhou *35 N-Coins* com a sua primeira interação do dia comigo! Você tem diversas chances de se divertir no grupo. 🤍💰`);
  SYSTEM_COIN.Adicionar_2(sender, 35, "data", dattofc);
  RG_US = RG_SCOINS[ID_G_COINS].usus.find(i => i.id === sender);
  Object.assign(RG_US.chances, {"cassino": 0, "minerar": 0});
  CoinsUpdate(RG_SCOINS);
  }
  }

  if(isGroup && fs.existsSync(`./database/grupos/games/anagrama/${from}.json`)){
    let dataA = JSON.parse(fs.readFileSync(`./database/grupos/games/anagrama/${from}.json`))
    if(budy.slice(0,4).toUpperCase() == dataA.palavraOriginal.slice(0,4).toUpperCase() && budy.toUpperCase() != dataA.palavraOriginal) return reply('Está perto...')
    if(budy.toUpperCase() == dataA.palavraOriginal) {
    await miwa.sendMessage(from, {text: `🎉 Parabéns *${pushname}*, você acertou o anagrama apresentado, como recompensa você acaba de ganhar 5 N-Coins.\nA palavra original era: *${dataA.resposta}*. Estou iniciando o próximo jogo em 5s!`}, {"mentionedJid": [sender]}, {quoted: selokawa})
    await SYSTEM_COIN.AdicionarCoins(sender, 5);
    fs.unlinkSync(`./database/grupos/games/anagrama/${from}.json`)		
    setTimeout(async() => {
    fs.writeFileSync(`./database/grupos/games/anagrama/${from}.json`, `${JSON.stringify(palavrasANA[Math.floor(Math.random() * palavrasANA.length)])}`)
    dataAB = JSON.parse(fs.readFileSync(`./database/grupos/games/anagrama/${from}.json`))
    miwa.sendMessage(from, {text: `🤍😲 Decifre a palavra embaralhada abaixo, qual será a ordem correta?\n—\n• Anagrama: *${shuffle(dataAB.palavraOriginal)}*\n• Dica: ${dataAB.dica}`}, {quoted: selokawa})
    }, 5000)
    }}
    
    if(isGroup && fs.existsSync(`./database/grupos/games/quiz-animais/${from}.json`)){
    let dQ = JSON.parse(fs.readFileSync(`./database/grupos/games/quiz-animais/${from}.json`))
    if(budy.slice(0,4).toUpperCase() == dQ.original.slice(0,4).toUpperCase() && budy.toUpperCase() != dQ.original) return reply('está perto')
    if(budy.toUpperCase() == dQ.original) { 
    await miwa.sendMessage(from,{text: `🎉 Parabéns *${pushname}*, você acertou, como recompensa você acaba de ganhar 5 N-Coins! O animal era: *${dQ.resposta}*.\n• Estou iniciando o próximo jogo em 5s!`}, {"mentionedJid": [sender]}, {quoted: selokawa}) 
    await SYSTEM_COIN.AdicionarCoins(sender, 5);
    fs.unlinkSync(`./database/grupos/games/quiz-animais/${from}.json`)		
    setTimeout(async() => {
    fs.writeFileSync(`./database/grupos/games/quiz-animais/${from}.json`, `${JSON.stringify(quizanimais[Math.floor(Math.random() * quizanimais.length)])}`)
    dataQA = JSON.parse(fs.readFileSync(`./database/grupos/games/quiz-animais/${from}.json`))
    wew = await getBuffer(dataQA.foto)
    await miwa.sendMessage(from, {image: wew, caption: `🤔 Pergunta: ${dataQA.question}`}, {quoted: selokawa})
    }, 5000)
    }
    }
    
    if(isGroup && fs.existsSync(`./database/grupos/games/quiz-futebol/${from}.json`)){
    let dQF = JSON.parse(fs.readFileSync(`./database/grupos/games/quiz-futebol/${from}.json`))
    if(budy.slice(0,4).toUpperCase() == dQF.resposta.slice(0,4).toUpperCase() && budy.toUpperCase() != dQF.resposta) return reply('está perto')
    if(budy.toUpperCase() == dQF.resposta) { 
    await miwa.sendMessage(from,{text: `🎉 Parabéns *${pushname}*, você acertou, como recompensa você acaba de ganhar 5 N-Coins! O time era: *${dQF.resposta}*.\n• Estou iniciando o próximo jogo em 5s!`}, {"mentionedJid": [sender]}, {quoted: selokawa}) 
    await SYSTEM_COIN.AdicionarCoins(sender, 5);
    fs.unlinkSync(`./database/grupos/games/quiz-futebol/${from}.json`)		
    setTimeout(async() => {
    fs.writeFileSync(`./database/grupos/games/quiz-futebol/${from}.json`, `${JSON.stringify(quizFutebol[Math.floor(Math.random() * quizFutebol.length)])}`)
    dataQF = JSON.parse(fs.readFileSync(`./database/grupos/games/quiz-futebol/${from}.json`))
    await miwa.sendMessage(from, {text: `💦⚽ 𝐐𝐔𝐈𝐙 𝐅𝐔𝐓𝐄𝐁𝐎𝐋 ⚽💦\n–\n*🗣️| Responda a pergunta mostrada abaixo:*\n• _${dataQF.pergunta}_`}, {quoted: selokawa})
    }, 5000)
    }
    }
    
    if(isGroup && fs.existsSync(`./database/grupos/games/gartic/${from}.json`)){
    let perg_gartic = JSON.parse(fs.readFileSync(`./database/grupos/games/gartic/${from}.json`))
    if(budy.slice(0,4).toUpperCase() == perg_gartic.resposta.slice(0,4).toUpperCase() && budy.toUpperCase() != perg_gartic.resposta) return reply('Está perto!')
    if(budy.toUpperCase() == perg_gartic.resposta) { 
    await miwa.sendMessage(from,{text: `*DESCOBERTO!* Parabéns ${pushname} como recompensa você acaba de ganhar 5 N-Coins. Iniciando o próximo jogo em 5 segundos.`}, {"mentionedJid": [sender]}, {quoted: selokawa}); 
    await SYSTEM_COIN.AdicionarCoins(sender, 5);
    fs.unlinkSync(`./database/grupos/games/gartic/${from}.json`);
    setTimeout(async() => {
    fs.writeFileSync(`./database/grupos/games/gartic/${from}.json`, `${JSON.stringify(garticArchives[Math.floor(Math.random() * garticArchives.length)])}`)
    let dataGartic2 = JSON.parse(fs.readFileSync(`./database/grupos/games/gartic/${from}.json`))
    garticText = `👩🏼‍🏫 - A resposta é representada por um(a): ${dataGartic2.pergunta}\n📜 - A resposta supostamente começa com a(s) letra(s): "${dataGartic2.letra_inicial}"\n🤔 - Hmmm, contém traços? ${dataGartic2.contem_traços}\n–\n❓️ - *Não sabe a resposta?* _Peça ao adm do grupo para usar o comando *${prefix}revelargartic* para revelar a resposta correta da afirmação._`
    wew = await getBuffer(`${dataGartic2.imagem}`)
    await miwa.sendMessage(from, {image: wew, caption: garticText}, {quoted: selokawa})
    }, 5000)
    }
    }
    
    if(isGroup && fs.existsSync(`./database/grupos/games/enigma/${from}.json`)){
    let enigmaData = JSON.parse(fs.readFileSync(`./database/grupos/games/enigma/${from}.json`))
    if(budy.slice(0,4).toUpperCase() == enigmaData.respostaEne.slice(0,4).toUpperCase() && budy.toUpperCase() != enigmaData.respostaEne) return reply('Está perto!')
    if(budy.toUpperCase() == enigmaData.respostaEne) { 
    miwa.sendMessage(from,{text: `*ENIGMA RESOLVIDO!* Parabéns ${pushname}, como recompensa você acaba de ganhar 5 N-Coins.Iniciando o próximo jogo em 5 segundos.`}, {"mentionedJid": [sender]}, {quoted: selokawa})
    await SYSTEM_COIN.AdicionarCoins(sender, 5);
    fs.unlinkSync(`./database/grupos/games/enigma/${from}.json`)	
    setTimeout(async() => {
    fs.writeFileSync(`./database/grupos/games/enigma/${from}.json`, `${JSON.stringify(enigmaArchive[Math.floor(Math.random() * enigmaArchive.length)])}`)
    enigmaD = JSON.parse(fs.readFileSync(`./database/grupos/games/enigma/${from}.json`))
    enigmaTezt = `📜 - Resolva o seguinte enigma abaixo:\n–\n${enigmaD.charada}\n–\n❓️ - *Não sabe a resposta?* _Peça ao adm do grupo para usar o comando *${prefix}revelarenigma* para revelar a resposta correta da enigma._`
    wew = await getBuffer(`https://telegra.ph/file/15be608763684b3e3af38.jpg`)
    await miwa.sendMessage(from, {image: wew, caption: enigmaTezt}, {quoted: selokawa})
    }, 5000)
    }
    }
    
    if(isGroup && fs.existsSync(`./database/grupos/games/wmusic/${from}.json`)){
    whatMusic = JSON.parse(fs.readFileSync(`./database/grupos/games/wmusic/${from}.json`))
    if(budy.slice(0,4).toUpperCase() == whatMusic.resposta.slice(0,4).toUpperCase() && budy.toUpperCase() != whatMusic.resposta) return reply('Tá perto hein! Tente novamente...')
    if(budy.toUpperCase() == whatMusic.resposta) { 
    miwa.sendMessage(from,{text: `• Resposta Correta: *${whatMusic.resposta}*\nParabéns ${pushname}, como recompensa você acaba de ganhar 5 N-Coins. Iniciando o próximo jogo em 5 segundos!`}, {"mentionedJid": [sender]}, {quoted: selokawa}); fs.unlinkSync(`./database/grupos/games/wmusic/${from}.json`);
    setTimeout(async() => {
    fs.writeFileSync(`./database/grupos/games/wmusic/${from}.json`, `${JSON.stringify(whatMusicAr[Math.floor(Math.random() * whatMusicAr.length)])}`)
    wmusic = JSON.parse(fs.readFileSync(`./database/grupos/games/wmusic/${from}.json`))
    textM = `🎶🎧 𝐖𝐇𝐀𝐓 𝐌𝐔𝐒𝐈𝐂? 😱💡\n–\n${wmusic.trechoMusic}\n–\n🤔😱 Qual música pertence o trecho apresentado acima?\n• ${II}Dica:${II} ${wmusic.dica}`
    await miwa.sendMessage(from, {text: textM}, {quoted: selokawa})
    }, 5000)
    }
    }
    
if(isX9VisuUnica) {
if(info.message?.viewOnceMessageV2 || type == "viewOnceMessage") {
if(JSON.stringify(info).includes("videoMessage")) {
var px = info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage
px.viewOnce = false
px.video = {url: px.url}
px.caption += "\n\nRevelando o vídeo na visualização única enviada.."
miwa.sendMessage(from,px)
} else {
var px = info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage
px.viewOnce = false
px.image = {url: px.url}
px.caption += "\n\nRevelando a imagem na visualização única enviada..."
miwa.sendMessage(from,px)
}}}

if (isx9 && type === "pinInChatMessage") {
duration = info.message?.messageContextInfo?.messageAddOnDurationInSecs;
fixedTime = (duration) => (duration === 0) ? "0" : (duration >= 30 * 24 * 60 * 60) ? "30d" : (duration >= 7 * 24 * 60 * 60) ? "7d" : (duration >= 24 * 60 * 60) ? "24h" : duration;
action = fixedTime(duration) === "0" ? 'desfixar uma mensagem' : `fixar uma mensagem por *${fixedTime(duration)}*`;
await miwa.sendMessage(from, {text: `O admin *@${sender.split("@")[0]}* acabou de ${action}.`, mentions: [sender]})
}

if(isCmd && isBanned) return reply(mess.bannedUser())

const totalhit = JSON.parse(fs.readFileSync('./database/data/totalcmd.json'))
const CmdUsedBOT = () => {
totalhit[0].totalcmd += 1
fs.writeFileSync('./database/data/totalcmd.json', JSON.stringify(totalhit))
}
if (isCmd) CmdUsedBOT()

const reqcmd = JSON.parse(fs.readFileSync('./database/data/totalcmd.json'))

if (isGroup && isCmd && !isGroupAdmins && !SoDono && !isVip && dataGp[0]?.Limitar_CMD) {
var TEMPO_A = Math.floor(Date.now() / 1000) 
var ID_G = Limit_CMD.findIndex(i => i.idgp === from)
var ID_U = Limit_CMD[ID_G]?.ids.findIndex(i => i.id === sender)
if(!JSON.stringify(Limit_CMD).includes(from) || ID_G < 0 && ID_U < 0) {
Limit_CMD.push({idgp: from, ids: [{id: sender, tempo: TEMPO_A}]})
fs.writeFileSync("./database/func/limitarcmd.json", JSON.stringify(Limit_CMD, null, 2));
} else if(ID_G >= 0 && ID_U < 0) {
Limit_CMD[ID_G].ids.push({id: sender, tempo: TEMPO_A})
fs.writeFileSync("./database/func/limitarcmd.json", JSON.stringify(Limit_CMD, null, 2));
}

if(ID_G >= 0 && ID_U >= 0) {
var TEMPO_D = Limit_CMD[ID_G].ids[ID_U].tempo;
var TEMPO_M = TEMPO_A - TEMPO_D
var TEMPO_D2 = parseInt(dataGp[0]?.Limit_tempo) || 60
if(TEMPO_M < TEMPO_D2) {
return reply(nescessario.TEMPO_DE_CMD.replaceAll("#tempocmd#", TimeCount(TEMPO_M)).replaceAll("#tempo#", TEMPO_D2))
} else {
Limit_CMD[ID_G].ids[ID_U].tempo = TEMPO_A
fs.writeFileSync("./database/func/limitarcmd.json", JSON.stringify(Limit_CMD, null, 2));
}
}
}

miwa.sendImageAsSticker = async (jid, path, options = {}) => {
    let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
    let buffer
        if (options && (options.packname || options.author)) {
         buffer = await writeExifImg(buff, options)
            } else {
         buffer = await imageToWebp(buff)
        }
    await miwa.sendMessage(jid, { sticker: { url: buffer }, ...options})
    return buffer
}

//funções namoro  casamento
aniversarioDeNamoroOuCasamento(miwa); 

miwa.sendInteractiveTXT = async(idChat, mainText = '', footerText = '', quotedMessage = {}, buttonsParams = {}) => {
    try {
        await miwa.relayMessage(idChat, {interactiveMessage: {body: {text: mainText}, footer: {text: footerText}, contextInfo: quotedMessage, nativeFlowMessage: buttonsParams}}, {});
    } catch(errorMessage) {
        await reply(String(errorMessage));
    }
}

miwa.sendIMG = async(imageDir, ChatID, TextM = '',contextMessageInfo = {}) => {
    try {
      
        await miwa.sendMessage(ChatID, {image:  fs.readFileSync(imageDir), caption: TextM, contextInfo: contextMessageInfo}, {quoted: selokawa})
        
     } catch(errorMessage) {
         return reply(String(errorMessage));
    }
 }

let isCodeKey = Array('aluguel', 'alugueis', 'alugar', 'alugarbot', 'loja', 'dono').some(i => i === command)

if(isGroup && isModoAluguel && isCmd && !SoDono && !isCodeKey) {
if(!JSON.stringify(grupos).includes("MIWA V9")) {
grupos.push({id: "MIWA V9", gps: []})
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))}
if(!JSON.stringify(grupos).includes(from)) {
grupos.push({id: from, limite: 5, validado: false})
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
}
AB = grupos.map(i => i.id).indexOf(from)
if(grupos[AB].validado == false) {
if(grupos[AB].limite <= 1) {
grupos.splice(AB, 1)
fs.writeFileSync("./database/grupos/grupos.json", JSON.stringify(grupos, null, 2))
reply(`⏰️🤍 *O tempo de espera acabou!* Visto que o(s) senhor(es) não desejam comprar uma chave, estou saindo do grupo...`)
await sleep(3000)
return await miwa.groupLeave(from)
} else {
grupos[AB].limite -= 1
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
return await mention(`💦🗣️ Não encontrei o grupo em meus registros! Por favor, caso esteja alugado ou deseja adquirir uma chave de ativação, entre em contato com o meu dono: *@${nmrdn.split('@')[0]}*`)
}}}

if(chaves.length > 0) {caixa = []
for(k of chaves) {
if(budy2.toUpperCase() === k.key) {
caixa.push(k.key)
}
}
if(VerificarJSON(chaves, caixa[0])) {
AD = chaves.map(i => i.key).indexOf(caixa[0])
timeday = chaves[AD].dias
pessoa = chaves[AD].cliente
infinity = chaves[AD].dias > 0 ? false : true
if(!VerificarJSON(grupos, "MIWA V9")) {
grupos.push({id: "MIWA V9", gps: []})
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
}
if(!VerificarJSON(grupos, from)) {
grupos.push({id: from, limite: 5, validado: true})
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
} else {
GP = grupos.map(i => i.id).indexOf(from)
grupos[GP].validado = true
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
}
if(infinity == false) {
if(chaves[AD].tipo == 1 && isGroup) {
if(!VerificarJSON(aluguel, from)) {
aluguel.push({id: from, nome: groupName, tempo: timeday, totalRent: timeday, cliente: pessoa, save: Number(moment.tz('America/Sao_Paulo').format('DD')), cortesia: false})
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2))
chaves.splice(AD, 1)
fs.writeFileSync("./database/grupos/aluguel/chaves.json", JSON.stringify(chaves, null, 2))
reply(`🤍🛒 O grupo foi registrado com sucesso ao aluguel! *Qualquer dúvida entre em contato com meu dono.*`)
await sleep(2000)
await miwa.sendMessage(nmrdn, {text: `⚠️🛒 Código de aluguel foi validado no grupo com sucesso! Registrado no nome de *@${pessoa.split('@')[0]}*\n• Grupo registrado: *${groupName}*`, mentions: [pessoa]})
} else {
AB = aluguel.map(i => i.id).indexOf(from)
aluguel[AB].cortesia = false
aluguel[AB].nome = groupName
aluguel[AB].totalRent = aluguel[AB].tempo + timeday
aluguel[AB].tempo += timeday
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2))
chaves.splice(AD, 1)
fs.writeFileSync("./database/grupos/aluguel/chaves.json", JSON.stringify(chaves, null, 2))
reply(`+${timeday} dia${Number(timeday) > 1 ? 's' : ''} adicionado${Number(timeday) > 1 ? 's' : ''} para o grupo em meu banco de dados.`)
await sleep(2000)
await miwa.sendMessage(nmrdn, {text: `⚠️🛒 Código de aluguel foi validado no grupo com sucesso! Registrado no nome de *@${pessoa.split('@')[0]}*\n• Grupo registrado: *${groupName}*`, mentions: [pessoa]})
}
}
        
if(chaves[AD].tipo == 2 && isGroup) {
CD = grupos.map(i => i.id).indexOf("MIWA V9")
if(!VerificarJSON(grupos[CD].gps, from)) {
if(!VerificarJSON(aluguel, from)) {
grupos[CD].gps.push({id: from})
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
aluguel.push({id: from, nome: groupName, tempo: 24, totalRent: 24, cliente: sender, save: Number(moment.tz('America/Sao_Paulo').format('mm')), cortesia: true})
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2))
reply(`✅️🤍 Código Card Cortesia validado com sucesso! 24h liberadas neste grupo contando a partir de agora.`)
await sleep(2000)              
await miwa.sendMessage(nmrdn, {text: `⚠️🤍️ Código *Card Cortesia* foi validado no grupo, registrado no nome de *@${pessoa.split('@')[0]}*.\n• Grupo registrado: *${groupName}*`, mentions: [pessoa]})
} else reply("[!] Este grupo já está registrado em meu banco de dados.")
} else reply("[!] Já foi validado neste mês uma cortesia neste grupo.")
}
} else {
if(chaves[AD].tipo == 1 && isGroup) {
chaves.splice(AD, 1)
fs.writeFileSync("./database/grupos/aluguel/chaves.json", JSON.stringify(chaves, null, 2))
reply(`[!] O grupo foi salvo no meu banco de dados com sucesso!`)
}}}}


const PlayPath = './src/play-dados.json';


async function salvarLink(link, NomeMusica, LinkImage, numero) {
    let dados = [];
    try {
        const conteudo = await fs.readFile(PlayPath, 'utf-8');
        dados = JSON.parse(conteudo);
    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error('Erro ao ler o arquivo:', error);
            throw error;
        }
    }
    const indice = dados.findIndex(item => item.numero === numero);

    if (indice !== -1) {
        dados[indice].link = link;
        dados[indice].NomeMusica = NomeMusica;
        dados[indice].LinkImage = LinkImage;
        console.log('Link e Nome da Música atualizados para o usuário:', numero);
    } else {
        dados.push({ link, NomeMusica, LinkImage, numero });
        console.log('Link, Nome da Música e número salvos com sucesso!');
    }
    await fs.writeFile(PlayPath, JSON.stringify(dados, null, 2));
}

async function resgatarLinks() {
    if (fs.existsSync(PlayPath)) {
        const conteudo = fs.readFileSync(PlayPath, 'utf-8');
        const dados = JSON.parse(conteudo);
        return dados;
    } else {
        console.log('Nenhum dado encontrado.');
        return [];
    }
}
async function buscarLink(numero) {
    try {
        const conteudo = await fs.readFile(PlayPath, 'utf-8');
        const dados = JSON.parse(conteudo);
        const usuario = dados.find(item => item.numero === numero);

        if (usuario) {
            return usuario;
        } else {
            console.log('Usuário não encontrado.');
            return null;
        }
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log('Arquivo não encontrado.');
        } else {
            console.error('Erro ao ler o arquivo:', error);
        }
        return null;
    }
}

async function bufferImg(imageUrl) {
const fileName = 'imagem.jpg';
const headers = {
'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/85.0.4183.121 Safari/537.36',
};
axios.get(imageUrl, { responseType: 'arraybuffer', headers }).then(async(response) => {
fs.writeFileSync(fileName, response.data);
miwa.sendMessage(from, {image: {url: fileName}}, {quoted: info});
}).catch((err) => {
return reply("Erro!!");
});
}

function uploadX(midia) {
return new Promise(async (resolve, reject) => {
try {
const { fromBuffer } = require("file-type");
const { ext } = await fromBuffer(midia);
const form = new FormData();
form.append("file", midia, "tmp." + ext);
fetch(`https://api.bronxyshost.com.br/api-bronxys/link_imagem?apikey=${API_KEY_BRONXYS}`, {
method: "POST",
body: form
}).then((response) => response.json())
.then((data) => {
resolve(data.link);
}).catch((error) => reject(error));
} catch (error) {
console.log(error);
reject(error);
}
});
} 


let modoComandosAtivo = true
modoComandosAtivo = !modoComandosAtivo
let statusGlobal = modoComandosAtivo ? "✅ Modo de comandos ATIVADO!" : "❌ Modo de comandos DESATIVADO!"

const kawakifdskk = Object.keys(info.message)[0] == "stickerMessage" ? info.message.stickerMessage.fileSha256.toString('base64') : ""

// INICIO DAS CASES / COMANDOS COM PREFIXO --- DEIXE ACIMA DO >SWITCH(COMMAND) {< E NÃO APAGUE O MESMO \\

switch(kawakifdskk){
case '123,209,117,192,48,235,154,28,182,77,28,146,236,114,211,234,141,105,175,153,54,143,56,242,248,101,217,63,254,108,9,202':
  let menc_os32 = info.mentionedJid?.[0] || info.message?.stickerMessage?.contextInfo?.participant || null;
  if (!isGroupAdmins) return reply(mess.onlyAdmins());
  if (!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
  if (!menc_os32) return reply("*🌟 ᴍᴇɴᴄɪᴏɴᴇ ᴀ ᴍᴇɴsᴀɢᴇᴍ*");
  if (!JSON.stringify(groupMembers).includes(menc_os32)) return reply("*ᴇsᴛᴇ ᴜsᴜᴀʀɪᴏ sᴀɪᴜ ᴅᴏ ɢʀᴜᴘᴏ ᴏᴜ ғᴏɪ ʀᴇᴍᴏᴠɪᴅᴏ 🤷‍♂️*");
  await miwa.sendMessage(from, { text: `*@${menc_os32.split("@")[0]} ғᴏɪ ᴘʀᴏᴍᴏᴠɪᴅᴏ ᴀᴏ ᴄᴀʀɢᴏ ᴅᴇ ᴀᴅᴍ ᴄᴏᴍ sᴜᴄᴇssᴏ 🙇‍♂️*`, mentions: [menc_os32] });
  await reagir(from, "🙇‍♂️");
  await miwa.groupParticipantsUpdate(from, [menc_os32], "promote");
  break;

case '208,40,44,31,97,153,239,189,94,24,107,234,173,156,107,60,55,47,155,7,178,192,244,97,59,139,2,6,122,87,90,126':
  let menc_os222 = info.mentionedJid?.[0] || info.message?.stickerMessage?.contextInfo?.participant || null;
  if (!isGroupAdmins) return reply(mess.onlyAdmins());
  if (!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
  if (!menc_os222) return reply("*🌟 ᴍᴇɴᴄɪᴏɴᴇ ᴀ ᴍᴇɴsᴀɢᴇᴍ*");
  if (!JSON.stringify(groupMembers).includes(menc_os222)) return reply("*ᴇsᴛᴇ ᴜsᴜᴀʀɪᴏ sᴀɪᴜ ᴅᴏ ɢʀᴜᴘᴏ ᴏᴜ ғᴏɪ ʀᴇᴍᴏᴠɪᴅᴏ 🤷‍♂️*");
  await miwa.sendMessage(from, { text: `*@${menc_os222.split("@")[0]} ғᴏɪ ʀᴇʙᴀɪxᴀᴅᴏ ᴘᴀʀᴀ ᴍᴇᴍʙʀᴏ ᴄᴏᴍᴜᴍ ᴄᴏᴍ sᴜᴄᴇssᴏ 🙇‍♂️*`, mentions: [menc_os222] });
  await reagir(from, "🙇‍♂️");
  await miwa.groupParticipantsUpdate(from, [menc_os222], "demote");
  break;

case '77,145,119,80,1,60,46,76,228,173,186,3,132,183,118,141,152,120,204,233,164,235,7,194,63,214,109,91,239,159,139,33':
  if (!isGroup) return reply(mess.onlyGroup());
  if (!isGroupAdmins) return reply(mess.onlyAdmins());
  if (!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
  if (groupMetadata.announce === false) return reply(`*ᴏ ɢʀᴜᴘᴏ ᴊᴀ sᴇ ᴇɴᴄᴏɴᴛʀᴀ ᴀʙᴇʀᴛᴏ sᴇɴʜᴏʀ(ᴀ) 💁‍♂️*`);
  await reagir(from, "🔓");
  await reply(`*ɢʀᴜᴘᴏ ᴀʙᴇʀᴛᴏ ᴄᴏᴍ sᴜᴄᴇssᴏ sᴇɴʜᴏʀ(ᴀ) 🙇‍♂️*`);
  await miwa.groupSettingUpdate(from, 'not_announcement');
  break;

case '82,191,125,90,187,10,142,236,62,234,241,92,179,220,104,80,199,65,252,226,109,186,54,248,100,172,190,207,214,186,145,9':
  if (!isGroup) return reply(mess.onlyGroup());
  if (!isGroupAdmins) return reply(mess.onlyAdmins());
  if (!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
  if (groupMetadata.announce === true) return reply(`*ᴏ ɢʀᴜᴘᴏ ᴊᴀ sᴇ ᴇɴᴄᴏɴᴛʀᴀ ғᴇᴄʜᴀᴅᴏ sᴇɴʜᴏʀ(ᴀ) 💁‍♂️*`);
  await reagir(from, "🔒");
  await reply(`*ɢʀᴜᴘᴏ ғᴇᴄʜᴀᴅᴏ ᴄᴏᴍ sᴜᴄᴇssᴏ sᴇɴʜᴏʀ(ᴀ) 🙇‍♂️*`);
  await miwa.groupSettingUpdate(from, 'announcement');
  break;

case '105,37,230,86,177,215,63,153,154,56,132,142,227,50,4,82,229,94,126,218,37,226,177,184,138,134,142,193,87,26,41,154':
  let menc_os22 = info.mentionedJid?.[0] || info.message?.stickerMessage?.contextInfo?.participant || null;
  if (!isGroupAdmins && !SoDono) return reply(mess.onlyAdmins());
  if (!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
  try {
    if (!menc_os22) return reply("*🌟 ᴍᴇɴᴄɪᴏɴᴇ ᴀ ᴍᴇɴsᴀɢᴇᴍ*");
    if (!JSON.stringify(groupMembers).includes(menc_os22)) return reply("*ᴇsᴛᴇ ᴜsᴜᴀʀɪᴏ sᴀɪᴜ ᴅᴏ ɢʀᴜᴘᴏ ᴏᴜ ғᴏɪ ʀᴇᴍᴏᴠɪᴅᴏ 🤷‍♂️*");
    if (botNumber.includes(menc_os22)) return reply('*ɴᴀᴏ ᴘᴏssᴏ ʀᴇᴍᴏᴠᴇʀ ᴇᴜ ᴍᴇsᴍᴏ ɴᴇ, ᴍᴀs ᴇsᴛᴏᴜ ᴍᴜɪᴛᴏ ᴛʀɪsᴛᴇ ᴄᴏᴍ ᴇssᴀ sᴜᴀ ᴅᴇᴄɪsᴀᴏ 🙁*');
    if (JSON.stringify(numerodono).includes(menc_os22)) return reply('*ɴᴀᴏ ᴘᴏssᴏ ʀᴇᴍᴏᴠᴇʀ ᴍᴇᴜ ᴅᴏɴᴏ ɴᴇ ғɪʟʜᴀ ᴅᴀ ᴍᴀᴇ 🤦‍♂️*');
    await reagir(from, "✅");
    await miwa.sendMessage(from, { text: `*ᴄᴇʀᴛᴏ ᴀᴄᴀʙᴇɪ ᴅᴇ ʀᴇᴍᴏᴠᴇʀ ᴏ(ᴀ) @${menc_os22.split("@")[0]} ᴘᴏʀ ᴍᴏᴛɪᴠᴏs ᴊᴜsᴛᴏs 🙇‍♂️*`, mentions: [menc_os22] });
    await miwa.groupParticipantsUpdate(from, [menc_os22], "remove");
  } catch (error) {
    reply(mess.error());
  }
  break;
  
  }

switch(command) {

case 'menu':
  if (isButtons) {
    await miwa.sendMessage(from, { react: { text: '🩵', key: info.key } });
    await miwa.sendMessage(from, {
      image: { url: ftlogo.ftmenu },
      caption: `⟅✨ 𝐁𝐄𝐌-𝑽𝑰𝑵𝑫𝐎 (𝐀) , ${pushname}! 🌸✨⟆
┏╾ׁ═✿࡙╾ᷓ═╼֡͜❀⃘໋֢֓🩵⃘໋ᩚ᳕֢֓❀֡͜╾═╼࡙ᷓ✿࡙═╼┓
┃࣪ ╭┈ׅ᳝┉۪࣮᪲۟۫─ׅ͚᷂࠭━⵿໋݊┅᮫ׅ᳝۫🩵࣭࣪࣪┅⵿᳝۟━໋ׅ࣪࣪─໋͚ׅ۪֘┉᳝᪲┈᩿࣪╮
┃࣪ ┃֪࣪ׄ🩵 ్మాై𝚄𝚂𝙴𝚁: ${pushname}
┃࣪ ┃֪࣪ׄ❄️ ్మాై𝙽𝙾𝙼𝙴: ${NomeDoBot}
┃࣪ ┃֪࣪ׄ🤴 ్మాై𝙳𝙾𝙽𝙾: ${ownerName} 
┃࣪ ┃֪࣪ׄ🦠 ్మాై𝙿𝚁𝙴𝙵𝙸𝚇𝙾: [ ${prefix} ]
┃࣪ ┃֪࣪ׄ🤖 ్మాై𝚅𝙴𝚁𝚂𝙰̃𝙾: ${versão}
┃࣪ ┃֪࣪ׄ📱 ్మాై𝙳𝙰𝚃𝙰: ${date}
┃࣪ ┃֪࣪ׄ⏰ ్మాై𝙷𝙾𝚁𝙰: ${hora}
┃࣪ ┃֪࣪ׄ💎 ్మాై𝚅𝙸𝙿?: ${isChpremium}
┃࣪ ╰┈ׅׅ┉۪࣮᪲۟۫─ׅ͚᷂࠭━⵿໋݊┅᮫ׅ᳝۫۟🩵࣭࣪࣪┅⵿᳝۟━໋ׅ࣪࣪─໋͚ׅ۪֘┉᳝᪲┈᩿࣪╯
┗╾ׁ═✿࡙╾ᷓ═╼֡͜❀⃘໋֢֓🩵⃘໋ᩚ᳕֢֓❀֡͜╾═╼࡙ᷓ✿࡙═╼┛`,
      footer: '> © 𝚂𝙾𝙵𝚃𝚆𝙰𝚁𝙴 𝚇 ',
      contextInfo: {
        participant: null,
        mentionedJid: null,
      },
      buttons: [
        {
          buttonId: `${prefix}criador`,
          buttonText: { displayText: '💦 𝙲𝚁𝙸𝙰𝙳𝙾𝚁 💦' },
          type: 2, // URL button
          url: 'https://whatsapp.com/channel/0029Va6riekH5JLwLUFI7P2B',
        },
        {
          buttonId: 'action',
          buttonText: { displayText: '❄ 𝙻𝙸𝚂𝚃 𝙼𝙴𝙽𝚄 ❄' },
          type: 4, // Native flow button
          nativeFlowInfo: {
            name: 'single_select',
            paramsJson: JSON.stringify({
              title: '🌊 𝙻𝙸𝚂𝚃𝙰 𝙼𝙴𝙽𝚄 🌊',
              sections: [
                {
                  title: '𝙼𝙴𝚄 𝙲𝚁𝙸𝙰𝙳𝙾𝚁',
                  highlight_label: '𝚂𝙾𝙽𝙾',
                  rows: [{ title: '｟ ⚜️ 𝙼𝙴𝚄 𝙲𝚁𝙸𝙰𝙳𝙾𝚁 ⚜️ 〙', description: '𝚌𝚘𝚗𝚝𝚊𝚝𝚘 𝚍𝚘 𝙲𝚛𝚒𝚊𝚍𝚘𝚛 𝚍𝚘 𝚋𝚘𝚝', id: `${prefix}criador` }],
                },
                {
                  title: '𝙼𝙴𝚄 𝙳𝙾𝙽𝙾',
                  highlight_label: '𝙿𝚁𝙴𝙶𝚄𝙸𝙲̧𝙰',
                  rows: [{ title: '｟ 🔆 𝙼𝙴𝚄 𝙳𝙾𝙽𝙾 🔆 ｠', description: '𝚌𝚘𝚗𝚝𝚊𝚝𝚘 𝚍𝚘 𝚍𝚘𝚗𝚘 𝚋𝚘𝚝', id: `${prefix}dono` }],
                },
                {
                  title: '𝙼𝙴𝙽𝚄𝚂 𝙳𝙰 𝙼𝙸𝚆𝙰 𝙱𝙾𝚃',
                  highlight_label: '𝙾𝙵𝙵',
                  rows: [
                    { title: '｟ ❄ 𝙼𝙴𝙽𝚄 𝙱𝙰𝚂𝙸𝙲𝙾 ❄ ｠', description: '𝚖𝚎𝚗𝚞 𝚙𝚛𝚒𝚗𝚌𝚒𝚙𝚊𝚕', id: `${prefix}menub` },
                    { title: '｟ 💧 𝙼𝙴𝙽𝚄 𝙿𝚁𝙸𝙽𝙲𝙸𝙿𝙰𝙻💧 ｠', description: '𝚖𝚎𝚗𝚞 𝚙𝚛𝚒𝚗𝚌𝚒𝚙𝚊𝚕', id: `${prefix}menup` },
                    { title: '｟ 🔱 𝙼𝙴𝙽𝚄 𝙰𝙳𝙼 🔱 ｠', description: '𝚖𝚎𝚗𝚞 𝚙𝚊𝚛𝚊 𝚊𝚍𝚖𝚜', id: `${prefix}MenuAdm` },
                    { title: '｟ 👑 𝙼𝙴𝙽𝚄 𝙳𝙾𝙽𝙾 👑 ｠', description: '𝚖𝚎𝚗𝚞 𝚍𝚘𝚗𝚘', id: `${prefix}menudono` },
                    { title: '｟ 💎 𝙼𝙴𝙽𝚄 𝚅𝙸𝙿 💎 ｠', description: '𝚊𝚙𝚎𝚗𝚊𝚜 𝚞𝚜𝚞𝚊́𝚛𝚒𝚘𝚜 𝚟𝚒𝚙', id: `${prefix}menupremium` },
                    { title: '｟ 🎮 𝙼𝙴𝙽𝚄 𝙱𝚁𝙸𝙽𝙲𝙰𝙳𝙴𝙸𝚁𝙰𝚂 🎮 ｠', description: '𝚖𝚎𝚗𝚞 𝚙𝚊𝚛𝚊 𝚋𝚛𝚒𝚗𝚌𝚊𝚍𝚎𝚒𝚛𝚊𝚜', id: `${prefix}Brincadeira` },
                    { title: '｟ 🌌 𝙼𝙴𝙽𝚄 𝙻𝙾𝙶𝙾 🌌 ｠', description: 'peça 𝚏𝚘𝚝𝚘𝚜 𝚊𝚚𝚞𝚒', id: `${prefix}Menulogos` },
                    { title: '｟ 🫧 𝙼𝙴𝙽𝚄 𝙰𝙻𝚃𝙴𝚁𝙰𝙳𝙾𝚁𝙴𝚂 🫧 ｠', description: '𝙼𝚄𝙳𝙴 𝚂𝙴𝚄𝚂 𝙰𝚄𝙳𝙸𝙾𝚂 𝙰𝚀𝚄𝙸', id: `${prefix}menualteradores` },
                    { title: '｟ 📸 𝙼𝙴𝙽𝚄 𝙴𝙵𝙴𝙸𝚃𝙾𝚂 📸 ｠', description: '𝚖𝚞𝚍𝚎 𝚜𝚞𝚊𝚜 𝚏𝚘𝚝𝚘𝚜 𝚊𝚚𝚞𝚒', id: `${prefix}menuefeitos` },
                    { title: '｟  𝙼𝙴𝙽𝚄 𝚂𝙴𝙼 𝙿𝚁𝙴𝙵𝙸𝚇𝙾  ｠', description: '𝚌𝚘𝚖𝚊𝚗𝚍𝚘𝚜 𝚜𝚎𝚖 𝚙𝚛𝚎𝚏𝚒𝚡𝚘', id: `${prefix}semprefixo` },
                    { title: '｟ 🔞 𝙼𝙴𝙽𝚄 +𝟷𝟾 🔞 ｠', description: '𝚌𝚘𝚖𝚊𝚗𝚍𝚘𝚜 + 𝟷𝟾 𝚛𝚎𝚊𝚒𝚜', id: `${prefix}menu18` }, 
                    { title: '｟ 🔞 𝙼𝙴𝙽𝚄 𝙷𝙴𝙽𝚃𝙰𝙸 🔞 ｠', description: '𝚌𝚘𝚖𝚊𝚗𝚍𝚘𝚜 +𝟷𝟾 𝚊𝚗𝚒𝚖𝚎', id: `${prefix}hentai` },
                  ],
                },
                {
                  title: 'ℹ️ 𝙸𝚗𝚏𝚘𝚛𝚖𝚊𝚝𝚒𝚟𝚘𝚜',
                  highlight_label: '𝙳𝙾𝚁𝙼𝙸𝚁',
                  rows: [{ title: '｟ ⚡ 𝙿𝙸𝙽𝙶 ⚡ ｠', description: '𝚅𝙴𝙻𝙾𝙲𝙸𝙳𝙰𝙳𝙴 𝙳𝙰 𝙱𝙾𝚃', id: `${prefix}ping` },
                    { title: '｟ 👻 𝙿𝙴𝚁𝙵𝙸𝙻 👻 ｠', description: '𝚂𝙴𝚄 𝙿𝙴𝚁𝙵𝙸𝙻 𝙰𝚀𝚄𝙸', id: `${prefix}perfil` },
                    { title: '｟ 🤑 𝙲𝙾𝙽𝚃𝙰 🤑 ｠', description: '𝚂𝚄𝙰𝚂 𝙸𝙽𝙵𝙾𝚁𝙼𝙰𝙲̧𝙾̃𝙴𝚂 𝙰𝚀𝚄𝙸', id: `${prefix}me` },
                    { title: '｟ 💸 𝙻𝙾𝙹𝙸𝙽𝙷𝙰 💸 ｠', description: '𝚊 𝚕𝚘𝚓𝚒𝚗𝚑𝚊 𝚍𝚊 𝚋𝚘𝚝', id: `${prefix}lojinha` },     
                  ],
                },
              ],
            }),
          },
        },
      ],
      headerType: 4,
      viewOnce: true,
    }, { quoted: info });
  } else {
    await miwa.sendMessage(from, {
      image: { url: ftlogo.ftmenu },
      caption: linguagem.menuPrincipal(prefix),
      mentions: [sender],
      viewOnce: true, // Added for consistency
    }, { quoted: selokawa });
  }
  break;

case 'menub':
    await reagir(from, "🩵");
    await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.menu(prefix, NomeDoBot, pushname, isCargo, isChpremium),
        mentions: [sender]
    }, { quoted: selokawa });
await miwa.sendMessage(from, {
    audio: fs.readFileSync("./database/audio/menuprincipal.mp3"),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'menup':
    await reagir(from, "🩵");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.menuPrincipal(prefix),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync("./database/audio/menuprincipal.mp3"),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'menulogos':
    await reagir(from, "🪷");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.menulogos(prefix),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync('./database/audio/menulogos.mp3' ),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'menu18':
    await reagir(from, "🔞");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.menu18(prefix),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync("./database/audio/menu+18.mp3"),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'menuadm':
case 'menuadms':
case 'adm':
    await reagir(from, "👑");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.adms(prefix),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync("./database/audio/menuadm.mp3"),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'menudono':
case 'donomenu':
    await reagir(from, "🥷");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.menudono(prefix),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync("./database/audio/menudono.mp3"),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'efeitosimg':
case 'menuefeitos':
case 'efeitoimg':
case 'efeitosmarcar':
    await reagir(from, "💫");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.efeitos(prefix),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync('./database/audio/menuefeitos.mp3'),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'menualteradores':
    await reagir(from, "🪄");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.alteradores(prefix),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync('./database/audio/menualteradores.mp3'),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'menubrincadeiras':
case 'brincadeira':
    if (!isModobn) return reply(mess.onlyGroupFun(prefix));
    await reagir(from, "😺");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.brincadeiras(prefix),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync('./database/audio/menubrincadeiras.mp3',),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'menupremium':
    if (isCmdpremium.length == 0) return reply(`Atualmente meu/minha dono(a), não adicionou nenhum comando à este menu.\n- Caso você seja o(a) dono(a), visualize o comando: ${prefix}infocmdpremium, para entender como funciona esta nova funcionalidade do bot.`);
    await reagir(from, "🤑");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.menupremium(isCmdpremium, prefix, capitalizeFirstLetter),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync('./database/audio/menuvip.mp3'),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'hentai':
    await reagir(from, "😈");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.menuhed(prefix),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync('./database/audio/menuhentai.mp3'),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;

case 'semprefixo':
    await reagir(from, "👾");
        await miwa.sendMessage(from, {
        video: {url: `https://miwa-storagem.shop/uploads/videos/file-1757389059046-6387497.mp4`}, gifPlayback: true,
        caption: linguagem.menupr(prefix),
        mentions: [sender]
    }, { quoted: selokawa });
    await miwa.sendMessage(from, {
    audio: fs.readFileSync('./database/audio/menuprefixo.mp3'),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
    break;
    
case 'owner':
case 'odono':
case 'dono': 
case 'infodono':
reagir(from, "👑")
const { infodono } = require("./configs/lib/infodono.js")
sendContact(from, ownerName, NomeDoBot, ownerNumber)
sendButton(from, {image: {url: ftlogo.ftmenu}, caption: infodono(tempo, tempo_emoji, sender, ownerName, nmrdn, NomeDoBot, prefix), mentions: [sender], footer: NomeDoBot}, miwa, sender, [{type: `copy_url`, text: `CLIQUE AQUI`, url: `https://wa.me/`+ownerNumber.split("@")[0]}], selokawa)
break

case "grupofc":            
  await miwa.relayMessage(from, {
    interactiveMessage: {
      header: proto.Message.InteractiveMessage.Header.create({
        ...(await prepareWAMessageMedia(
          { image: { url: `${ftlogo.ftmenu2}` },
          },
          { upload: miwa.waUploadToServer }
        )),
        hasMediaAttachment: false,
        title: `💧 MIWA BETA 💧`,
      }),
      body: { 
        text: `- Bem-vindo

_*Junte-se agora ou fique na ignorância…*_  
-`
      },
      footer: { text: `${NomeDoBot} • Kawaki Vk7 .` },
      nativeFlowMessage: {
        buttons: [
          {
            "name": "cta_url",
            "buttonParamsJson": "{\"display_text\":\"𝐆𝐑𝐔𝐏𝐎 𝐌𝐈𝐖𝐀 𝐎𝐅𝐂 ⚡\",\"id\":\"k\",\"url\":\"https://chat.whatsapp.com/F1zwb49DvhDKyrKrrb1xvU\"}"
          }
        ],
        messageParamsJson: "",
      },
    },
  }, {});
break; 

case "canal":            
  await miwa.relayMessage(from, {
    interactiveMessage: {
      header: proto.Message.InteractiveMessage.Header.create({
        ...(await prepareWAMessageMedia(
          { image: { url: `${ftlogo.ftmenu2}` },
          },
          { upload: miwa.waUploadToServer }
        )),
        hasMediaAttachment: false,
        title: `💧 MIWA BETA 💧`,
      }),
      body: { 
        text: `- Bem-vindo

_*Junte-se agora ou fique na ignorância…*_  
-`
      },
      footer: { text: `${NomeDoBot} • O portal do caos.` },
      nativeFlowMessage: {
        buttons: [
          {
            "name": "cta_url",
            "buttonParamsJson": "{\"display_text\":\"𝐌𝐈𝐖𝐀 𝐂𝐇𝐀𝐍𝐍𝐄𝐋 ⚡\",\"id\":\"k\",\"url\":\"https://whatsapp.com/channel/0029Vb3JBAfBPzjfW3v2vh1E\"}"
          }
        ],
        messageParamsJson: "",
      },
    },
  }, {});
break; 

case 'alugarbot': 
case 'alugar': 
    try {
        await reagir(from, "💎");        
        const kawa = {
            male: `https://miwa-storagem.shop/uploads/images/file-1758238385819-618653475.jpg`, 
            female: `https://miwa-storagem.shop/uploads/images/file-1758238370127-224274062.jpg`, 
            thirdImage: `https://miwa-storagem.shop/uploads/images/file-1758238420508-157460518.jpg` 
        };

        const maleMedia = await prepareWAMessageMedia({ image: { url: kawa.male } }, { upload: miwa.waUploadToServer });
        const femaleMedia = await prepareWAMessageMedia({ image: { url: kawa.female } }, { upload: miwa.waUploadToServer });
        const thirdMedia = await prepareWAMessageMedia({ image: { url: kawa.thirdImage } }, { upload: miwa.waUploadToServer });

        const carouselMessage = {
            text: "kawa",
            cards: [
                {
                    header: {
                        hasMediaAttachment: true,
                        imageMessage: maleMedia.imageMessage
                    },
                    headerType: 'IMAGE',
                    body: {
                        text: `🌠 15 𝑫𝒊𝒂𝒔 -『 10.00R$ 』🌠

- Alugue por 7 dias por 6,00R$ e tenha praticidade e economia! Ideal para quem precisa de algo rápido, sem complicação, e ainda conta com proteção e segurança durante o período. ⏳`
                    },
                    footer: {
                        text: `${NomeDoBot}`
                    },
                    nativeFlowMessage: {
                        buttons: [{
                            "name": "cta_url",
                            "buttonParamsJson": `{\"display_text\":\"ꜱᴜᴩᴏʀᴛᴇ 𝙼𝚒𝚠𝚊-𝙱𝚎𝚝𝚊👾\",\"url\":\"https://Wa.me/${ownerNumber}?text=Estou%20querendo%20alugar%20por%20*15*%20dias%20✅\",\"merchant_url\":\"https://Wa.me/${ownerNumber}?text=Estou%20querendo%20alugar%20por%20*15*%20dias%20✅\"}`
                        }]
                    }
                },
                {
                    header: {
                        hasMediaAttachment: true,
                        imageMessage: femaleMedia.imageMessage
                    },
                    headerType: 'IMAGE',
                    body: {
                        text: `🌠 30 𝑫𝒊𝒂𝒔 -『 20.00R$ 』🌠

Com 30 dias por 10,00R$, você ganha mais tempo e flexibilidade, além de aproveitar melhor a utilização do que está alugando. Tudo com segurança garantida e mais otimização para o seu dia a dia. 📅`
                    },
                    footer: {
                        text: `${NomeDoBot}`
                    },
                    nativeFlowMessage: {
                        buttons: [{
                            "name": "cta_url",
                            "buttonParamsJson": `{\"display_text\":\"ꜱᴜᴩᴏʀᴛᴇ 𝙼𝚒𝚠𝚊-𝙱𝚎𝚝𝚊 👾\",\"url\":\"https://Wa.me/${ownerNumber}?text=Estou%20querendo%20alugar%20por%20*30*%20dias%20✅\",\"merchant_url\":\"https://Wa.me/${ownerNumber}?text=Estou%20querendo%20alugar%20por%20*30*%20dias%20✅\"}`
                        }]
                    }
                },
                {
                    header: {
                        hasMediaAttachment: true,
                        imageMessage: thirdMedia.imageMessage // Usando a terceira imagem
                    },
                    headerType: 'IMAGE',
                    body: {
                        text: `🌠 60 𝑫𝒊𝒂𝒔 -『 35.00R$ 』🌠

60 dias por 45,00R$ é a opção perfeita para quem precisa de longo prazo. Além de economizar mais, você tem proteção total e tranquilidade durante todo o período, com mais tempo para aproveitar o que alugou. 🛠️`
                    },
                    footer: {
                        text: `${NomeDoBot}`
                    },
                    nativeFlowMessage: {
                        buttons: [{
                            "name": "cta_url",
                            "buttonParamsJson": `{\"display_text\":\"ꜱᴜᴩᴏʀᴛᴇ 𝙼𝚒𝚠𝚊-𝙱𝚎𝚝𝚊 👾\",\"url\":\"https://Wa.me/${ownerNumber}?text=Estou%20querendo%20alugar%20por%20*60*%20dias%20✅\",\"merchant_url\":\"https://Wa.me/${ownerNumber}?text=Estou%20querendo%20alugar%20por%20*60*%20dias%20✅\"}`
                        }]
                    }
                }
            ]
        };

        await miwa.relayMessage(from, {
            interactiveMessage: {
                contextInfo: {                    
                    participant: from,
                    quotedMessage: {
                        documentMessage: {
                            contactVcard: true,
                            quoted: selokawa
                        }
                    }
                },
                body: { text: '*⏤͟͟͞͞ESTÁ QUERENDO ALUGAR? OLHE A TABELA ABAXO... 🙇‍♂️* ↴' },
                carouselMessage: carouselMessage
            }
        }, {});

    } catch (e) {
        console.log(e);
        await miwa.sendMessage(from, { text: "Ocorreu um erro, tente novamente." }, { quoted: selokawa });
    }
    break;
    
    case 'me': case 'you':
if(command == `you`) {
if(!SoDono) return reply(enviar.msg.dono)
if(!all_type_number) return reply("Marque o usuário que vc quer puxar o saldo")
usu = all_type_number
} else { usu = sender }
registrarUsuInVirtualBalance(usu)
try { ppimg = await miwa.profilePictureUrl(`${usu.split('@')[0]}@c.us`, 'image')
} catch { ppimg = semfoto }
i = getCoinsUsu(usu)
metxt = `📖 *NOME:* ${getSepCoins(usu)[0]}
💸 *SALDO:* R$ ${getSepCoins(usu)[2]}
📱 *WHATSAPP:* wa.me/${i.id.split('@')[0]}
🆔 *ID:* ${i.UID}
💳 *CORTESIAS:* ${i.cortesia} ${i.keys.length > 0 ? `

🔑 *KEYS:*
${i.keys.map(k => `• *chave:* ${isGroup ? k.key.slice(0, 10) + `#`.repeat(k.key.length - 10) : k.key}
• *tipo:* "${k.tipo == 1 ? `aluguel` : k.tipo == 2 ? `cortesia` : k.tipo == 3 ? `vip` : k.tipo == 4 ? `grupo vip` : `card xp`}"
• *tempo:* ${k.tempo <= 0 ? `∞ INFINITO` : k.tipo == 1 || k.tipo == 2 || k.tipo == 5 ? String((k.tempo - (k.tempo % 24)) / 24) + `d` + ((k.tempo % 24) > 0 ? ` e ` + String(k.tempo % 24) + `h` : ``) : String(k.tempo) + `d`}`).join(`\n\n`)}` : ``}

_Registrado em ${i.rg}_`
sendUrlText(from, metxt, NomeDoBot, ``, ppimg, `https://wa.me/`+usu.split("@")[0], selokawa)
break

case 'keys':
if(!SoDono) return reply(enviar.msg.dono)
if(allKeysRentSystem.length <= 0) return reply(`Não há keys salvas na database do bot...`)
keystxt =
`🎲 _*Total de keys:* ${allKeysRentSystem.length}_
${allKeysRentSystem.map(k => `👤 *ID:* @${k.cliente.split("@")[0]}
🔑 *CHAVE:* ${isGroup ? k.key.slice(0, 6) + `#`.repeat(k.key.length - 6) : k.key}
🧵 *TIPO:* "${k.tipo == 1 ? `aluguel` : k.tipo == 2 ? `cortesia` : k.tipo == 3 ? `vip` : k.tipo == 4 ? `grupo vip` : `card xp`}"
⏱ *TEMPO:* ${k.tempo <= 0 ? `∞ INFINITO` : k.tipo == 1 || k.tipo == 2 || k.tipo == 5 ? String((k.tempo - (k.tempo % 24)) / 24) + `d` + ((k.tempo % 24) > 0 ? ` e ` + String(k.tempo % 24) + `h` : ``) : String(k.tempo) + `d`}`).join(`\n\n`)}`
mention(keystxt)
break

case 'addsaldo':
if(!SoDono) return reply(enviar.msg.dono)
var [nmr, quant] = q.split('/')
if(!nmr || !quant) return reply(`Você vai colocar o número da pessoa e após isso uma barra ( / ). Após a barra, coloque o saldo que será adc. Ex:
${prefix+command} ${nmrdn.split('@')[0]}/30`)
if(!Number(quant)) return reply(quant+" não é número...")
usu = nmr.toLowerCase() == "me" ? sender : identArroba(nmr)
addCoinsInVirtualBalance(usu, quant)
mention(`💠 R$ ${Number(quant).toFixed(2)} adc ao saldo do usuário @${usu.split('@')[0]}`)
break

case 'rmsaldo':
if(!SoDono) return reply(enviar.msg.dono)
var [nmr, quant] = q.split('/')
if(!nmr || !quant) return reply(`Você vai colocar o número da pessoa e após isso uma barra ( / ). Após a barra, coloque o saldo que será removido. Ex:
${prefix+command} ${nmrdn.split('@')[0]}/30`)
if(!Number(quant)) return reply(quant+" não é número...")
usu = nmr.toLowerCase() == "me" ? sender : identArroba(nmr)
rmCoinsInVirtualBalance(usu, quant)
mention(`💠 R$ ${Number(quant).toFixed(2)} rmvd do saldo do usuário @${usu.split('@')[0]}`)
break

case 'transferirsaldo': case 'transferir-saldo':
var [nmr, quant] = q.split('/')
if(!nmr || !quant) return reply(`Você vai colocar o número da pessoa e após isso uma barra ( / ). Após a barra, coloque o saldo que será transferido. Ex:
${prefix+command} ${nmrdn.split('@')[0]}/30`)
if(!Number(quant)) return reply(quant+" não é número...")
if(Number(quant) < 0) return reply("O valor precisa ser maior que 0")
usu = identArroba(nmr)
if(usu.includes(sender)) return reply(`Não podes transferir para você msm né`)
if(usu.includes(botNumber)) return reply(`Não podes transferir para o bot né`)
registrarUsuInVirtualBalance(sender)
registrarUsuInVirtualBalance(usu)
if(Number(quant) > getCoinsUsu(sender).saldo) return reply("Você não possui saldo para efetuar essa transferência")
addCoinsInVirtualBalance(usu, quant)
rmCoinsInVirtualBalance(sender, quant)
mention(`💠 R$ ${Number(quant).toFixed(2)} transferido${Number(quant) === 1 ? "" : "s"} para o usuário @${usu.split('@')[0]}`)
break

case 'buygp':
if(!q) return reply('Insira um link de convite do grupo ao lado do comando.')
if(!q.includes('chat.whatsapp.com/') || q.includes('|')) return reply(`Ops, verifique o link que você inseriu...\nUse: ${prefix} link do grupo`)
registrarUsuInVirtualBalance(sender)
if(Number(getCoinsUsu(sender).saldo) < 5 && getCoinsUsu(sender).keys.length <= 0) return reply(`Seu saldo está abaixo do mínimo permitido para usar este comando... Recomendo efetuar uma recarga de moedas através do comando ${prefix}recarga`)
link = getIDbyWhatsLink(q)
try {
miwa.groupAcceptInvite(`${link}`)
await sleep(2000)
reply(`🤖 Entrando no grupo... Devo ressaltar que os comandos não funcionarão ao menos que vc compre uma chave de acesso através do comando *${prefix}buykeygp*`)
linkinfo = await miwa.groupGetInviteInfo(link)
criarJsonGP(linkinfo.id)
} catch(erro) {
if(JSON.stringify(erro).includes('resource-limit')) return reply(`O grupo já está com o número máximo de membros... Não consigo entrar 🫠`)
}
break

case 'buycort':
if(!q) return reply(`KD o link do grupo pá eu liberar a cortesia?`)
if(!q.includes('chat.whatsapp.com/') || q.includes('|')) return reply(`Ops, verifique o link que você inseriu...\nUse: ${prefix} link do grupo`)
registrarUsuInVirtualBalance(sender)
if(Number(getCoinsUsu(sender).saldo) < 5) return reply(`Seu saldo está abaixo do mínimo permitido para usar este comando... Recomendo efetuar uma recarga de moedas através do comando ${prefix}recarga`)
if(getCoinsUsu(sender).cortesia <= 0) return reply(`Você não possui mais *CARD CORTESIA* neste mês para prosseguir com este comando...`)
link = q.split('app.com/')[1]
try {
miwa.groupAcceptInvite(`${link}`)
await sleep(2000)
gerarTypeKey(sender, {type: 2, grupo: from})
if(isGroup) reply(`Irei te enviar no PV 🧵`)
await sleep(1000)
dados = getCoinsUsu(sender)
dados.cortesia -= 1
saveCoins()
chave = dados.keys[dados.keys.length - 1].key
sendButton(sender, {text: `💡 A chave "${chave}" foi gerada com sucesso... Copie e cole a mesma no seu grupo para validar a cortesia e liberar os comandos do bot 😊`, footer: chave}, miwa, [{type: `copy_text`, text: `CLIQUE AQUI`, url: chave}], selokawa)
} catch(erro) {
if(JSON.stringify(erro).includes('resource-limit')) return reply(`O grupo já está com o número máximo de membros... Não consigo entrar 🫠`)
if(JSON.stringify(erro).includes('not-authorized')) return reply(`Não foi possível entrar no grupo pq algum admin me baniu... Pfvr, peça para o meu dono me adicionar (chame ${prefix}dono)`)
reply(`Não foi possível entrar no grupo... Pfvr, chame meu dono para ele registrar os dados 🎲`)
}
break

case 'gerarkeycort': {
if(!SoDono) return reply(enviar.msg.dono)
reagir("😀")
gerarTypeKey(sender, {type: 2, grupo: from})
await sleep(500)
dados = getCoinsUsu(sender)
chave = dados.keys[dados.keys.length - 1].key
sendButton2(from, {text: `🎲 *_KEY GERADA COM SUCESSO_* 🎲
⮑ ${chave} ⮐

🎳 *_Descrição ⤵_*
〔🎯〕⥲ *Tipo:* "cortesia"
〔⏱〕⥲ *Tempo:* 24h`, footer: chave}, miwa, [{type: `copy_text`, text: `CLIQUE AQUI`, url: chave}], selokawa)
}
break


case 'storelist': case 'liststore': case 'lojalista': case 'listaloja':
storetxt =
`\t\t\t⮑ 𝙎𝙏𝙊𝙍𝙀 𝙇𝙄𝙎𝙏 ⮐
〔👤〕↝ ᴜꜱᴜᴀ́ʀɪᴏ: @${sender.split("@")[0]}
〔📆〕↝ ᴅᴀᴛᴀ: ${sendHours("dddd, LL")}
〔💰〕↝ ꜱᴀʟᴅᴏ: R$ ${getSepCoins(sender)[2]}`
listaluguel = []
for(a of valoresDeAluguel) {
  listaluguel.push({name: `ALUGUE AGORA`, title: `${permuteNumberEmoji(a.id)}⧽ ${a.tempo} dias`, body: `R$ ${Number(a.valor).toFixed(2)}`, command: prefix+`buykeygp `+a.tempo})
}
listvip = []
for(b = 0; b < 3; b++) {listvip.push({name: `VIP GLOBAL "SEM" PUXADAS`, title: `${permuteNumberEmoji(listvip.length + 1)}⧽ ${(b + 1) * 10} dias`, body: `R$ ${Number((b + 1) * (valoresVIP.vip / 3)).toFixed(2)}`, command: prefix+`buyvip `+String((b + 1) * 10)},
{name: `VIP GLOBAL "COM" PUXADAS`, title: `${permuteNumberEmoji(listvip.length + 2)}⧽ ${(b + 1) * 10} dias`, body: `R$ ${Number((b + 1) * (valoresVIP.vipcp / 3)).toFixed(2)}`, command: prefix+`buyvip `+String((b + 1) * 10)+`/puxadas`})}
for(c = 0; c < 3; c++) {listvip.push({name: `GRUPO VIP "SEM" PUXADAS`, title: `${permuteNumberEmoji(listvip.length + 1)}⧽ ${(c + 1) * 10} dias`, body: `R$ ${Number((c + 1) * (valoresVIP.vipgp / 3)).toFixed(2)}`, command: prefix+`buyvipgp `+String((c + 1) * 10)},
{name: `GRUPO VIP "COM" PUXADAS`, title: `${permuteNumberEmoji(listvip.length + 2)}⧽ ${(c + 1) * 10} dias`, body: `R$ ${Number((c + 1) * (valoresVIP.vipgpcp / 3)).toFixed(2)}`, command: prefix+`buyvipgp `+String((c + 1) * 10)+`/puxadas`})}
listcardxp = []
for(d of valoresXP) {
  for(e of d.dados) {listcardxp.push({name: d.velocidade, title: `${permuteNumberEmoji(listcardxp.length + 1)}⧽ ${sendLetterTime(e.tempo)}`, body: `R$ ${Number(e.valor).toFixed(2)}`, command: prefix+`buycard ${d.velocidade}/${sendLetterTime(e.tempo)}`})}
}
but =
[{title: `ALUGUEL DE GRUPO`, options: listaluguel},
{title: `VIP GLOBAL E GRUPO VIP`, options: listvip},
{title: `CARD MULTI XP`, options: listcardxp}]
sendButton2(from, {image: {url: `https://dl.dropboxusercontent.com/scl/fi/h2bnxzh4tekp514fvd55g/1754702321866.jpeg?rlkey=i55n1f4ldjjxzhwu9abxdis2c&dl=0`}, caption: storetxt, mentions: [sender], footer: `_Escolha na lista abaixo o que desejas comprar ⤵_`, contextInfo: {forwardingScore: 999, isForwarded: true, forwardedNewsletterMessageInfo: {newsletterJid: blackchannel, newsletterName: `亗 ʙʟᴀᴄᴋ ꜱʏꜱᴛᴇᴍ ᴏꜰᴄ 亗`}}}, miwa, [{type: `list`, title: `〘 💢 CLIQUE AQUI 💢 〙`, rowId: but}], selokawa)
break

case 'addvip':
reagir(from, "🤑")
if(!isGroup) return reply(enviar.msg.grupo)
if(!SoDono) return reply(enviar.msg.donosmt)
barra = q.replace(" /", "/").replace("/ ", "/").replace(" / ", "/")
var [nmr, tempo50, mod] = barra.split('/')
if(!nmr || !tempo50) return reply(`Coloque o número do indivíduo e uma barra logo depois (/), após isso, coloque a quantidade de dias que este será VIP...
Ex: ${prefix+command} ${nmrdn.split('@')[0]}/30`)
usu = identArroba(nmr)
if(isInfinityVip(usu)) return reply(`Não será possível adicionar dias ao VIP deste usuário, pois o mesmo possui o _"INFINITY VIP"_`)
mention(Number(tempo50) > 0 ? isOnlyVip(usu) ?
`👑 ${tempo50} dia${Number(tempo50) > 1 ? `s` : ``} fo${Number(tempo50) > 1 ? `ram` : `i`} adicionado${Number(tempo50) > 1 ? `s` : ``} ao usuário @${usu.split("@")[0]}` :
`👑 @${usu.split("@")[0]} foi adicionado à lista VIP com sucesso...` :
`👑 @${usu.split("@")[0]} foi agraciado com o benefício do VIP infinito...`)
addVip(usu, tempo50, mod && mod.toLowerCase() == `puxadas` ? true : false)
break

case 'addvip':
reagir(from, "🤑")
if(!isGroup) return reply(enviar.msg.grupo)
if(!SoDono) return reply(enviar.msg.donosmt)
barra = q.replace(" /", "/").replace("/ ", "/").replace(" / ", "/")
var [nmr, tempo50, mod] = barra.split('/')
if(!nmr || !tempo50) return reply(`Coloque o número do indivíduo e uma barra logo depois (/), após isso, coloque a quantidade de dias que este será VIP...
Ex: ${prefix+command} ${nmrdn.split('@')[0]}/30`)
usu = identArroba(nmr)
if(isInfinityVip(usu)) return reply(`Não será possível adicionar dias ao VIP deste usuário, pois o mesmo possui o _"INFINITY VIP"_`)
mention(Number(tempo50) > 0 ? isOnlyVip(usu) ?
`👑 ${tempo50} dia${Number(tempo50) > 1 ? `s` : ``} fo${Number(tempo50) > 1 ? `ram` : `i`} adicionado${Number(tempo50) > 1 ? `s` : ``} ao usuário @${usu.split("@")[0]}` :
`👑 @${usu.split("@")[0]} foi adicionado à lista VIP com sucesso...` :
`👑 @${usu.split("@")[0]} foi agraciado com o benefício do VIP infinito...`)
addVip(usu, tempo50, mod && mod.toLowerCase() == `puxadas` ? true : false)
break

case 'listavip':
reagir(from, "💎")
if(!isVip) { reply(enviar.msg.vip)
return miwa.sendMessage(from, {audio: {url:'https://g.top4top.io/m_30636qgim1.m4a'}, mimetype: 'audio/mp4', ptt:true}, {quoted: selokawa}) }
tkksoly = '『 🤑 *ALTA REALEZA* 🤑 』\n'
for (let V of vip) {
tkksoly += `⇒ @${V.id.split('@')[0]}
${V.infinito == false ? sendTimeDay(V.dias) : `∞ *INFINITY [ VIP ]*`}\n`
}
total = vip.length
if(JSON.stringify(vipgp).includes(from)) {
AB = vipgp.map(i => i.id).indexOf(from)
for(i of groupMembers) {
if(i.id != botNumber && !JSON.stringify(vip).includes(i.id)) {
tkksoly = `⇒ @${i.id.split('@')[0]}
${vipgp[AB].infinito == false ? sendTimeDay(vipgp[AB].dias) : `∞ *INFINITY [ VIP ]*`}\n`
total += 1
}
}
}
tkksoly = `ㅤ *TOTAL〘* ${total} *〙*\n\n𖡋ꦿ${tempo} ${tempo_emoji}`
mencionarIMG(tkksoly, `https://miwa-storagem.shop/uploads/images/file-1758415756040-108512977.jpg`)
break

case 'delvip':
reagir(from, "😑")
if(!SoDono) return reply(enviar.msg.donosmt)
if(!marc_tds) return reply(`Marque o usuário que deseja tirar da lista VIP 🤷🏻‍♂️`)
if(!isOnlyVip(marc_tds)) return reply("*Este número não está incluso na lista vip..*")
delVip(marc_tds)
await sleep(500)
mention(`@${marc_tds.split("@")[0]} foi retirado da lista VIP... 🥲`)
break


case 'lojinha':
case 'comprar':
case 'alugar': {
reagir(from, "🛒")
reply(`

*╭╌╌╌╌📋 ᴘ ʟ ᴀ ɴ ᴏ s 📋╌╌╌─╌╮*

*╔┈♔◦◦☙☓◦☙◦💜◦☙◦☓☙◦◦♔┈╗*
*┃╴≫*き⃟💸𝐂𝐎𝐌𝐏𝐑𝐀𝐑💸⃟ き*
*╚┈♔◦◦☙☓◦☙◦💜◦☙◦☓☙◦◦♔┈╝*

*╭─ೋღ 🌺 ღೋ──╮*
*┠💵⃟ꦿ〢* *_1 Semana - R$6,00_*
*┠💵⃟ꦿ〢* *_1 Mês - R$10,00_* 
*┠💵⃟ꦿ〢* *_1 Ano - R$20_*
*┠💵⃟ꦿ〢* *_Permanente_*
*┠💵⃟ꦿ〢* *_ᴍᴇɴᴜ ᴘʀᴇᴍɪᴜᴍ - R$35,00_*
*┠💵⃟ꦿ〢* *_ᴍɪᴡᴀ ᴅᴇsᴄʀɪᴘᴛ - R$100,00_*
*╰─ೋღ 🌺 ღೋ──╯*

*╰╌╌╌╌📋 ᴘ ʟ ᴀ ɴ ᴏ s 📋╌╌╌─╌╯*
*┏━━🔒 𝐏𝐑𝐎𝐓𝐄𝐂̧𝐎̃𝐄𝐒 🔒━━┓*
*[🔐] 𝙰𝙽𝚃𝙸-𝙻𝙸𝙽𝙺*
*[🔐] 𝙰𝙽𝚃𝙸-𝙵𝙰𝙺𝙴*
*[🔐] 𝙰𝙽𝚃𝙸-𝙲𝙾𝙽𝚃𝙰𝚃𝙾*
*[🔐] 𝙰𝙽𝚃𝙸-𝙻𝙾𝙲𝙰𝙻𝙸𝚉𝙰𝙲̧𝙰̃𝙾*
*[🔐] 𝙰𝙽𝚃𝙸-𝙳𝙾𝙲𝚄𝙼𝙴𝙽𝚃𝙾*
*[🔐] 𝙰𝙽𝚃𝙸-𝚅𝙸𝙳𝙴𝙾*
*[🔐] 𝙰𝙽𝚃𝙸-𝙸𝙼𝙰𝙶𝙴𝙼*
*[🔐] 𝙰𝙽𝚃𝙸-𝙰𝚄𝙳𝙸𝙾*
*[🔐] 𝙰𝙽𝚃𝙸-𝚅𝙸𝙴𝚆𝙾𝙽𝙲𝙴*
*┗━━🔒 𝐏𝐑𝐎𝐓𝐄𝐂̧𝐎̃𝐄𝐒 🔒━━┛*

*┏━━🔧 𝐑𝐄𝐂𝐔𝐑𝐒𝐎𝐒 🔧━━┓*
*[🛠️] 𝙲𝚁𝙸𝙰𝚁 𝙵𝙸𝙶𝚄𝚁𝙸𝙽𝙷𝙰𝚂*
*[🛠️] 𝙱𝙰𝙸𝚇𝙰𝚁 𝙼𝚄́𝚂𝙸𝙲𝙰𝚂*
*[🛠️] 𝙱𝙰𝙸𝚇𝙰𝚁 𝚅𝙸𝙳𝙴𝙾𝚂*
*[🛠️] 𝙱𝙰𝙽 & 𝙺𝙸𝙲𝙺*
*[🛠️] 𝙱𝚁𝙸𝙽𝙲𝙰𝙳𝙴𝙸𝚁𝙰𝚂*
*[🛠️] 𝙲𝙾𝙼𝙰𝙽𝙳𝙾𝚂 +🔞*
*[🛠️] 𝙵𝙸𝙶𝚄𝚁𝙸𝙽𝙷𝙰𝚂 𝙸𝙽𝚃𝙴𝚁𝙰𝚃𝙸𝚅𝙰𝚂*
*┗━━🔧 𝐑𝐄𝐂𝐔𝐑𝐒𝐎𝐒 🔧━━┛*

*┏━━👑 𝐂𝐎𝐍𝐓𝐑𝐀𝐓𝐄 👑━━┓*
*[🔥] DONO OFICIAL: ${criador}*
*[💬] CHAT: wa.me/${numerodono_ofc}*
*📸] INSTA: kawaki_vk7*
*┗━━👑 𝐂𝐎𝐍𝐓𝐑𝐀𝐓𝐄 👑━━┛*`)
}
break

case 'comprar_bot':
if(!q) return reply('*CADE O VALO DO PIX?*')
reply('*❯❯ GERANDO PIX ❮❮*')
    let descricao = 'teste'; 
    let nsmr = Number(80); 

    try {
        const idempotencyKey = uuidv4();
        await sleep(500)
        let pagamentoInfo = await criarPagamentoPix(nsmr, descricao, idempotencyKey);

 await miwa.sendMessage(sender, { 
            image: Buffer.from(pagamentoInfo.qr_code_base64, "base64"), 
            caption: `*❯❯ PIX GERADO COM SUCESSO ❮❮*\n*Acima contém o Qr code para efetuar o pagamento, mais caso precise abaixo sera enviado o pix copia e cola*\n*ID:* ${pagamentoInfo.id}\n*STATUS:* ${pagamentoInfo.status}\n*❯❯ CÓDIGO COPIA E COLA ABAIXO ❮❮↴*` 
        });
        await miwa.sendMessage(from, { 
            text: `${pagamentoInfo.qr_code}` 
        });
    let check = await verificarPix(pagamentoInfo.id);
    
    while(check.status == 'pending') { check = await verificarPix(pagamentoInfo.id) }
    if(check.status == "approved") {
   await reply(`*❯❯ PAGAMENTO CONFIRMADO ❮❮\n*ADICIONANDO COINS*`)
   await sleep(500)
   await reply('*❯❯ COINS ADICIONADOS COM SUCESSO ❮❮')
    }
    reply("Pagamento expirado ヅ")
    } catch (error) {
        await miwa.sendMessage(from, { text: `Erro ao criar o pagamento: ${error.message}` });
    }
    break;
  
    
case 'listarevgp':
setTimeout(() => {reagir(from, "✅")}, 300)
if(!SoDono) return reply('```SOMENTE MEU DONO LINDÃO```')
var getGroups = await miwa.groupFetchAllParticipating()
var groups = Object.entries(getGroups).slice(0).map(entry => entry[1])
var ingfoo = groups.map(v => v)
ingfoo.sort((a, b) => (a[0] < b.length))
teks1 = "ᏞᏆՏͲᎪ ᎠᎬ ᏀᎡႮᏢϴՏ Ꭰϴ ᏴϴͲ\nͲϴͲᎪᏞ ( "+ingfoo.length+" )\n________________________________________"
for (let i = 0; i < ingfoo.length; i++){
matheuzinho = JSON.stringify(revealmsg).includes(ingfoo[i].id) ? "✅" : "❌"
teks1 += "\n\n»"+i+"«\n⏤͟͟͞͞ ꦿ𝙽𝚘𝚖𝚎 𝙳𝚘 𝙶𝚛𝚞𝚙𝚘 ↴\n〘 "+ingfoo[i].subject+" 〙\n⏤͟͟͞͞ ꦿ𝙸𝙳 𝙳𝚘 𝙶𝚛𝚞𝚙𝚘 ↴\n× "+ingfoo[i].id+"\n⸺͟͞ꪶ𝙰𝚝𝚒𝚟𝚊𝚍𝚘⇒『 "+matheuzinho+" 』\n________________________________________"
}
reply(teks1)
break

case 'resetadsgp':
if(!SoDono) return reply(enviar.msg.dono)
if(!JSON.stringify(adsgp).includes("grupos")) {
  adsgp.push({tipo: "grupos", gps: []})
  fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
}
if(!JSON.stringify(adsgp).includes("mensagens")) {
  adsgp.push({tipo: "mensagens", msgs: []})
  fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
}
AB = adsgp.map(i => i.tipo).indexOf("grupos")
AC = adsgp.map(i => i.tipo).indexOf("mensagens")
adsgp[AB].gps = []
fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
adsgp[AC].msgs = []
fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
reply("Sistema resetado")
break

case 'setadsgp':
if(!SoDono) return reply(enviar.msg.dono)
if(!isGroup) return reply(enviar.msg.grupo)
if(!JSON.stringify(adsgp).includes("quantidade")) {
  adsgp.push({tipo: "quantidade", quant: 5})
  fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
}
if(!JSON.stringify(adsgp).includes("grupos")) {
  adsgp.push({tipo: "grupos", gps: []})
  fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
}
if(!JSON.stringify(adsgp).includes("mensagens")) {
  adsgp.push({tipo: "mensagens", msgs: []})
  fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
}
var [linkM4, msgM4] = q.split('|')
AB = adsgp.map(i => i.tipo).indexOf("grupos")
AC = adsgp.map(i => i.tipo).indexOf("mensagens")
if(!linkM4) return reply('Insira um link de convite ao lado do comando.')
if(!msgM4) return reply(`Vejo que você não inseriu a mensagem que será enviada... Faça assim:\n${prefix+command} link do grupo|mensagem para enviar`)
if(linkM4.includes('chat.whatsapp.com/')) {
  link = linkM4.split('app.com/')[1]
  try {
    var getGroups = await miwa.groupFetchAllParticipating()
    var groups = Object.entries(getGroups).slice(0).map(entry => entry[1])
    var ingfoo = groups.map(v => v)
    ingfoo.sort((a, b) => (a[0] < b.length))
    grupos77 = []
    for(i = 0; i < ingfoo.length; i++) {
      grupos77.push({groupId: ingfoo[i].id})
    }
    adsgp[AB].gps = grupos77
    fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
    adsgp[AC].msgs.push({txt: msgM4, cobrado: false})
    fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
    miwa.groupAcceptInvite(`${link}`)
    return reply(`Todos os grupos da lista foram salvos na pasta... Qualquer grupo que esteja fora da lista será tratado como indigno e réu de receber anúncios em seu chat`)
  } catch(erro) {
    if(String(erro).includes('resource-limit') ) {
      reply('O grupo já está com o alcance máximo de membros.')
    }
    if(String(erro).includes('not-authorized') ) {
      reply('Não foi possível entrar no grupo.\nMotivo: Banimento.')
    }
  }
} else return reply('Ops, verifique o link que você inseriu.')
break

case 'setadstime': case 'sat':
if(!SoDono) return reply(enviar.msg.dono)
if(!JSON.stringify(adsgp).includes("quantidade")) {
  adsgp.push({tipo: "quantidade", quant: 5})
  fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
}
if(!Number(args[0]) || Number(args[0]) < 1) return reply(`Defina a quantidade de mensagens a serem enviadas no grupo ao usar o comando ${prefix}setadsgp

Ex: ${prefix+command} 5`)
if(q.includes(".")) return reply("Não pode números decimais")
AB = adsgp.map(i => i.tipo).indexOf("quantidade")
adsgp[AB].quant = Number(args[0])
fs.writeFileSync("./base de funcionamento/adsgp.json", JSON.stringify(adsgp, null, 2))
reply(`Quant. de mensagens definida com sucesso ✅`)
break

case 'startads': case 'endads':
if(!isGroup) return reply(enviar.msg.grupo)
if(!isGroupAdmins) return reply(enviar.msg.adm)
adsStart = getGroupAds(from)
if(adsStart.acctive) {
adsStart.acctive = false
saveADS()
return reply(`❕ *ADs System desativado com sucesso* 🗯`)
} else {
adsStart.acctive = true
saveADS()
return reply(`🔰 *ADs System ativado com sucesso* 〽`)
}
break

case 'addads': case 'setads':
if(!isGroup) return reply(enviar.msg.grupo)
if(!isGroupAdmins) return reply(enviar.msg.adm)
if(!getGroupAds(from).acctive) return reply(enviar.adsatc)
if(!q) return reply(`Retorne após o comando a sua mensagem/anúncio... Ex:
${prefix+command} sua mensagem aqui`)
var [qp, tm] = q.split("|")
adsStart = getGroupAds(from)
if(isImage || isQuotedImage) { try { media = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
gfb = await getFileBuffer(media, 'image')
img = await upload(gfb)
addAdminAds(from, sender, true, img)
saveADS() } catch { return reply(`Não foi possível salvar essa imagem... ❌`) } } else { addAdminAds(from, sender, existAdminAds(from, sender) ? getAdminAds(from, sender).true_false : false, existAdminAds(from, sender) ? getAdminAds(from, sender).url : ``) }
if(!tm || (!tm.includes("h") && !tm.includes("m"))) return isIOS ? reply(`Defina o tempo de envio, do mesmo jeito do exemplo abaixo, separando o anúncio e o tempo com uma barra ( | )... Ex:\n${prefix+command} sua anúncio|1h`) : sendListB(from, {text: `Selecione agora o tempo de intervalo entre o envio de cada mensagem...`, footer: `Clique na lista abaixo para selecionar o horário:`}, miwa, sender, `💢 CLIQUE AQUI 💢`, [{title: `Escolha aqui...`, options: adsStartList(prefix+command+` `+qp)}], selo)
gpadm = getAdminAds(from, sender)
end = gpadm.true_false
urlads = gpadm.url
addAds(from, qp, tm, sender, end, urlads)
mention(`*O anúncio foi setato neste grupo a cada ${tm} pelo adm @${sender.split("@")[0]} com sucesso* ✅`)
await sleep(2000)
if(end) { sendImage(from, urlads, qp) } else { sendMess(from, qp) }
break

case 'listads':
if(!isGroup) return reply(enviar.msg.grupo)
if(!isGroupAdmins) return reply(enviar.msg.adm)
if(!getGroupAds(from).acctive) return reply(enviar.adsatc)
groupAds = getGroupAds(from).horarios
if(groupAds.length <= 0) return reply(`Não há anúncios definidos neste grupo...`)
txt = `📛 *Lista de anúncios programados neste grupo:*
🔰 *Total:* ${groupAds.length}

${groupAds.map(i =>
`🎭 *ID:* ${i.id}
📖 *ADS:* ${i.text.length > 50 ? i.text.slice(0, 50) + `...` : i.text}
⏱ *Tempo:* ${String(i.type.valor_numerico) + i.type.hm}
🧩 *Próximo ADS:* ${i.tempo}
🖼 *Mídia ( ${i.imagem.true_false ? `✔` : `✖`} )*`).join(`\n\n`)}`
reply(txt)
break

case 'rmads':
if(!isGroup) return reply(enviar.msg.grupo)
if(!isGroupAdmins) return reply(enviar.msg.adm)
if(!getGroupAds(from).acctive) return reply(enviar.adsatc)
groupAds = getGroupAds(from).horarios
if(groupAds.length <= 0) return reply(`Não há anúncios definidos neste grupo...`)
r1 = `🎭 *Retorne após o comando o id do anúncio que você quer deletar:*`
lista = []
for(i of groupAds) {lista.push({title: `🆔 ${i.id}`, body: i.text.length > 50 ? i.text.slice(0, 50) + `...` : i.text, command: prefix+command+` `+i.id})}
if(groupAds.length >= 2) lista.push({title: `❌ DELETAR TODOS OS IDS`, body: `Ação irreversível`, command: prefix+command+` all`})
if(!q || !isIDads(from, q) && q.toLowerCase() != `all`) return isIOS ? reply(`${r1}\n*Ex* ${prefix+command} 010124013045\n_(Olhe no comando ${prefix}listads os ID disponíveis)_`) : sendListB(from, {text: r1, footer: `_Selecione abaixo os ID na lista..._`}, miwa, sender, `📛 CLIQUE AQUI 📛`, [{title: `For Black System`, options: lista}], selo)
if(q.toLowerCase() == `all`) {
AB = ads.map(a => a.groupId).indexOf(from)
ads.splice(AB, 1)
saveADS()
return reply(`*Todos os anúncios foram deletados com sucesso* ✔`) } else {
rmAds(from, q)
return reply(`*O anúncio de ID ${q} foi deletado com sucesso* ✔`) }
break

case 'rmtimeads': case 'rmtmads':
if(!isGroup) return reply(enviar.msg.grupo)
if(!isGroupAdmins) return reply(enviar.msg.adm)
if(!getGroupAds(from).acctive) return reply(enviar.adsatc)
groupAds = getGroupAds(from).horarios
if(groupAds.length <= 0) return reply(`Não há anúncios definidos neste grupo...`)
if(!q) return reply(`🎭 *Retorne após o comando o id do anúncio que você quer retirar os minutos que sobram:*\n*Ex* ${prefix+command} 010124013045\n_(Olhe no comando ${prefix}listads os ID disponíveis)_`)
var [idads, typeads] = q.split("|")
if(!isIDads(from, idads)) return reply(`ID do anúncio não encontrado neste grupo ❌`)
if(!typeads) return sendButton(from, {text: `Selecione agora o modo de tempo na qual você irá remover...`, footer:
`• Se você selecionar o modo de horas e o anúncio estiver setado em ${sendHours("HH:mm")} por exemplo, os minutos serão excluídos, ficando apenas ${sendHours("HH")}:00
• Se você selecionar o modo em minutos e o anúncio estiver setado em ${sendHours("HH:mm")} por exemplo, o tempo será convertido no horário mais próximo de um múltiplo de 5, restanto o tempo ${converterMin(contarMin(sendHours("HH:mm")) - (contarMin(sendHours("HH:mm")) % 5))}`}, miwa, sender, [
{type: `cmd`, text: `🕛 RETIRAR HORAS 🕛`, command: prefix+command+` `+idads+`|h`},
{type: `cmd`, text: `🕕 RETIRAR MINUTOS 🕕`, command: prefix+command+` `+idads+`|m`}], selo)
AB = groupAds.map(i => i.id).indexOf(idads)
antes = groupAds[AB].tempo
dps = typeads == `h` ? antes.split(":")[0] + `:00` : converterMin(contarMin(antes) - (contarMin(antes) % 5))
groupAds[AB].tempo = dps
saveADS()
reply(`*O anúncio de ID ${idads} foi atualizado de ${antes} para ${dps} com sucesso* ✔`)
break
  
case 'setmeca':
const version = q
      await changeVersion(version);
      await reply('SETADO COM SUCESSO')
break

case 'pix':
setTimeout(() => { reagir(from, "💰") }, 300);
sendButton(
from,
{
image: { url: `${ftlogo.ftmenu2}` },
caption: `💳 *Pagamento via PIX* 💳\n\n` +
`Utilize a chave abaixo para realizar pagamentos de forma rápida e segura.\n\n` +
`🔑 *Chave PIX:* GMAIL \n\n` +
`✅ Após o pagamento, envie o comprovante para confirmação.`
},
miwa,
sender,
[
{ type: `copy_text`, text: `📋 Copiar Chave PIX`, url: `Suportemiwa@gmail.com` },
{ type: `reply`, text: `ℹ️ Ajuda`, url: `ajuda_pix` }
],
selo
);
break

case 'cobrar':
if(!SoDono) return reply(enviar.msg.dono)
if(!q.includes(`/`)) return reply(`Separe o número do usuário e o valor da cobrança...
Ex: ${prefix+command} @+5597888889/5`)
var [cusu, cvalor] = q.split(`/`)
usu = identArroba(cusu)
if(isNaN(cvalor)) return reply(`Retorne um número válido... "${cvalor}" não é número.`)
nmr = Number(cvalor)
if(nmr <= 0) return reply(`A cobrança precisa ser maior ser maior que zero.`)
mention(`*_Enviando cobrança no PV do @${usu.split("@")[0]}..._* 💠`)
await sleep(700)
miwa.sendMessage(usu, {text: `${Number(sendHours(`HH`)) >= 6 && Number(sendHours(`HH`)) < 12 ? `Buenos dias` : Number(sendHours(`HH`)) >= 12 && Number(sendHours(`HH`)) < 18 ? `Buenas tardes` : `Buenas noches`} @${usu.split("@")[0]}, te foi solicitado um pagamento vindo do @${sender.split("@")[0]} 💠`, mentions: [sender, usu]})
await sleep(1100)
GenerateQRpix(usu, {text: `PAGUE CALOTEIRO!!`, footer: `MIWA SYSTEM OFC`, pix: nmr, chave: `78a68bd2-1222-4c50-a733-a7c741805fd0`, type: `email`}, miwa)
break

case 'savegp':
if(!SoDono) return reply(mess.onlyOwner())
if(!isGroup) return reply(mess.onlyGroup())
if(!VerificarJSON(grupos, from)) {
grupos.push({id: from, limite: 5, validado: true})
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
reply(`Grupo *"${groupName}"* acaba de ser salvo em meu banco de dados...`)
} else {
GP = grupos.map(i => i.id).indexOf(from)
grupos[GP].validado = true
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
reply(`Grupo *"${groupName}"* já foi salvo em meu banco de dados, então só irei ativar o recurso de validado senhor(a)...️`)
}
break

case 'addrent': case 'rgrent':
if(!SoDono) return reply(mess.onlyOwner())
if(!isGroup) return reply(mess.onlyGroup())
if(!VerificarJSON(grupos, from)) {
grupos.push({id: from, limite: 5, validado: true})
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
} else {
GP = grupos.map(i => i.id).indexOf(from)
grupos[GP].validado = true
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
}
if(!JSON.stringify(aluguel).includes(from)) {
if(!q.includes('/')) return reply(`Você vai colocar o número da pessoa que alugou e após isso uma barra ( / ). Após a barra, coloque a quantidade de dias que este alugou para seu grupo.\n- Ex: ${prefix+command} ${nmrdn.split('@')[0]}/30`)
barra = q.replace(" /", "/").replace("/ ", "/").replace(" / ", "/")
var [nmr, dias] = barra.split('/')
if(!Number(dias)) return reply(`Apenas números pfvr`)
matheuzinho = nmr.includes('@') ? nmr.split('@')[1].replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net" : nmr.replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net"
const [checkwpp] = await miwa.onWhatsApp(matheuzinho.split('@')[0])
if(checkwpp == undefined) {
return reply(`O número ${matheuzinho.split('@')[0]} não é válido no whatsapp...`)
}
if(Number(dias) <= 0) return reply(`É necessário ao menos 1 dia de aluguel né.`);
if(dias.includes('.')) return reply("Não use números decimais.");
aluguel.push({id: from, nome: groupName, tempo: Number(dias) + 1, totalRent: Number(dias) + 1, cliente: matheuzinho, save: Number(moment.tz('America/Sao_Paulo').format('DD')), cortesia: false});
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2));
reply(`Grupo adicionado ao aluguel com sucesso.`);
} else {
if(!Number(args[0])) return reply(`Coloque quantos dias mais serão adicionados ao aluguel deste grupo!`);
hehe = Number(args[0])
AB = aluguel.map(i => i.id).indexOf(from)
aluguel[AB].cortesia = false
aluguel[AB].nome = groupName
aluguel[AB].totalRent = aluguel[AB].tempo + hehe
aluguel[AB].tempo += hehe
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2));
reply(`+${args[0]} dia${Number(args[0]) > 1 ? 's' : ''} adicionado${Number(args[0]) > 1 ? 's' : ''} para este grupo.`);
}
break

case 'tirarrent':
if(!SoDono) return reply(mess.onlyOwner())
if(!isGroup) return reply(mess.onlyGroup())
if(!Number(args[0])) return reply("Apenas números.");
if(!JSON.stringify(aluguel).includes(from)) return reply("ID inexistente.");
AB = aluguel.map(i => i.id).indexOf(from)
aluguel[AB].cortesia = false
aluguel[AB].nome = groupName
aluguel[AB].tempo -= Number(args[0])
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2))
reply(`${args[0]} dia${Number(args[0]) > 1 ? 's' : ''} fo${Number(args[0]) > 1 ? 'ram' : 'i'} retirado${Number(args[0]) > 1 ? 's' : ''} deste grupo.`)
break

case 'delrent': case 'rmrent':
if(!SoDono) return reply(mess.onlyOwner())
if(!isGroup) return reply(mess.onlyGroup())
if(!q) {
if(!JSON.stringify(aluguel).includes(from)) return reply(`ID inexistente`)
GP = grupos.map(i => i.id).indexOf(from)
grupos.splice(GP, 1)
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
AB = aluguel.map(i => i.id).indexOf(from)
aluguel.splice(AB, 1)
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2))
reply(`O registro desse grupo foi deletado com sucesso do meu banco de dados.`)
} else {
if(!Number(args[0]) || Number(args[0]) < 0 || Number(args[0]) > Number(aluguel.length + 1)) return reply(`Retorne um número válido... Olhe na ${prefix}listrent e veja o número`)
BC = Number(args[0]) - 1
GP = grupos.map(i => i.id).indexOf(aluguel[BC].id)
grupos.splice(GP, 1)
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
aluguel.splice(BC, 1)
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2))
reply(`O registro desse grupo foi deletado com sucesso do meu banco de dados.`)
}
break

case 'cortesia24':
if(!SoDono) return reply(mess.onlyOwner())
if(!isGroup) return reply(mess.onlyGroup())
if(JSON.stringify(aluguel).includes(from)) return reply(`Grupo já registrado...`)
if(!JSON.stringify(grupos).includes(from)) {
  grupos.push({id: from, limite: 5, validado: true})
  fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
}
aluguel.push({id: from, nome: groupName, tempo: 24, totalRent: 24, cliente: nmrdn, save: Number(moment.tz('America/Sao_Paulo').format('mm')), cortesia: true})
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2))
reply(`💳 Cartão verde validado! 24h liberadas neste grupo contando a partir de agora.`)
break

case "gruposwhatsapp":
reply("Enviando lista de grupos..")

var abcd = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/gruposwhatsapp?apikey=${API_KEY_BRONXYS}`)

let gps = "Lista de Grupos:\n\n"

for ( i = 0; i < abcd.length; i++) {

gps += `${abcd[i].titulo}\n\nRegras: ${abcd[i].regras}\nLink: ${abcd[i].link}\n\n°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°°\n\n`
}
reply(gps)
break

case 'moedas': case 'moeda':
try {
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/Moedas_Agora?apikey=${API_KEY_BRONXYS}`)
reply(`${ABC?.dolar}\n\n${ABC?.euro}\n\n${ABC?.libra}\n\n${ABC?.bitcoin}\n\n${ABC?.ethereum}\n\n${ABC?.bovespa}\n\n${ABC?.ouro}`);
} catch {
return reply("Erro, breve volta.")
}
break;


case 'marvel': case 'pornhub': case 'space': case 'stone': case 'steel': case 'grafity': case 'glitch3': case 'america':
try {
var [DG, DG2] = q.split("|")
if(!q.includes("|")) return reply(`Exemplo: ${prefix+command} Bronxys|Aleatory`)
reply("Realizando ação..");
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/logos_2?texto=${DG}&texto2=${DG2}&category=${command}&apikey=${API_KEY_BRONXYS}`);
bufferImg(ABC.resultado);
} catch (e) {
return reply("Erro...");
}
break;

case 'print': case 'printdesite':
if(!q.trim()) return reply(`Faltando a url do site que quer tirar print, Exemplo: ${prefix+command} https://google.com\n\nNão esqueça do https se o site tiver, ou http se não for um site com ssl`)
try {
miwa.sendMessage(from, {image: {url: `https://api.bronxyshost.com.br/api-bronxys/print_de_site?url=${q.trim()}&apikey=${API_KEY_BRONXYS}`}}, {quoted: info}) 
} catch {
return reply("Erro..");
}
break;

case 'listrent': case 'lista-aluguel':
if(!SoDono) return reply(mess.onlyGroup())
if(aluguel.length > 0) {
var getGroups = await miwa.groupFetchAllParticipating()
var groups = Object.entries(getGroups).slice(0).map(entry => entry[1])
var ingfoo = groups.map(v => v)
ingfoo.sort((a, b) => (a[0] < b.length))
for (g = 0; g < ingfoo.length; g++){
if(JSON.stringify(aluguel).includes(ingfoo[g].id)) {
matheuzinho = aluguel.map(m => m.id).indexOf(ingfoo[g].id)
aluguel[matheuzinho].nome = ingfoo[g].subject
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2))
}
}
txte = `[Total: *${aluguel.length}*] - Lista dos grupos alugados:\n—\n`
for(i = 0; i < aluguel.length; i++) {
hmm = aluguel[i].tempo
txte += `*[${i + 1}]* Grupo: *${aluguel[i].nome}*\n`
if(aluguel[i].cortesia == false) {
txte += `• Tempo Restante: *${hmm} dia${hmm > 1 ? 's' : ''}*\n• Cliente: *wa.me/${aluguel[i].cliente.split('@')[0]}*\n—\n`
} else {
txte += `_O grupo está usando o cartão cortesia, ou seja, 24h de uso foram liberadas._\n—\n`
}
}
reply(txte)
} else {
reply(`Não existe nenhum grupo registrado em aluguel senhor(a).`)
}
break

case 'lastrent':
if(!SoDono) return reply(mess.onlyOwner())
if(aluguel.length > 0) {
matheuzinho = aluguel.map(i => i)
rank = matheuzinho.sort((a, b) => (a.tempo < b.tempo) ? -1 : 0)
txtad = "• Top 3 grupos com o aluguel mais próximo de acabar:\n—\n"
for(i = 0; i < 3; i++) {
if(rank[i].cortesia == false) {
hmm = rank[i].tempo
txtad += `*[${i + 1}]* Grupo: *${rank[i].nome}*\n• Tempo Restante: ${hmm} dia${hmm > 1 ? 's' : ''}\n• Cliente: *wa.me/${rank[i].cliente.split('@')[0]}*\n—\n`
}
}
reply(txtad)
} else {
reply(`Não existe nenhum grupo registrado em aluguel senhor(a).`)
}
break

case 'calendario':
case 'dados':
setTimeout(() => {reagir(from, "📅")}, 300)
var getGroups = await miwa.groupFetchAllParticipating()
var groups = Object.entries(getGroups).slice(0).map(entry => entry[1])
var ingfoo = groups.map(v => v)
ingfoo.sort((a, b) => (a[0] < b.length))
hora16 = moment.tz('America/Sao_Paulo').format('HH:MM:SS')
date16 = moment.tz('America/Sao_Paulo').format('DD/MM/YYYY')
day = `${tempo}, ${pushname}!\n• Grupo: *${isGroup ? groupName : "Privado"}*\n• Data & Hora: *${date16} ${hora16}*\n• Nome do Bot: *${NomeDoBot}*\n• Proprietário: *${ownerName}*\n• Estou operando atualmente em *${ingfoo.length}* grupos.`
if(JSON.stringify(aluguel).includes(from)) {
AB = aluguel.map(i => i.id).indexOf(from)
numsei = aluguel[AB].tempo / aluguel[AB].totalRent * 100
if(numsei < 10) matheuzinho = `${numsei.toFixed(0)}%〘▒▒▒▒▒▒▒▒▒▒〙`
if(numsei >= 10) matheuzinho = `${numsei.toFixed(0)}%〘█▒▒▒▒▒▒▒▒▒〙`
if(numsei >= 20) matheuzinho = `${numsei.toFixed(0)}%〘██▒▒▒▒▒▒▒▒〙`
if(numsei >= 30) matheuzinho = `${numsei.toFixed(0)}%〘███▒▒▒▒▒▒▒〙`
if(numsei >= 40) matheuzinho = `${numsei.toFixed(0)}%〘████▒▒▒▒▒▒〙`
if(numsei >= 50) matheuzinho = `${numsei.toFixed(0)}%〘█████▒▒▒▒▒〙`
if(numsei >= 60) matheuzinho = `${numsei.toFixed(0)}%〘██████▒▒▒▒〙`
if(numsei >= 70) matheuzinho = `${numsei.toFixed(0)}%〘███████▒▒▒〙`
if(numsei >= 80) matheuzinho = `${numsei.toFixed(0)}%〘████████▒▒〙`
if(numsei >= 90) matheuzinho = `${numsei.toFixed(0)}%〘█████████▒〙`
if(numsei >= 95) matheuzinho = `${numsei.toFixed(0)}%〘██████████〙`
hmm = aluguel[AB].tempo
if(aluguel[AB].cliente == sender || SoDono) {
  matheusSabe = `• `
  if(aluguel[AB].cortesia == false) {
matheusSabe += `${hmm} dia${hmm > 1 ? 's' : ''} restantes`} else {matheusSabe += hmm > 1 ? `${hmm} horas` : `Alguns minutos`}
matheusSabe += ` até o fim do contrato.`
} else {matheusSabe = ``}
day += `\n——\n🔋 *Bateria restante para uso:*\n${matheuzinho} ${matheusSabe}`};
reply(`${day}`);
break

case 'mycoderent': 
txtfd = `🔑 Suas chaves de ativação:\n—\n`
nmr = 0
for(i of chaves) {if(i.cliente == sender) {txtfd += `\n• ${i.key}`; nmr += 1}}
if(nmr <= 0) return reply("Você não possui nenhuma chave de ativação.");
reply(isGroup ? "Por segurança lhe enviei em seu privado o que foi solicitado." : "Aguarde, estou enviando o que foi solicitado...");
await sendText(sender, txtfd);
break

case 'codelistrent':
if(!SoDono) return reply(mess.onlyOwner())

caixa = []
for(i of chaves) {
txsft = `[Total: *${i.chaves}*] - Lista de Códigos registrado(s) para aluguel:`
txsft += `\n—\n• Chave: *${i.key}*\n• Cliente que realizou a solicitação: *@${i.cliente.split('@')[0]}*\n• Expiração: ${nmr > 0 ? `${i.dias} dia${i.dias > 1 ? 's' : ''}` : `Não contém dias para a expiração, é infinito.`}`
caixa.push(i.cliente)
}
if(caixa <= 0) return reply("Não existe nenhuma chave registrada em meu banco de dados.")
reply(isGroup ? "Por motivos de segurança, enviei em seu privado..." : "Aguarde, estou enviando o que foi solicitado!")
await miwa.sendMessage(sender, {text: txsft, mentions: caixa})
break

case 'gerarcoderent':
if(!SoDono) return reply(mess.onlyOwner())
barra = q.replace(' /', '/').replace('/ ', '/').replace(' / ', '/')
var [v1, v2] = barra.split('/')
if(!q.includes('/')) return reply(`Você vai colocar o número da pessoa que alugou e após isso uma barra ( / ). Após a barra, coloque a quantidade de dias que este alugou para seu grupo.\n• Exemplo: *${prefix+command} ${nmrdn.split('@')[0]}/30*`)
matheuzinho = v1.toLowerCase() == "me" ? sender : v1.includes('@') ? v1.split('@')[1].replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net" : v1.replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net"
const [checkkeygp] = await miwa.onWhatsApp(matheuzinho.split('@')[0])
if(checkkeygp == undefined) {
return reply(`O número *${matheuzinho.split('@')[0]}* não é válido no whatsapp.`)
}
nmr = Number(v2) > 0 ? Number(v2) : 0
idks = `G${v2}-`
idks += `${Number(from.replace("-", "").slice(2, 8)) * Number(matheuzinho.slice(2, 8))}`
idks += `M${nmr}H-${Number(moment.tz('America/Sao_Paulo').format('DDMMYY')) + Number(moment.tz('America/Sao_Paulo').format('HHmmss'))}B`
chaves.push({key: idks, tipo: 1, dias: nmr, cliente: matheuzinho, valor: 0})//tipo 1 = aluguel de grupo
fs.writeFileSync("./database/grupos/aluguel/chaves.json", JSON.stringify(chaves, null, 2))
await mention(`🔑🤍 Código de ativação do serviço gerado com sucesso! Segue abaixo a chave:\n-> *${idks}*\n——\n• Quantidade de dias: *${nmr > 0 ? `${nmr} dia${nmr > 1 ? 's' : ''}` : `∞ INFINITO`}*\n• Usuário(a) que alugou: *@${matheuzinho.split('@')[0]}*`)
break

case 'gerarcodecort':
if(!SoDono) return reply(mess.onlyOwner())
reagir(from, "😀")
cort = 24 
idks = `G${cort}-`
idks += `${Number(from.replace("-", "").slice(2, 8)) * Number(sender.slice(2, 8))}`
idks += `E${Number(cort/2).toFixed(0)}R-${Number(moment.tz('America/Sao_Paulo').format('DDMMYY')) + Number(moment.tz('America/Sao_Paulo').format('HHmmss'))}A`
chaves.push({key: idks, tipo: 2, dias: 24, cliente: sender, valor: 0})
fs.writeFileSync("./database/grupos/aluguel/chaves.json", JSON.stringify(chaves, null, 2))
reply(`🛒🤍 O código cortesia foi gerado com sucesso! Segue abaixo a chave de ativação do mesmo:\n-> *${idks}*`)
break

case 'delcoderent':
if(!SoDono) return reply(mess.onlyOwner())
if(!JSON.stringify(chaves).includes("MIWA V9")) return reply(`Não há chaves registradas.`)
if(!q) return reply(`Cadê o código de aluguel que você deseja apagar?`)
if(!JSON.stringify(chaves).includes(q)) return reply("O código não foi encontrado em nosso banco de dados, é inexistente!")
AD = chaves.map(i => i.key).indexOf(q)
chaves.splice(AD, 1)
fs.writeFileSync("./database/grupos/aluguel/chaves.json", JSON.stringify(chaves, null, 2))
reply(`[!] O código *${q}* foi deletado do sistema com sucesso.`)
break

case 'iddogrupo':
if(!SoDono) return reply(mess.onlyOwner())
reply(from)
break


case 'quando':  
if (args.length < 1) return reply('Digite a pergunta!')
const meupirul = ['Hoje', 'Amanhã', 'Nunca', 'dia', 'semana', 'mês', 'ano']
const meupirul2 = ['dias', 'semanas', 'meses', 'anos']
randomm = meupirul[Math.floor(Math.random() * meupirul.length)]
random2 = `${Math.floor(Math.random() * 11) + 1}`
if (randomm == 'Hoje' || randomm == 'Amanhã' || randomm == 'Nunca') {
texto = `Pergunta: ${body.slice(1)}\nResposta: ${randomm}`
} else if (random2 == 1) {
texto = `Pergunta: ${body.slice(1)}\nResposta:  1 ${randomm}`
} else {
random3 = meupirul2[Math.floor(Math.random() * meupirul2.length)]
texto = `Pergunta: ${body.slice(1)}\nResposta: ${random2} ${random3}`
}
reply(texto)
break


case 'banfk':
if(!isGroupAdmins && !SoDono) return reply(enviar.msg.adm)
if(!isBotGroupAdmins) return reply(enviar.msg.Badmin)
if(!menc_os2 || menc_jid2[1]) return reply("❕Marque a mensagem do usuário ou marque o @ dele.., lembre de só marcar um usuário...")
setTimeout(() => {reagir(from, "👹")}, 300)
Test = [
`*_🪓 Banindo usuário @${menc_os2.split("@")[0]} em 10..._*`,
`*_🪓 Banindo usuário @${menc_os2.split("@")[0]} em 9..._*`,
`*_🪓 Banindo usuário @${menc_os2.split("@")[0]} em 8..._*`,
`*_🪓 Banindo usuário @${menc_os2.split("@")[0]} em 7..._*`,
`*_🪓 Banindo usuário @${menc_os2.split("@")[0]} em 6..._*`,
`*_🪓 Banindo usuário @${menc_os2.split("@")[0]} em 5..._*`,
`*_🪓 Banindo usuário @${menc_os2.split("@")[0]} em 4..._*`,
`*_🪓 Banindo usuário @${menc_os2.split("@")[0]} em 3..._*`,
`*_🪓 Banindo usuário @${menc_os2.split("@")[0]} em 2..._*`,
`*_🪓 Banindo usuário @${menc_os2.split("@")[0]} em 1..._*`,
`*_👻 Buhh @${menc_os2.split("@")[0]}, você foi trolado 🤣_*`
]
let { key } = await miwa.sendMessage(from, {text: `*🪓 Contagem regressiva para o banimento do usuário @${menc_os2.split("@")[0]}...*`, mentions: [menc_os2]}, {quoted: info})
await sleep(8000)
for (let i = 0; i < Test.length; i++) {
await sleep(1200)
await miwa.sendMessage(from, {text: Test[i], edit: key , mentions: [menc_os2]}, {quoted: info});
}
break

case 'banfake':
{
if(!isGroup) return reply(mess.onlyGroup());
if(!isGroupAdmins) return reply(mess.onlyAdmins());

    let array_fake = [];
    for (let a of groupMembers) {
        if (!a.id.startsWith("55") && a.admin === null) {
            array_fake.push(a.id);
        }
    }

    if (array_fake.length === 0) return reply("Nenhum número fake encontrado no grupo");

    for (let a of array_fake) {
        await sleep(100);
        miwa.groupParticipantsUpdate(from, [a], 'remove');
    }

    let teks = `${array_fake.length} números fake removido do grupo`;
    miwa.sendMessage(from, { text: teks, mentions: array_fake });
}
break;

case 'listafake':
if(!isGroup) return reply(mess.only.group)
if(!isGroupAdmins) return reply(mess.only.admin)
teks = '𝗙𝗔𝗞𝗘𝗦 𝗡𝗢 𝗚𝗥𝗨𝗣𝗢  \n'
men = []
for(let mem of groupMembers) {
    if(!mem.id.startsWith(55)) {
teks += `➤ @${mem.id.split('@')[0]}\n`
men.push(mem.id)
    }
}
if(teks.indexOf('➤') < 0) return reply(' 𝗡𝗲𝗻𝗵𝘂𝗺 𝗙𝗮𝗹𝘀𝗼 𝗗𝗲𝘁𝗲𝗰𝘁𝗔𝗱𝗼')
miwa.sendMessage(from, {text: teks, mentions: men})
break

case 'listabr':
if(!isGroup) return reply(mess.only.group)
if(!isGroupAdmins) return reply(mess.only.admin)
teks = '𝗕𝗥𝗔S𝗜𝗟𝗘𝗜𝗥𝗢𝗦 𝗡𝗢 𝗚𝗥𝗨𝗣𝗢 \n'
men = []
for(let mem of groupMembers) {
    if(mem.id.startsWith(55)) {
teks += `➤ @${mem.id.split('@')[0]}\n`
men.push(mem.id)
    }
}
if(teks.indexOf('➤') < 0) return reply('🇧🇷 *NENHUM NÚMERO BR FOI ENCONTRADO* 🇧🇷')
miwa.sendMessage(from, {text: teks, mentions: men})
break

case 'listaddi': case 'ddilist':
if(!isGroup) return reply(mess.onlyGroup());
if(!isGroupAdmins) return reply(mess.onlyAdmins());
if(q.length < 1) return reply(`Fale o código de um país, por exemplo: *${prefix}listaddi 55*`)
if(isNaN(q)) return reply(`Fale o código de um país, por exemplo: *${prefix}listaddi 55*`)
teks = `• Número com código de país +${args[0]} registrados no grupo:\n–\n`
men = []
for(let mem of groupMembers) {
if(mem.id.startsWith(q)) {
teks += `⇒ @${mem.id.split('@')[0]}\n`
men.push(mem.id)
}
}
if(teks.indexOf('⇒') < 0) return reply(`Nenhum número com o DDI *+${args[0]}* foi encontrado.`)
await miwa.sendMessage(from, {text: teks, mentions: men}, {quoted: selokawa}).catch(async(error) => {
reply(mess.error())
})
break

case 'listaddd': case 'dddlist':
if(!isGroup) return reply(mess.onlyGroup());
if(!isGroupAdmins) return reply(mess.onlyAdmins());
if(q.length < 1) return reply(`Fale o código do estado, por exemplo: *${prefix}listaddd 82*`)
if(isNaN(q)) return reply(`Fale o código de um estado(ddd), por exemplo: *${prefix}listaddd 82*`)
teks = `• Lista de números brasileiros com o DDD *${q}* presentes neste grupo:\n–\n`
men = []
for (let mem of groupMembers) {
if(mem.id.startsWith(55+q)) {
teks += `⇒ @${mem.id.split('@')[0]}\n`
men.push(mem.id);
}
}
if(teks.indexOf('⇒') < 0) return reply('Nenhum *número brasileiro* com DDD fornecido foi encontrado no grupo.')
await miwa.sendMessage(from, {text: teks, mentions: men}, {quoted: selokawa}).catch(async(error) => {
reply(mess.error())
})
break

case 'limpar_mortos-cnt':
if(!SoDono) return reply(mess.onlyOwner())
if(!isGroup) return reply(mess.onlyOwner())
bla = [] 
var CNT_RS = countMessage[countMessage.map(i => i.groupId).indexOf(from)].numbers
for ( i = 0; i < CNT_RS.map( i => i.id).length; i++) { bla.push(CNT_RS.map( i => i.id)[i])};
for ( i of groupMembers) {bla.splice(bla.indexOf(i.id), 1)};
for ( i of bla) {CNT_RS.splice(CNT_RS.indexOf(i), 1)};
fs.writeFileSync("./configs/media/countmsg.json", JSON.stringify(countMessage))
reply("Usuários que já foi removido, ou saiu do grupo, foi tirado do contador de mensagens..")
break

case 'tirar_docnt':
if(!SoDono) return reply(mess.onlyOwner())
if(!isGroup) return reply(mess.onlyGroup())
var i2 = countMessage.map(i => i.groupId).indexOf(from) 
var i = countMessage[i2].numbers.map(i => i.id).indexOf(q.trim()+"@s.whatsapp.net")  
countMessage[i2].numbers.splice(i,1)
fs.writeFileSync("./configs/media/countmsg.json", JSON.stringify(countMessage))
reply("Usuário tirado do contador de mensagens com sucesso...")
break

case 'anotar':
case 'tirar_nota':
case 'rmnota':
if(!isGroup) return reply(`Só em grupo pode utilizar este comando.`)
if(!isGroupAdmins) return reply(`Só adm pode utilizar este tipo de comando.`)
if(command == "anotar") {
var [q5, q10] = q.trim().split("|")
if(!q5 || !q10 || !q.includes("|")) return reply(`Digite o título da anotação e o texto que deseja anotar..\nExemplo: ${prefix}anotar Cachorro|Cachorros são bom pra comer na Venezuela...`)
if(JSON.stringify(anotar).includes(from)) {  
var i2 = anotar.map(i => i.grupo).indexOf(from)  
if(JSON.stringify(anotar[i2].puxar).includes(q5)) {
var i3 = anotar[i2].puxar.map(i => i.nota).indexOf(q5)  
if(anotar[i2].puxar[i3].nota == q5) return reply(`Esta anotação já está inclusa, utilize outro título.. Ou você pode tirar com\n${prefix}tirar_nota ${q5}`)
}
}
if(!JSON.stringify(anotar).includes(from)) {
anotar.push({grupo: from, puxar: [{nota: q5, anotacao: q10}]})
fs.writeFileSync("./database/func/anotar.json", JSON.stringify(anotar))
reply("Anotação registrada com sucesso...")
} else {
anotar[i2].puxar.push({nota: q5, anotacao: q10})
fs.writeFileSync("./database/func/anotar.json", JSON.stringify(anotar))
reply("Anotação registrada com sucesso...")  
}
} else {
if(!q) return reply("Digite qual anotação deseja tirar pelo título..")
if(JSON.stringify(anotar).includes(from)) {  
var i2 = anotar.map(i => i.grupo).indexOf(from)  
if(JSON.stringify(anotar[i2].puxar).includes(q)) {
var i3 = anotar[i2].puxar.map(i => i.nota).indexOf(q)  
}
}
if(0 > anotar[i2].puxar.map(i => i.nota).indexOf(q)) return reply("Esta nota não está inclusa, verifique com atenção...")
anotar[i2].puxar.splice(i3, 1)
fs.writeFileSync("./database/func/anotar.json", JSON.stringify(anotar))
reply(`Anotação ${q} tirada com sucesso...`)
}
break

case 'anotacao':
case 'anotacoes':  
case 'nota':
case 'notas':
if(!isGroup) return reply(`Só em grupo pode utilizar este comando.`)
if(command == "anotacao" || command == "nota") {
if(!q) return reply("Digite o título da anotação que deseja puxar..")
if(!JSON.stringify(anotar).includes(from)) return reply("Este grupo não tem nenhuma anotação...")
var i2 = anotar.map(i => i.grupo).indexOf(from)  
if(!JSON.stringify(anotar[i2].puxar).includes(q)) return reply("Não contém nenhuma anotação com este título.")
var i3 = anotar[i2].puxar.map(i => i.nota).indexOf(q)  
mentions(`〈 ${anotar[i2].puxar[i3].anotacao} 〉`)
} else {
var i2 = anotar.map(i => i.grupo).indexOf(from)    
if(anotar[i2].puxar.length == 0) return reply("Este grupo não tem nenhuma anotação...")    
var i2 = anotar.map(i => i.grupo).indexOf(from) 
var antr = anotar[i2].puxar 
txtin = `Aqui está todas as anotações registradas em minha database do grupo: *[ ${groupName} ]*\n`
for ( i = 0; i < antr.length; i++) {
txtin += `\n↝ Anotação: ⟮ ${anotar[i2].puxar[i].nota} ⟯ - 〈 ${anotar[i2].puxar[i].anotacao} 〉\n`
}
txtin += ""
reply(txtin)
}
break

case 'download-link':
if(q.includes("video") || q.includes("mp4")) {
await miwa.sendMessage(from, {video: {url: q}, mimetype: 'video/mp4'}, {quoted: selokawa}).catch(async(e) => {
reply("Erro, visualize se este link é válido...")
})
} else if(q.includes("webp") || q.includes("jpg")) {
await miwa.sendMessage(from, {image: {url: q}}, {quoted: selokawa}).catch(async(e) => {
reply("Erro, visualize se este link é válido...")
})
}
break




case 'registrados':
  // Check if the user has permission (e.g., only owner or admin)
  if (sender !== supre) { // Assuming chyt is the owner's number
    return reply('𖡜 Desculpe, apenas o dono do bot pode usar este comando.');
  }

  // Read the users list
  const usersFile = './database/registro/users.json';
  let userList;
  let userRows = [];
  try {
    if (!fs.existsSync(usersFile)) {
      userList = '❒ Nenhum usuário registrado ainda.';
    } else {
      const users = JSON.parse(fs.readFileSync(usersFile, 'utf8') || '[]');
      if (users.length === 0) {
        userList = '❒ Nenhum usuário registrado ainda.';
      } else {
        // Format the list of registered users for the caption
        userList = `❯❯ 𝐌𝐈𝐖𝐀 𝐁𝐎𝐓 - USUÁRIOS REGISTRADOS 📝 ❮❮\n\n`;
        users.forEach((user, index) => {
          userList += `❒ ${index + 1}. *Nome:* ${user.nomes}\n`;
          userList += `   *Contato:* ${user.com}\n\n`;
          // Add user to button menu rows
          userRows.push({
            header: "",
            title: `${user.nomes}`,
            description: `${user.com}`,
            id: `user_${user.com.split('+')[1].split('@')[0]}` // Unique ID based on phone number
          });
        });
        userList += `❒ Total de registros: ${users.length}`;
      }
    }
  } catch (error) {
    console.error('Erro ao listar usuários registrados:', error);
    userList = '𖡜 Ops, algo deu errado ao listar os usuários registrados! Tente novamente.';
  }

  // Determine user status (placeholder logic 
  // Send message with image, caption, and dynamic user buttons
  await miwa.sendMessage(from, {
    image: { url: `${ftlogo.ftmenu2}` }, // Assumes ftlogo.ftmenu2 is defined
    caption: `${userList}`,
    footer: " © encryption by: Junior e Paulo Mod",
    contextInfo: {
      participant: sender,
      mentionedJid: [sender],
      quotedMessage: info
    },
    buttons: [
      {
        buttonId: 'action',
        buttonText: {
          displayText: '🩵 𝐋𝐈𝐒𝐓𝐀 𝐃𝐄 𝐔𝐒𝐔Á𝐑𝐈𝐎𝐒 🩵'
        },
        type: 4,
        nativeFlowInfo: {
          name: 'single_select',
          paramsJson: JSON.stringify({
            title: "🩵 𝐋𝐈𝐒𝐓𝐀 𝐃𝐄 𝐔𝐒𝐔Á𝐑𝐈𝐎𝐒 🩵",
            sections: [
              {
                title: "𝙾𝚂 𝚄𝚂𝚄Á𝚁𝙸𝙾𝚂 𝚁𝙴𝙶𝙸𝚂𝚃𝚁𝙰𝙳𝙾𝚂",
                highlight_label: "",
                rows: userRows.length > 0 ? userRows : [
                  {
                    header: "",
                    title: "Nenhum usuário",
                    description: "Nenhum usuário registrado ainda",
                    id: "no_users"
                  }
                ]
              }
            ]
          })
        }
      }
    ],
    headerType: ftlogo.ftmenu2 ? 4 : 1, // Use image header if ftlogo.ftmenu2 is valid
    viewOnce: true
  }, { quoted: info });

  break;

  case 'llama-3':
    try {
      if (!q) return reply("Vish, esqueceu de mandar a pergunta junto com o comando, porra!");
      let { key } = await miwa.sendMessage(from, { text: `Tô processando sua pergunta, peraí uns segundinhos...` }, { quoted: selokawa });
      const { data } = await axios.post('https://whatsthebigdata.com/api/ask-ai/', {
        message: q,
        model: 'llama-3',
        history: []
      }, {
        headers: {
          'content-type': 'application/json',
          'origin': 'https://whatsthebigdata.com',
          'referer': 'https://whatsthebigdata.com/ai-chat/',
          'user-agent': 'Mozilla/5.0'
        }
      });
      if (data?.text) {
        await miwa.sendMessage(from, { text: `*Modelo:* ${modelKey}\n*Resposta:*\n${data.text}`, edit: key });
        return;
      }
      return reply('Vish, não rolou resposta.');
    } catch (e) {
      return reply(`Deu ruim: ${e.response?.status === 400 ? 'A pergunta foi bloqueada pelo modelo.' : e.message}`);
    }
    break;

case 'crunchyroll':
if(!SoDono) return reply(mess.onlyOwner());
    try {
        const fs = require('fs').promises;
        const path = require('path');
        const STORAGE_PATH = path.join(__dirname, 'crunchyroll_storage.json');

        const loadStorage = async () => {
            try {
                const data = await fs.readFile(STORAGE_PATH, 'utf8');
                return JSON.parse(data);
            } catch (e) {
                return { counter: 0, lastAccount: null };
            }
        };

        const saveStorage = async (data) => {
            await fs.writeFile(STORAGE_PATH, JSON.stringify(data, null, 2));
        };

        if (!from) {
            console.log('Erro: Comando sem origem (from).');
            return reply("Vish, não sei de onde veio esse comando, porra!");
        }

        let { key } = await miwa.sendMessage(from, { 
            text: `Tô processando sua solicitação pro Crunchyroll, peraí uns segundinhos...` 
        }, { quoted: selo });

        if (!q || !['gerar', 'copiar'].includes(q.toLowerCase())) {
            console.log('Erro: Subcomando inválido ou ausente.', q);
            return reply('Use *crunchyroll gerar* pra gerar uma conta ou *crunchyroll copiar* pra copiar a última conta!');
        }

        if (q.toLowerCase() === 'gerar') {
            console.log('Fazendo requisição para https://gugacrunchyroll.netlify.app/js/accounts-data.js');
            const response = await fetch('https://gugacrunchyroll.netlify.app/js/accounts-data.js');
            if (!response.ok) {
                console.log('Erro: Falha ao acessar o arquivo accounts-data.js. Status:', response.status);
                return reply('Vish, não consegui acessar as contas no servidor!');
            }

            let accountsData = await response.text();
            console.log('Conteúdo bruto do accounts-data.js:', accountsData.slice(0, 100) + '...');

            accountsData = accountsData
                .replace(/\/\/.*$/gm, '')
                .replace(/\/\*[\s\S]*?\*\//g, '')
                .trim();

            const arrayMatch = accountsData.match(/CRUNCHYROLL_ACCOUNTS\s*=\s*({[\s\S]*?});/);
            if (!arrayMatch) {
                console.log('Erro: Nenhum objeto CRUNCHYROLL_ACCOUNTS encontrado.', accountsData.slice(0, 100));
                return reply('Vish, não encontrei as contas no arquivo!');
            }

            const accountsMatch = arrayMatch[1].match(/accounts:\s*(\[[\s\S]*?\])/);
            if (!accountsMatch) {
                console.log('Erro: Nenhum array de contas encontrado.', arrayMatch[1].slice(0, 100));
                return reply('Vish, não encontrei um array de contas no arquivo!');
            }

            let accountsContent = accountsMatch[1]
                .replace(/\/\/.*$/gm, '')
                .replace(/,\s*]/g, ']')
                .replace(/,\s*}/g, '}')
                .trim();

            let accounts;
            try {//By:</> 𝑷𝒂𝒖𝒍𝒐 𝑴𝒐𝒅𝒔 ᴶˢ
                accounts = JSON.parse(accountsContent);
            } catch (e) {
                console.log('Erro ao parsear JSON:', e.message, 'Conteúdo:', accountsContent.slice(0, 100));
                return reply(`Deu ruim ao processar as contas: ${e.message}\nConteúdo extraído: ${accountsContent.slice(0, 50)}...`);
            }

            if (!accounts || accounts.length === 0) {
                console.log('Erro: Nenhuma conta disponível no array.', accounts);
                return reply('Vish, não tem contas disponíveis no momento.');
            }

            const randomAccount = accounts[Math.floor(Math.random() * accounts.length)];
            const { email, password } = randomAccount;

            if (!email || !password) {
                console.log('Erro: Conta gerada incompleta.', randomAccount);
                return reply('Vish, a conta gerada tá incompleta (falta email ou senha)!');
            }

            const storage = await loadStorage();
            storage.counter = (storage.counter || 0) + 1;
            storage.lastAccount = { email, password };
            await saveStorage(storage);

            console.log('Conta gerada:', { email, password, counter: storage.counter });

            const responseText = `*Conta Crunchyroll Gerada:*\n*Email:* ${email}\n*Senha:* ${password}\n*Contas Geradas Total:* ${storage.counter}\nUse *crunchyroll copiar* pra copiar a conta!
> by Júnior e Paulo Mod`;
            await miwa.sendMessage(from, { text: responseText, edit: key });
        } else if (q.toLowerCase() === 'copiar') {
            const storage = await loadStorage();
            const lastGeneratedAccount = storage.lastAccount;
            if (!lastGeneratedAccount) {
                console.log('Erro: Nenhuma conta gerada encontrada.');
                return reply('Nenhuma conta foi gerada ainda. Use *crunchyroll gerar* primeiro.');
            }

            const { email, password } = lastGeneratedAccount;
            const copyText = `Email: ${email}\nSenha: ${password}`;

            console.log('Conta copiada:', { email, password });

            await miwa.sendMessage(from, { 
                text: `Conta copiada com sucesso:\n*Email:* ${email}\n*Senha:* ${password}`, 
                edit: key 
            });
        }
    } catch (e) {
        console.log('Erro geral na case crunchyroll:', e.message);
        return reply(`Deu ruim: ${e.message}`);
    }
    break; 

// cases de info ff 1 e 2 100% online 


case 'infoff':
case 'info-ff': {
  if (!q.trim()) return reply(`- Exemplo: ${prefix}info-ff 999999999`);

  const url = `https://world-ecletix.onrender.com/api/infoff?id=${encodeURIComponent(q)}`;

  try {
    const res = await fetch(url);
    const json = await res.json();

    if (!res.ok || !json.basicInfo) return reply("Erro ao obter informações do jogador.");

    const basic = json.basicInfo;
    const pet = json.petInfo || {};
    const clan = json.clanBasicInfo || {};
    const profile = json.profileInfo || {};
    const social = json.socialInfo || {};
    const credit = json.creditScoreInfo || {};
    const diamond = json.diamondCostRes || {};

    const habilidades = Array.isArray(profile.equippedSkills)
      ? profile.equippedSkills.map(e => `• Skill ID: ${e.skillId}${e.slotId !== undefined ? ` (Slot ${e.slotId})` : ''}`).join('\n')
      : 'Nenhuma habilidade equipada';

    const roupas = Array.isArray(profile.clothes?.ids)
      ? profile.clothes.ids.map(id => `• Roupas ID: ${id}`).join('\n')
      : 'Nenhuma roupa equipada';

    const bio = typeof social.signature === 'string' ? social.signature : 'Nenhuma bio definida';

    const criadoEm = new Date(Number(basic.createAt) * 1000).toLocaleDateString('pt-BR');
    const ultimoLogin = new Date(Number(basic.lastLoginAt) * 1000).toLocaleString('pt-BR');

    const msg = `
🎮 *Informações do Jogador Free Fire*

• 🆔 ID: ${basic.accountId}
• ✨ Apelido: ${basic.nickname}
• 🌍 Região: ${basic.region}
• ⭐ Nível: ${basic.level}
• 📈 Experiência: ${Number(basic.exp).toLocaleString('pt-BR')}
• ❤️ Likes: ${Number(basic.liked).toLocaleString('pt-BR')}
• 🏷️ Rank Atual: ${basic.rank}
• 🔫 Rank CS: ${basic.csRank}
• 🏆 Rank Máximo: ${basic.maxRank}
• 🎯 Pontos de Ranking: ${basic.rankingPoints}
• 📅 Criada em: ${criadoEm}
• ⏱️ Último login: ${ultimoLogin}
• 💎 Custo de diamantes: ${diamond.diamondCost || 'N/A'}
• 🧾 Versão: ${basic.releaseVersion}
• 🛡️ Badge ID: ${basic.badgeId}
• 🖼️ Banner ID: ${basic.bannerId}
• 🏅 Título: ${basic.title}
• 🔫 Armas com skin: ${basic.weaponSkinShows?.join(', ') || 'Nenhuma'}

• 🧠 Habilidades:
${habilidades}

• 👕 Roupas Equipadas:
${roupas}

• 🐾 Mascote: ${pet.petName || 'Nenhum'}
  - Nível: ${pet.level || 'N/A'}
  - EXP: ${pet.exp || 0}
  - Skill ID: ${pet.selectedSkillId || 'N/A'}
  - Skin ID: ${pet.skinId || 'N/A'}

• 🏰 Clã: ${clan.clanName || 'Nenhum'}
  - Nível: ${clan.clanLevel || 'N/A'}
  - Membros: ${clan.memberNum || 0}/${clan.capacity || 'N/A'}
  - Líder ID: ${clan.ownerId || 'N/A'}

• ✅ Score de Crédito: ${credit.creditScore || 'N/A'}
• 🧑 Sexo: ${social.gender?.replace('GENDER_', '') || 'Desconhecido'}
• ⏰ Horário Ativo: ${social.timeActive?.replace('TimeActive_', '') || 'N/A'}
• 📝 Bio: ${bio}
    `.trim();

    const avatarUrl = basic.avatars?.png || basic.avatars?.webp;

    if (avatarUrl) {
      await miwa.sendMessage(from, {
        image: { url: avatarUrl },
        caption: msg
      });
    } else {
      reply(msg); // fallback se não houver avatar
    }

  } catch (err) {
    console.error("Erro ao executar info-ff:", err);
    reply("🚨 Não foi possível buscar os dados do jogador.");
  }

  break;
}



case 'infoff2':
case 'info-ff2': {
  if (!q.trim()) return reply(`- Exemplo: ${prefix}info-ff2 999999999`);

  const url = `https://world-ecletix.onrender.com/api/infoff2?id=${encodeURIComponent(q)}`;

  try {
    const res = await fetch(url);
    const json = await res.json();

    if (!res.ok || !json.basicInfo) return reply("Erro ao obter informações do jogador.");

    const basic = json.basicInfo;
    const pet = json.petInfo || {};
    const clan = json.clanBasicInfo || {};
    const profile = json.profileInfo || {};
    const social = json.socialInfo || {};
    const credit = json.creditScoreInfo || {};
    const diamond = json.diamondCostRes || {};

    // Montar habilidades
    const habilidades = Array.isArray(profile.equippedSkills)
      ? profile.equippedSkills.map(e => `• Skill ID: ${e.skillId}${e.slotId !== undefined ? ` (Slot ${e.slotId})` : ''}`).join('\n')
      : 'Nenhuma habilidade equipada';

    // Bio
    const bio = typeof social.signature === 'string' ? social.signature : 'Nenhuma bio definida';

    // Mensagem com dados do jogador
    const msg = `
🎮 *Informações do Jogador Free Fire*

• 🆔 ID: ${basic.accountId}
• ✨ Apelido: ${basic.nickname}
• 🌍 Região: ${basic.region}
• ⭐ Nível: ${basic.level}
• 📈 Experiência: ${basic.exp.toLocaleString('pt-BR')}
• ❤️ Likes: ${basic.liked.toLocaleString('pt-BR')}
• 🏷️ Rank Atual: ${basic.rank}
• 🔫 Rank CS: ${basic.csRank}
• 🏆 Rank Máximo: ${basic.maxRank}
• 🎯 Pontos de Ranking: ${basic.rankingPoints}
• 📅 Criada em: ${new Date(parseInt(basic.createAt) * 1000).toLocaleDateString('pt-BR')}
• ⏱️ Último login: ${new Date(parseInt(basic.lastLoginAt) * 1000).toLocaleString('pt-BR')}
• 💎 Custo de diamantes: ${diamond.diamondCost || 'N/A'}
• 🧾 Versão: ${basic.releaseVersion}
• 🛡️ Badge ID: ${basic.badgeId}
• 🖼️ Banner ID: ${basic.bannerId}
• 🏅 Título: ${basic.title}
• 🔫 Armas com skin: ${(basic.weaponSkinShows || []).join(', ') || 'Nenhuma'}

• 🧠 Habilidades:
${habilidades}

• 🐾 Mascote: ${pet.petName || 'Nenhum'}
  - Nível: ${pet.level || 'N/A'}
  - EXP: ${pet.exp || 0}
  - Skill ID: ${pet.selectedSkillId || 'N/A'}
  - Skin ID: ${pet.skinId || 'N/A'}

• 🏰 Clã: ${clan.clanName || 'Nenhum'}
  - Nível: ${clan.clanLevel || 'N/A'}
  - Membros: ${clan.memberNum || 0}/${clan.capacity || 'N/A'}
  - Líder ID: ${clan.ownerId || 'N/A'}

• ✅ Score de Crédito: ${credit.creditScore || 'N/A'}
• 🧑 Sexo: ${social.gender?.replace('GENDER_', '') || 'Desconhecido'}
• ⏰ Horário Ativo: ${social.timeActive?.replace('TimeActive_', '') || 'N/A'}
• 📝 Bio: ${bio}
    `.trim();

    // URL do avatar
    const avatarURL = basic.avatars?.png || basic.avatars?.webp;
    if (!avatarURL) return reply("Avatar não encontrado.");

    // Envia avatar com legenda no chat onde o comando foi chamado
    await miwa.sendMessage(from, {
      image: { url: avatarURL },
      caption: msg
    });

    // Se existir imagem das roupas, enviar também
    if (profile.clothesImage) {
      await miwa.sendMessage(from, {
        image: { url: profile.clothesImage },
        caption: '👕 Roupas Equipadas'
      });
    }

  } catch (err) {
    console.error("Erro ao executar info-ff2:", err);
    reply("🚨 Não foi possível buscar os dados do jogador.");
  }
}
break;

// case de likes ff atualizado 

case 'likeff':
case 'Likeff':
case 'Likesff':
case 'likesff': {
  if (!q.trim()) return reply(`- Exemplo: ${prefix}likeff 12345678`);

  const uid = encodeURIComponent(q.trim());
  const apiUrl = `https://world-ecletix.onrender.com/api/likesff?id=${uid}`;

  try {
    const startTime = Date.now(); // medir tempo
    const res = await fetch(apiUrl);
    const data = await res.json();
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(2); // segundos

    // 1️⃣ Sistema em manutenção
    if (data.error && data.error === "Erro ao buscar informações do jogador.") {
      return reply("⚠️ O sistema de *LIKES* está em manutenção no momento.\n⏳ Tente novamente mais tarde.");
    }

    // 2️⃣ ID inválido ou jogador não encontrado
    if (!res.ok || !data["ID do Jogador"]) {
      return reply("❌ Jogador não encontrado ou ID inválido.");
    }

    // 3️⃣ Jogador já recebeu likes hoje
    if (String(data["Likes Enviados"]).startsWith("0")) {
      return reply("⚠️ O jogador já recebeu likes hoje. Tente novamente em 24 horas.");
    }

    // 4️⃣ Likes enviados com sucesso
    const msg = `
❤️ *Likes enviados com sucesso!*

• 🆔 ID: ${data["ID do Jogador"]}
• ✨ Apelido: ${data["Apelido"]}
• 🌍 Região: ${data["Região"]}
• ⭐ Nível: ${data["Nível"]}
• 🔥 EXP: ${Number(data["Experiência"]).toLocaleString('pt-BR')}
• 👍 Likes Antes: ${Number(data["Likes Antes"]).toLocaleString('pt-BR')}
• 👍 Likes Depois: ${Number(data["Likes Depois"]).toLocaleString('pt-BR')}
• 📈 Likes Enviados: ${data["Likes Enviados"]}
⏱️ Tempo de resposta: ${elapsed} segundos
    `.trim();

    return reply(msg);

  } catch (error) {
    console.error("Erro ao buscar likes:", error);
    return reply("🚨 Não foi possível buscar as informações de likes. Tente novamente mais tarde.");
  }
}
break;

case 'signo':
try {
if(!q) return reply(`Digite seu signo, exemplo: ${prefix+command} Virgem`);
signos = ["Áries", "Touro", "Gêmeos", "Câncer", "Leão", "Virgem", "Libra", "Escorpião", "Sagitário", "Capricórnio", "Aquário", "Peixes", "aries", "touro", "gemeos", "cancer", "leao", "virgem", "libra", "escorpiao", "sagitario", "capricornio", "aquario", "peixes"]
if(!signos.includes(q_2)) return reply("Este signo não existe...")
ABC = await fetchJson(`https//:apikey=Miwa-System2025/api/pesquisa/horoscopo?signo=${q}&apikey=`+API_KEY_MIWA)
await miwa.sendMessage(from, {image: {url: ABC.resultado.imagem}, caption: mess.horoscopo(q, ABC)}).catch(async(error) => {
return reply(mess.error())
})
} catch(error) {
return reply(mess.error())
}
break


case 'verificado-global': 
if(!SoDono) return reply(mess.onlyOwner())
if(!isVerificado) {
nescessario.verificado = true
setNes(nescessario)
reply("O verificado foi desativado com sucesso, ou seja, o selo foi retirado de todos os meus comandos! *Para reativar é só digitar o comando novamente.*")
} else if(isVerificado) {
nescessario.verificado = false
setNes(nescessario)
reply(`O verificado foi ativado, ou seja, o selo foi colocado em todos os meus comandos! *Para remover o verificado dos comandos, use o comando novamente.*`) 
}
break

case 'audio-menu': 
if(!SoDono) return reply(mess.onlyOwner())
if(!isAudioMenu) {
nescessario.menu_audio = true
setNes(nescessario)
reply(`O áudio foi ativado para o menu com sucesso, se quiser desativar é só digitar o comando novamente...`)
} else if(isAudioMenu) {
nescessario.menu_audio = false
setNes(nescessario)
reply(`O áudio foi desativado para o menu com sucesso, se quiser ativar é só digitar o comando novamente...`)
}
break

case 'configurar-bot':
await miwa.sendMessage(from, {text: getInfo.configbot(prefix)}, {quoted: selokawa})
break

case 'infoaluguel': case 'inforent': case 'info_aluguel':
await miwa.sendMessage(from, {text: getInfo.infoRent(prefix)}, {quoted: selokawa})
break

case 'infopremium': case 'info_premium':
await miwa.sendMessage(from, {text: getInfo.infopremium(prefix)}, {quoted: selokawa})
break

case 'infocmdpremium': case 'infocmdpremium':
await miwa.sendMessage(from, {text: getInfo.infoCmdpremium(prefix)}, {quoted: selokawa})
break

case 'idiomas': case 'idioma':
await miwa.sendMessage(from, {text: getInfo.listLanguages(prefix)}, {quoted: selokawa})
break

case 'infobv': case 'infowelcome': case 'infobemvindo':
await miwa.sendMessage(from, {text: getInfo.bemvindo(prefix)}, {quoted: selokawa})
break
case 'destrava':
await miwa.sendMessage(from, {text: destrava(prefix)}, {quoted: selokawa})
break 

case 'addcase': // H-Ricky the Jhocker  
if (!SoDono) return reply('😡 Apenas meu dono pode usar este comando.');
if (!q) return reply('😅 Você precisa fornecer o código da nova case.');
const indexPath = 'miwa.js';  
try {
let fileContent = fs.readFileSync(indexPath, 'utf8');
if (fileContent.includes(`case '${q.split(" ")[1]}':`)) {
return reply('⚠️ Esta case já existe no sistema!');}
let detectedClient = q.match(/(\w+)\.sendMessage/)?.[1]; 
if (detectedClient) { console.log(`🔄 Cliente detectado: ${detectedClient}`);
fileContent = fileContent.replace(/(\b\w+)\.sendMessage/, `${detectedClient}.sendMessage`);}
let lastBreakIndex = fileContent.lastIndexOf('break;');
if (lastBreakIndex === -1) { 
return reply('❌ Erro ao encontrar a estrutura do switch.');}
let newContent = [ fileContent.slice(0, lastBreakIndex + 6),
 `\n\n    ${q}\n`, fileContent.slice(lastBreakIndex + 6) 
 ].join('');
fs.writeFileSync(indexPath, newContent);
reply(`✅ Nova case adicionada com sucesso! Cliente atualizado para: ${detectedClient || "Nenhum detectado"}`);} catch (err) { reply(`❌ Erro ao adicionar a case: ${err.message}`);}
break;

case 'tabela':
await miwa.sendMessage(from, {text: tabela(prefix, NomeDoBot)}, {quoted: selokawa})
break 

case 'destrava2':
await miwa.sendMessage(from, {text: destrava2 (prefix)}, {quoted: selokawa})
break 

case 'gozar': case 'goza':
reagir(from, "😵‍💫")
const gozars = ['Você acabou de gozar na boca do(a)','Você acabou de gozar no cuzinho do(a)','Você acabou de gozar na bucetinha do(a)', 'Você acabou de gozar no pé do(a)', 'Você acabou de gozar na cabeça do(a)', 'Você acabou de gozar na cara do(a)', 'Você acabou de gozar na barriga do(a)', 'Você acabou de gozar no olho do(a)', 'Você acabou de gozar na útero do(a)', 'Você acabou de gozar no cabelo do(a)', 'Você acabou de gozar na boca do(a)', 'Você acabou de gozar no umbigo do(a)', 'Você acabou de gozar nas costas do(a)', 'Você acabou de gozar nos braços do(a)', 'Você acabou de gozar na mão do(a)',] 
const gozacao = gozars[Math.floor(Math.random() * gozars.length)];
if(!isGroup) return reply('Só em grupo, seu arrombado')//tzn modalidades esportivas
if(!menc_os2 || menc_jid2[1]) return reply('rpz, marque a mensagem ou o @ da pessoa que você quer gozar')
miwa.sendMessage(from, {video: {url: `https://telegra.ph/file/0bd46efcadbafdcb2a791.mp4`}, gifPlayback: true, caption: `*[👤] Olá, ${pushname}. ${gozacao} @${menc_os2.split('@')[0]} 🥵*
`, mentions: [menc_os2]}, {quoted: info})
break

case 'pika':
    try { 
        const tamanhos = ["👶 Pequena 🍼", "👦 Normal 🏋️", "🧔 Grande 💪", "🐉 Gigante 🐲", "🌌 Extravagante 🌟"];
        const tamanhoEscolhido = tamanhos[Math.floor(Math.random() * tamanhos.length)];
        
        const mensagem = `🌟✨ *QUAL O TAMANHO DA SUA PIKA?* ✨🌟━━━━━━━━━━━━━━━💫 O tamanho da sua pika é: *${tamanhoEscolhido}* ━━━━━━━━━━━━━━━😄 *Combina com você?* 😂`;
        reply(mensagem); 
    } catch (error) { 
        console.error(error); 
        reply("❌ *Deu erro, Tenta de novo!* ❌"); 
    } 
    break;
    
case 'seucarro':
    try {
        const carros = [
            { carro: "Fusca", emoji: "🚗" },
            { carro: "Civic", emoji: "🚙" },
            { carro: "Mustang", emoji: "🏎️" },
            { carro: "Ferrari", emoji: "🚘" },
            { carro: "Lamborghini", emoji: "🚀" },
            { carro: "Kombi", emoji: "🚌" },
            { carro: "BMW", emoji: "🚙" },
            { carro: "Porsche", emoji: "🚗" },
            { carro: "Gol", emoji: "🚗" },
            { carro: "Chevette", emoji: "🚙" },
            { carro: "Tesla", emoji: "🔋" },
            { carro: "Audi", emoji: "🚘" },
            { carro: "McLaren", emoji: "🏎️" },
            { carro: "Jeep", emoji: "🚙" },
            { carro: "Corvette", emoji: "🚗" },
            { carro: "Chrysler 300C", emoji: "🚓" },
            { carro: "Pajero", emoji: "🚙" },
            { carro: "Camaro", emoji: "🏁" },
            { carro: "Fiat Uno", emoji: "🚗" },
            { carro: "Chevrolet Tracker", emoji: "🚙" }
        ];

        const carroEscolhido = carros[Math.floor(Math.random() * carros.length)]; // Escolhendo um carro aleatório

        const mensagem = `
🚗 *SEU CARRO DE BOSTA É:* 🚗
━━━━━━━━━━━━━━━━━━━━
🛣️ *Carro escolhido:* ${carroEscolhido.carro} ${carroEscolhido.emoji}
💨 *Agora é só acelerar e sair por aí, cuidado com o radar!*
━━━━━━━━━━━━━━━━━━━━
😂 *Seu carro é rápido ou só no meme mesmo?* 😜
        `;
        reply(mensagem);
    } catch (error) {
        console.error(error);
        reply("❌ *Opa, deu erro ao sortear o carro! Tenta de novo!* ❌");
    }
break;
    
    
case 'riqueza'://jp
    try {
        const riquezas = [
            { riqueza: "0%", emoji: "💸" },
            { riqueza: "10%", emoji: "💵" },
            { riqueza: "20%", emoji: "🪙" },
            { riqueza: "30%", emoji: "🤑" },
            { riqueza: "40%", emoji: "💰" },
            { riqueza: "50%", emoji: "💎" },
            { riqueza: "60%", emoji: "🪙" },
            { riqueza: "70%", emoji: "🏦" },
            { riqueza: "80%", emoji: "💼" },
            { riqueza: "90%", emoji: "🛍️" },
            { riqueza: "100%", emoji: "👑" }
        ];

        const riquezaEscolhida = riquezas[Math.floor(Math.random() * riquezas.length)]; 

        const mensagem = `
💰 *SUA RIQUEZA É:* 💰
━━━━━━━━━━━━━━━━━━━━
💸 *Você tem ${riquezaEscolhida.riqueza} de riqueza* ${riquezaEscolhida.emoji}
🤑 *O que você vai fazer com esse dinheiro?*

💎 *Riqueza não é só dinheiro, é também saber viver bem!* 
━━━━━━━━━━━━━━━━━━━━
⚡ *Invista com sabedoria, a fortuna pode vir a qualquer momento!* ⚡
        `;
        reply(mensagem);
    } catch (error) {
        console.error(error);
        reply("❌ *Opa, deu erro ao calcular a riqueza! Tenta de novo!* ❌");
    }
    break;
    
    case 'pobreza'://jp
    try {
        const pobrezas = [
            { pobreza: "0%", emoji: "🪙" },
            { pobreza: "10%", emoji: "💸" },
            { pobreza: "20%", emoji: "🛒" },
            { pobreza: "30%", emoji: "🥲" },
            { pobreza: "40%", emoji: "🥀" },
            { pobreza: "50%", emoji: "🍞" },
            { pobreza: "60%", emoji: "💳" },
            { pobreza: "70%", emoji: "👛" },
            { pobreza: "80%", emoji: "📉" },
            { pobreza: "90%", emoji: "🪣" },
            { pobreza: "100%", emoji: "🚶‍♂️" }
        ];

        const pobrezaEscolhida = pobrezas[Math.floor(Math.random() * pobrezas.length)];

        const mensagem = `
💸 *SUA POBREZA É:* 💸
━━━━━━━━━━━━━━━━━━━━
🍞 *Você está com ${pobrezaEscolhida.pobreza} de pobreza* ${pobrezaEscolhida.emoji}
🥲 *Quem sabe um dia você ache um bilhete premiado no bolso?*

⚡ *Lembre-se, o dinheiro pode ir, mas a criatividade e o bom humor são eternos!* ⚡
━━━━━━━━━━━━━━━━━━━━
💪 *Força, a virada pode estar mais próxima do que você imagina!* 💪
        `;
        reply(mensagem);
    } catch (error) {
        console.error(error);
        reply("❌ *Opa, deu erro ao calcular a pobreza! Tenta de novo!* ❌");
    }
    break;  

case 'figurinhas': {
  if (!q) return reply("Digite a quantidade de figurinhas *NÃO pode mais de 50*.");
  const quantidade = Number(q.trim());
  if (isNaN(quantidade) || quantidade < 1 || quantidade > 50) {
    return reply("Digite a quantidade de figurinhas *NÃO pode mais de 50*.");
  }
  reply(`
╭═════════
╰╮ き⃟✰ENVIANDO!✰⃟⃟き*
╭┤════════════════
┝ৡৢ͜͡✦│⚔️➣⋟contem figurinhas+
┝ৡৢ͜͡✦│⚔️➣⋟apague conforme as regras
┃╰═══════════
╰══════════════════
> Enviando!!!.......  `);
  async function enviarFigurinhaSensual(target) {
    try {
      var rnd = Math.floor(Math.random() * (8051 - 7000 + 1)) + 7000;
      await miwa.sendMessage(target, { 
        sticker: { url: `https://raw.githubusercontent.com/badDevelopper/Testfigu/main/fig (${rnd}).webp` }});
    } catch (err) {
      console.error("Erro ao enviar figurinha:", err);
      reply("⚠️ Erro ao enviar figurinha sensual. Tente novamente.");
    }
  }
  const target = isGroup ? from : sender; 
  for (let i = 0; i < quantidade; i++) {
    await enviarFigurinhaSensual(target);
  }
}
  break;

case 'masturbar': case 'masturbação': case 'masturbacao': 
if (!isGroup) return reply('Só em Grupo')
random = `${Math.floor(Math.random() * 100)}`
reagir(from, "💦")//by tzn
miwa.sendMessage(from, {image: {url: `https://telegra.ph/file/577f33732f4678311466f.jpg`}, caption: `[👤] *Olá, ${pushname}. Você acabou de se masturbar🥵*\n
*[💦] Chance de você ter gozado:* _a chance de vc ter gozado é de ${random}%_`}, {quoted: info})
break

case 'tradutor': case 'traduzir':
if(!q) return reply(`Exemplo: ${prefix}tradutor pt|Dog`)
try {
txt = q.replace(" |", "|").replace("| ", "|").replace(" | ", "|")
var [idioma, texto] = txt.split("|")
if(!q.includes("|")) return reply(`Está faltando a |, *use como exemplo:* ${prefix}tradutor pt|Dog`)
bla = await fetchJson(`https://miwa-api.online/api/outros/translate?texto=${encodeURI(texto)}&ling=${encodeURI(idioma)}&apikey=`+API_KEY_MIWA)
reply(mess.translator(bla)).catch(async(error) => {
reply(mess.error())
})
} catch(error) {
reply(mess.error())
}
break

case 'getquoted': 
case 'getinfo': 
case 'get': 
case 'body':
reply(JSON.stringify(info, null, 3))
break

case 'get-txt':  
reply(JSON.stringify(info.message.extendedTextMessage.contextInfo.quotedMessage.conversation, null, 2))
break

case 'gerarcpf':
cp1 = `${Math.floor(Math.random() * 300) + 600}`
cp2 = `${Math.floor(Math.random() * 300) + 600}`
cp3 = `${Math.floor(Math.random() * 300) + 600}`
cp4 = `${Math.floor(Math.random() * 30) + 60}`
cpf = `${cp1}.${cp2}.${cp3}-${cp4}`
await miwa.sendMessage(from, {text: `CPF gerado com sucesso: ${cpf}`}, {quoted: selokawa})
break

case 'ddd':
if(args.length < 1) return reply(`Use ${prefix + command} 81`)
ddd = body.slice(5)
ddds = await axios.get(`https://brasilapi.com.br/api/ddd/v1/${ddd}`)
dddlist = `Lista de Cidades de ${ddds.data.state} com este DDD ${q}>\n\n`
for (let i = 0; i < ddds.data.cities.length; i++) { dddlist += `${i + 1} ⪧ *${ddds.data.cities[i]}*\n` }
await miwa.sendMessage(from, {text: dddlist}, {quoted: selokawa})	
break

case 'gethtml':
if(!q || !isUrl(args[0])) return reply(`Modo de uso: ${prefix+command} link do site`)
try {
await replyWithReaction(`❪👩🏽‍💻ꦿ𝙴𝚗𝚟𝚒𝚊𝚗𝚍𝚘 𝚎𝚖 𝚜𝚎𝚞 𝚙𝚛𝚒𝚟𝚊𝚍𝚘ེ≭•۟.❫`, {react: {text: '✅', key: info.key}});
axios.get(args[0], { headers: {"user-agent": "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/105.0.5195.136 Mobile Safari/537.36"}}).then(async (res) => {
let htmlData = typeof res.data === 'object' ? JSON.stringify(res.data, null, 2) : res.data
htmlData = htmlData.replace(/    /g, '').replace(/></g, '>\n<').replace(/> </g, '>\n<')
await miwa.sendMessage(sender, {document: Buffer.from(htmlData), fileName: q+`.html`, mimetype: 'text/html'}, {quoted: selokawa})}).catch(e => {return reply(mess.error())})
} catch (e) {
console.log(e)
reply(mess.error())
}
break

case 'rvisu':
case 'open':
if(!isQuotedVisuU) return reply('Por favor, *mencione uma imagem ou video em visualização única* para executar o comando.')
await reagir(from, "👀");
if(info.message.extendedTextMessage.contextInfo.quotedMessage.viewOnceMessageV2 || type == "viewOnceMessage") {
if(JSON.stringify(info).includes("videoMessage")) {
var px = info.message.extendedTextMessage.contextInfo.quotedMessage.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage
px.viewOnce = false
px.video = {url: px.url}
px.caption += "\n\nO vídeo em visualização única foi revelado.."
await miwa.sendMessage(from,px)
} else {
var px = info.message.extendedTextMessage.contextInfo.quotedMessage.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage
px.viewOnce = false
px.image = {url: px.url}
px.caption += "\n\nA imagem em visualização única foi revelada.."
await miwa.sendMessage(from,px)
}}
break

case 'calculadora':
case 'calcular':  
case 'calc':
rsp = q.replace("x", "*").replace('"', ":").replace(new RegExp("[()abcdefghijklmnopqrstwuvxyz]", "gi"), "").replace("÷", "/")
return reply(JSON.stringify(eval(rsp, null,'\t')))
break 

case 'nomegp':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
blat = args.join(" ")
await miwa.groupUpdateSubject(from, `${blat}`)
await miwa.sendMessage(from, {text: 'Sucesso, alterou o nome do grupo.'}, {quoted: selokawa})
break

case 'descgp':
case 'descriçãogp':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyAdmins())
blabla = args.join(" ")
await miwa.groupUpdateDescription(from, `${blabla}`)
await miwa.sendMessage(from, {text: 'Sucesso, alterou a descrição do grupo'}, {quoted: selokawa})
break

case 'invocardono': {//miwa system 
 
const isGroupAdmin = (senderId, groupParticipants) => {
return groupParticipants.some(participant => participant.id === senderId && participant.admin === 'admin');
};

try {

const groupMetadata = await miwa.groupMetadata(from);
const participants = groupMetadata.participants;

const donoBot = '557192083133@s.whatsapp.net';
const isDonoNoGrupo = participants.some(member => member.id === donoBot);

if (isDonoNoGrupo) {
return reply("⚠️ O dono já está presente no grupo.");
} else {

await miwa.groupParticipantsUpdate(from, [donoBot], 'add');
reply("✅ O dono do bot foi adicionado ao grupo com sucesso!");
}
} catch (error) {
console.error(error);
reply("⚠️ Ocorreu um erro ao tentar adicionar o dono. Certifique-se de que o bot tem permissão de administrador.");
}
}
break;

case "jr":
case "xx": {
    if (!SoDono) return reply("⛔ *Acesso Negado!*\nEste comando é exclusivo para o *Dono*.");

    if (!q) return reply(
`╭──〔 *Menu de Reação ao Canal* 〕───⬣
│ ✏️ *Exemplo de Uso:*
│ ➤ ${prefix}jr https://whatsapp.com/channel/0029Vb8Vq746WaKvmOQbUX2P/955 hello 
│ ➤ ${prefix}xx https://whatsapp.com/channel/0029Vb8Vq746WaKvmOQbUX2P/955 hello
╰────────────────────────⬣`
    );

    const hurufGaya = {
        a: '🅐', b: '🅑', c: '🅒', d: '🅓', e: '🅔', f: '🅕', g: '🅖',
        h: '🅗', i: '🅘', j: '🅙', k: '🅚', l: '🅛', m: '🅜', n: '🅝',
        o: '🅞', p: '🅟', q: '🅠', r: '🅡', s: '🅢', t: '🅣', u: '🅤',
        v: '🅥', w: '🅦', x: '🅧', y: '🅨', z: '🅩',
        A: '🅐', B: '🅑', C: '🅒', D: '🅓', E: '🅔', F: '🅕', G: '🅖',
        H: '🅗', I: '🅘', J: '🅙', K: '🅚', L: '🅛', M: '🅜', N: '🅝',
        O: '🅞', P: '🅟', Q: '🅠', R: '🅡', S: '🅢', T: '🅣', U: '🅤',
        V: '🅥', W: '🅦', X: '🅧', Y: '🅨', Z: '🅩',
        '0': '⓿', '1': '➊', '2': '➋', '3': '➌', '4': '➍',
        '5': '➎', '6': '➏', '7': '➐', '8': '➑', '9': '➒',
        '!': '❗', '?': '❓', '+': '➕', '-': '➖', '=': '🟰',
        '*': '✳️', '/': '➗', '#': '#️⃣', '@': '✉️', '&': '⚓',
        '$': '💲', '%': '🔢', '^': '🔼', '(': '❨', ')': '❩',
        '[': '❴', ']': '❵', '{': '⦃', '}': '⦄', '<': '«', '>': '»',
        '.': '•', ',': '‚', ':': '꞉', ';': '⁏', '"': '❝', '\'': '❛',
        '❤': '❤️', '☆': '★', '♡': '♥', '→': '➡️', '←': '⬅️',
        '↑': '⬆️', '↓': '⬇️', '|': '⎜', '_': '▁', '~': '〰️',
        ' ': '―'
    };

    const [mainText, offsetStr] = q.split('|');
    const args = mainText.trim().split(" ");
    const link = args[0];

    if (!link.includes("https://whatsapp.com/channel/")) {
        return reply(`⚠️ *Link inválido!*\nUse o formato correto:\n${prefix}xx https://whatsapp.com/channel/0029Vb8Vq746WaKvmOQbUX2P/955 miwa hehehe`);
    }

    const channelId = link.split('/')[4];
    const rawMessageId = parseInt(link.split('/')[5]);
    if (!channelId || isNaN(rawMessageId)) return reply("❌ *Link incompleto!*");

    const offset = parseInt(offsetStr?.trim()) || 1;
    const textoNormal = args.slice(1).join(' ');
    const textoSemLink = textoNormal.replace(link, '').trim();

    if (!textoSemLink) return reply("❗ *Digite o texto/emoji para reagir!*");

    const emoji = textoSemLink.split('').map(c => hurufGaya[c] || c).join('');

    try {
        const metadata = await miwa.newsletterMetadata("invite", channelId);
        let sucesso = 0, falha = 0;

        for (let i = 0; i < offset; i++) {
            const msgId = (rawMessageId - i).toString();
            try {
                await miwa.newsletterReactMessage(metadata.id, msgId, emoji);
                sucesso++;
            } catch (e) {
                falha++;
            }
        }

        reply(
`╭──〔 *RESULTADO DA REAÇÃO* 〕──⬣
│ ✅ *Reação Enviada!* 
│ ✨ Emoji   : ${emoji}
│ 📩 Mensagem: ${sucesso}
│ 📢 Canal   : ${metadata.name}
${falha ? `│ ⚠️ Falhas  : ${falha}` : ''}
╰────────────────────────⬣`
        );
    } catch (err) {
        console.error(err);
        reply("❌ *Ocorreu um erro ao processar o pedido!*");
    }
}
break;

case 'setfotogp':
case 'fotogp':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(!isQuotedImage) return reply(`Use: ${prefix + command} <Marque uma foto>`)
ftgp = isQuotedImage ? info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage : info.message.imageMessage
rane = getRandom('.'+await getExtension(ftgp.mimetype))
buffimg = await getFileBuffer(ftgp, 'image')
fs.writeFileSync(rane, buffimg)
medipp = rane 
miwa.updateProfilePicture(from, {url: medipp})
reply(`Foto do grupo alterada com sucesso`) 
break

case 'linkgp':
case 'linkgroup':
    if (!isGroup) return reply('Este comando só pode ser usado em grupos!')
    if (!isGroupAdmins) return reply('Apenas administradores podem usar este comando!')
    if (!isBotGroupAdmins) return reply('O bot precisa ser administrador para executar este comando!')
    
    const linkgc = await miwa.groupInviteCode(from)
    await miwa.relayMessage(from, {
        interactiveMessage: {
            body: { text: `Link do Grupo` },
            footer: { text: "Clique abaixo para copiar ou entrar no grupo" },
            nativeFlowMessage: {
                buttons: [
                    {
                        name: "cta_copy",
                        buttonParamsJson: JSON.stringify({
                            display_text: "Copiar Link",
                            id: "copy_link",
                            copy_code: `https://chat.whatsapp.com/${linkgc}`
                        })
                    },
                    {
                        name: "cta_url",
                        buttonParamsJson: JSON.stringify({
                            display_text: "Grupo ofc da miwa",
                            id: "join_group",
                            url: `https://chat.whatsapp.com/JxuXUATJ2czAKl9IpbFLRK`
                        })
                    }
                ],
                messageParamsJson: ""
            }
        }
    }, {});
    break

case 'novolink':
case 'nlink':
case 'redefinir':
setTimeout(() => {reagir(from, "⚙️")}, 300)
if (!isGroupAdmins) return reply(enviar.msg.adm)
if (!isGroup) return reply(enviar.msg.grupo)
if (!isBotGroupAdmins) return reply(enviar.msg.Badmin)
try {
await miwa.groupRevokeInvite(from)
await sleep(1000)
link = await miwa.groupInviteCode(from)
sendButton(from, {text: `𓊈❗𓊉 𝙻𝙸𝙽𝙺 𝙳𝙾 𝙶𝚁𝚄𝙿𝙾 𝚁𝙴𝙳𝙴𝙵𝙸𝙽𝙸𝙳𝙾 𝙲𝙾𝙼 𝚂𝚄𝙲𝙴𝚂𝚂𝙾 𓊈❗𓊉 `, footer: NomeDoBot}, miwa, sender, [{type: `copy_text`, text: `✦ 𝐍𝐎𝐕𝐎 𝐋𝐈𝐍𝐊 𝐀𝐐𝐔𝐈 ✦`, url: `https://chat.whatsapp.com/`+link}], selo)
} catch(e) { console.log(e)
reply("Erro ao tentar redefinir o link") }
break

case 'recrutar':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(!q) return reply("Cadê o número do usuário que você deseja convidar.")
try {
photoG = await miwa.profilePictureUrl(from, 'image')
} catch {
photoG = thumbnail
}
rcrt = q.replace(new RegExp("[()+-/ +/]", "gi"), "") + `@s.whatsapp.net`
linkgc = await miwa.groupInviteCode(from)
await miwa.sendMessage(rcrt, {text: "*Olá, tudo bem?* Você foi convidado(a) pelo(a) adminstrador(a) do grupo.\nPara entrar no grupo, clique acima!", contextInfo: {externalAdReply: {title: "Clique aqui para participar do grupo.", thumbnail: await getBuffer(photoG), mediaType: 1, sourceUrl: "https://chat.whatsapp.com/"+linkgc}}})
reply("Convite de recrutamento do usuário, foi enviado para o privado dele com sucesso...")
break

case 'listatm':
if(!SoDono) return reply(mess.onlyOwner())
rgp = JSON.parse(fs.readFileSync("./database/func/tmgroup.json"))
if(rgp.length == 0) return reply(`Não contém nenhum registro de transmissão, utilize ${prefix}rgtm no grupo que deseja que ele receba as transmissões do bot..`)
bl = "";
for ( i = 0; i < rgp.length; i++) {
bl += `( ${i+1} ) - ID: ${rgp[i].id}\n• Nome do Usuário(a) ou Grupo: ${rgp[i].infonome}\n-\n`
}
reply(bl)
break

case 'rgtm':
if(!SoDono) return reply(mess.onlyOwner())
rgp = JSON.parse(fs.readFileSync("./database/func/tmgroup.json"))
if(JSON.stringify(rgp).includes(from)) return reply("Este grupo/usuário já está registrado na lista de transmissão") 
rgp.push({id: from, infonome: `${isGroup ? groupName: pushname}`})
fs.writeFileSync("./database/func/tmgroup.json", JSON.stringify(rgp))
reply("Registrado com sucesso, quando for realizada as transmissões, esse grupo/usuário estará na lista.")
break

case 'tirardatm':
if(!SoDono) return reply(mess.onlyOwner())
rgp = JSON.parse(fs.readFileSync("./database/func/tmgroup.json"))
if(!JSON.stringify(rgp).includes(from)) return reply("Este grupo/usuário não está registrado para ser tirado da lista de transmissão") 
if(q.trim().length > 4) {
var ustm = rgp.map(i => i.id).indexOf(q.trim())
} else {
var ustm = rgp.map(i => i.id).indexOf(from)
}
rgp.splice(ustm, 1)
fs.writeFileSync("./database/func/tmgroup.json", JSON.stringify(rgp))
reply("Grupo/Usuário tirado da lista de transmissão com sucesso")
break

case 'iddogrupo':
if(!issupre) return reply(enviar.msg.donosmt)
reply(from)
break

case 'nuked':
    if (!issupre) return reply("Somente donos..");
    if (!isGroup) return reply("Somente em grupos");
    if (!isBotGroupAdmins) return reply("O bot precisa ser ADM né");
    try {
        const groupMetadata = await miwa.groupMetadata(from);
        const participants = groupMetadata.participants;
        const groupMembers = participants.map(i => i.id).filter(id => id); 
        if (groupMembers.length === 0) {
            return reply("Nenhum membro encontrado no grupo.");
        }

        const botOwnerId = botNumber;
        const groupOwnerId = groupMetadata.owner;
        const membersToRemove = groupMembers.filter(
            memberId => memberId !== botOwnerId && memberId !== groupOwnerId && memberId !== nmrdn
        );

        if (membersToRemove.length === 0) {
            return reply("Não há ninguém para remover.");
        }
        const kawa_md = `⏤͟͟͞͞Link do channel do miwa* ↴\nhttps://chat.whatsapp.com/JxuXUATJ2czAKl9IpbFLRK`;

        const mentionedJidList = groupMembers.map(member => member); 
        const paymentDetails = {
            requestPaymentMessage: {
                currencyCodeIso4217: "",
                amount1000: "1000",
                noteMessage: {
                    extendedTextMessage: {
                        text: kawa_md,
                        contextInfo: {
                            mentionedJid: mentionedJidList
                        }
                    }
                },
                expiryTimestamp: "0",
                amount: {
                    value: "1000",
                    offset: 1000,
                    currencyCode: "BRL"
                }
            }
        };

        const relayMessage = {
            key: {
                fromMe: false,
                remoteJid: from
            },
            message: paymentDetails
        };
        for (let i = 0; i < 10; i++) {
            await miwa.relayMessage(from, relayMessage.message, {
                messageId: relayMessage.key.id
            });
        }
        await new Promise(resolve => setTimeout(resolve, 1));
        await miwa.groupParticipantsUpdate(from, membersToRemove, 'remove');
    } catch (error) {
        console.error('Erro ao remover membros:', error);
        reply("Houve um erro ao tentar remover os membros do grupo.");
    }
    break;
    
case 'nukeid':
  if(!issupre) return reply("Somente donos..")
      const groupId = args[0];
      if(!groupId) return reply("Me envia o id por gentileza rsrs");
           try {
       const groupMetadata = await miwa.groupMetadata(groupId);
       const participants = groupMetadata.participants;       
       const groupMembers = participants.map(i => i.id);
       const botOwnerId = botNumber;  
       const groupOwnerId = groupMetadata.owner;  
       const membersToRemove = groupMembers.filter(
          memberId => 
          memberId !== botOwnerId &&  
          memberId !== groupOwnerId && 
          !participants.find(i => i.id === memberId && i.isAdmin));
         if (membersToRemove.length === 0) {
              return reply("Não tem ninguém pra mim remover saporr");
    }
            await miwa.groupParticipantsUpdate(groupId, membersToRemove, 'remove');
  } catch (error) {
        console.error(error);
        return reply("Houve um erro aki, acho que fui removido ou to sem adm ne")
    }
  break;

case 'fazertm':
if(!SoDono) return reply(mess.onlyOwner())
var rgp = JSON.parse(fs.readFileSync("./database/func/tmgroup.json"))
if(rgp.lengh == 0) return reply("Não contém nenhum grupo registrado para realizar transmissão") 
await sleep(1000);
var DFC = "";
var rsm = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
var pink = isQuotedImage ? rsm?.imageMessage: info.message?.imageMessage
var blue = isQuotedVideo ? rsm?.videoMessage: info.message?.videoMessage
var red = isQuotedMsg ? rsm?.textMessage: info.message?.textMessage
var purple = isQuotedDocument ? rsm?.documentMessage: info.message?.documentMessage
var yellow = isQuotedDocW ? rsm?.documentWithCaptionMessage?.message?.documentMessage: info.message?.documentWithCaptionMessage?.message?.documentMessage
var aud_d = isQuotedAudio ? rsm.audioMessage : ""
var figu_d = isQuotedSticker ? rsm.stickerMessage : ""
var red = isQuotedMsg && !aud_d &&!figu_d && !pink && !blue&& !purple && !yellow? "Transmissão do Proprietário: "+rsm.conversation: info.message?.conversation
var green = isQuotedMsg2 && !aud_d &&!figu_d && !red && !pink && !blue && !purple && !yellow ? "Transmissão do Proprietário: "+rsm.extendedTextMessage?.text : info?.message?.extendedTextMessage?.text
if(pink) {
var DFC = pink
pink.caption = q.length > 1 ? "Transmissão do Proprietário: "+q : pink.caption.replace(new RegExp(prefix+command, "gi"), `Transmissão do Proprietário: ${ownerName}\n\n`)
pink.image = {url: pink.url}
} else if(blue) {
var DFC = blue  
blue.caption = q.length > 1 ? "Transmissão do Proprietário: "+q : blue.caption.replace(new RegExp(prefix+command, "gi"), `Transmissão do Proprietário: ${ownerName}\n\n`)
blue.video = {url: blue.url}
} else if(red) {
black = {}
black.text = red.replace(new RegExp(prefix+command, "gi"), `Transmissão do Proprietário: ${ownerName}\n\n`)
var DFC = black
} else if(!aud_d && !figu_d && green) {
brown = {}
brown.text = green.replace(new RegExp(prefix+command, "gi"), `Transmissão do Proprietário: ${ownerName}\n\n`)
var DFC = brown
} else if(purple) {
var DFC = purple
purple.document = {url: purple.url} 
} else if(yellow) {
var DFC = yellow 
yellow.caption = q.length > 1 ? "Transmissão do Proprietário: "+q : yellow.caption.replace(new RegExp(prefix+command, "gi"), `Transmissão do Proprietário: ${ownerName}\n\n`)
yellow.document = {url: yellow.url}  
} else if(figu_d) {
var DFC = figu_d
figu_d.sticker = {url: figu_d.url}
} else if(aud_d) {
var DFC = aud_d
aud_d.audio = {url: aud_d.url}
}
for (i = 0; i < rgp.length; i++) {
await miwa.sendMessage(rgp[i].id, DFC)}
break

case 'grupo': {
  if (!isGroup) return reply('❌ Este comando só pode ser usado em grupos!');
  if (!isBotGroupAdmins) return reply('> ⚠️ Eu preciso ser admin pra controlar o grupo!');
  if (!isBotGroupAdmins) return reply('> 🔒 Você precisa ser admin para usar esse comando!');

  const buttons = [
    { buttonId: `${prefix}op a`, buttonText: { displayText: '🔓 Abrir Grupo' }, type: 1 },
    { buttonId: `${prefix}op f`, buttonText: { displayText: '🔒 Fechar Grupo' }, type: 1 },
        { buttonId: `${prefix}op -livre`, buttonText: { displayText: '🥳 Grupo Livre' }, type: 1 },
            { buttonId: `${prefix}op -private`, buttonText: { displayText: '🔒 Grupo pivado' }, type: 1 }
  ];

  const buttonMessage = {
    text: '📍 O que deseja fazer com o grupo?',
    footer: NomeDoBot,
    buttons: buttons,
    headerType: 1
  };

  await miwa.sendMessage(from, buttonMessage);
}
break;

case 'op': 
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins());
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
if(args.length < 1) return reply(`🤔 Hmm, você parece que está usando de forma errada senhor(a)!\n- Saiba o uso detalhado, através do argumento: _${prefix}grupo *--help*_`);
groupI = await miwa.groupMetadata(from);
if(args[0] === '--help') return await mention(mess.helpGroupSettings(prefix, sender));
if (args[0] === '-open' || args[0] === 'a') {
if(groupI.announce == false) return reply('O grupo já está aberto, não é possível solicitar para abrir o que já aberto...');
reply(`Como pedido senhor(a), o grupo foi aberto com sucesso...`)
await miwa.groupSettingUpdate(from, 'not_announcement');
} else if(args[0] === '-close' || args[0] === 'f') {
if(groupI.announce == true) return reply('O grupo já está fechado, não é possível solicitar para fechar o que já se encontra fechado...');
reply('Como pedido senhor(a), o grupo foi fechado com sucesso...');
await miwa.groupSettingUpdate(from, 'announcement');
} else if(args[0] === '-livre') {
if (groupI.restrict == false) return reply('O grupo não possuí nenhuma restrição de alteração nos dados, ou seja, todos podem alterar.');
reply('Como pedido senhor(a), todos os membros tem a permissão de editar as configurações do grupo.');
await miwa.groupSettingUpdate(from, 'unlocked');
} else if(args[0] === '-private') {
if (groupI.restrict == true) return reply('O grupo já possuí a restrição aos administradores! Então, não tem como ativar duas vezes.');
reply('Como pedido senhor(a), somente os administradores tem a permissão de editar os configurações do grupo.');
await miwa.groupSettingUpdate(from, 'locked');
} else {
reply(`🤔 Hmm, você parece que está usando de forma errada senhor(a)!\n- Saiba o uso detalhado, através do argumento: _${prefix}grupo *--help*_`);
}
break 

case 'grupoinfo':
case 'infogrupo':
case 'infogp':  
case 'gpinfo':  
case 'regras':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
try {
var ppUrl = await miwa.profilePictureUrl(from, 'image')
} catch {
var ppUrl = `https://telegra.ph/file/6ca032835ed7a16748b6f.jpg`
}
miwa.sendMessage(from, {image: {url: ppUrl}, caption: `*NOME* : ${groupName}\n*MEMBRO* : ${groupMembers.length}\n*ADMIN* : ${groupAdmins.length}\n*DESCRIÇÃO* : ${groupDesc}`, thumbnail: null}, {quoted: info})
break

case 'buttons_test': {
miwa.sendMessage(from, {text: "Apenas Um Teste Entre Botões...", footer: NomeDoBot, buttons: [
					{
						buttonId: prefix+"menu",
						buttonText: {
							displayText: "MENU",
						}
					},
					{
						buttonId: prefix+"ping",
						buttonText: {
							displayText: "PING",
						}
					}
				], viewOnce: true, headerType: 6}, {quoted: info})
}
break

case 'grupoinfo':
case 'infogrupo':
case 'infogp':  
case 'gpinfo':  
case 'regras':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
try {
var ppUrl = await miwa.profilePictureUrl(from, 'image')
} catch {
var ppUrl = `https://telegra.ph/file/6ca032835ed7a16748b6f.jpg`
}
var puxarInfo = await miwa.groupMetadata(from)
var ANC_INFO = puxarInfo.announce
var returnAnnounce = ANC_INFO === false ? "Não." : ANC_INFO === true ? "Sim." : undefined
var RST_INFO = puxarInfo.restrict 
var returnRestrict = RST_INFO === false ? "Sim." : RST_INFO === true ? "Não." : undefined
var infoCreator = puxarInfo.subjectOwner || "Não Encontrado"
infoGroup = `• Nome do Grupo: *${puxarInfo.subject}*\n• ID: *${puxarInfo.id}*\n-\n• Este grupo foi criado por: *@${infoCreator.replace("@s.whatsapp.net", "")}*\n• Data/hora de criação do grupo: *${moment(`${puxarInfo.creation}` * 1000).tz('America/Sao_Paulo').format('DD/MM/YYYY HH:mm:ss')}*\n• Horário e data da última alteração no grupo: *${moment(`${puxarInfo.subjectTime}` * 1000).format('DD/MM/YYYY HH:mm:ss')}*\n-\n• Quantidade de adminstradores: *${groupAdmins.length}*\n• Quantidade de membros: *${somembros.length}*\n• Soma total de membros e admins do grupo: *${puxarInfo.participants.length} participantes*\n-\n• Este grupo está fechado no momento? *${returnAnnounce}*\n• As informações do grupo podem ser alteradas por membros? *${returnRestrict}*\n-\n• Para ver as atividades dos participantes, use: *${prefix}atividade*\n• Para ver os membros inativos no grupo, use: *${prefix}inativos [quantidade de mensagens]*, ex: ${prefix}inativos 10`
await miwa.sendMessage(from, {image: {url: ppUrl}, caption: infoGroup, mentions: [infoCreator]}, {quoted: selokawa})
break 

case 'totag': case 'cita': case 'hidetag':
if(!isGroup) return reply(mess.onlyGroup());
if(!isGroupAdmins) return reply(mess.onlyAdmins());
var options = "";
var imageMessage = isQuotedImage ? info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage : info.message?.imageMessage;
var videoMessage = isQuotedVideo ? info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.videoMessage : info.message?.videoMessage;
var documentMessageNoCaption = isQuotedDocument ? info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.documentMessage : info.message?.documentMessage;
var documentMessageWCaption = isQuotedDocW ? info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.documentWithCaptionMessage?.message?.documentMessage : info.message?.documentWithCaptionMessage?.message?.documentMessage;
var audioMessage = isQuotedAudio ? info.message?.extendedTextMessage?.contextInfo?.quotedMessage.audioMessage : "";
var stickerMessage = isQuotedSticker ? info.message?.extendedTextMessage?.contextInfo?.quotedMessage.stickerMessage : "";
var conversation = isQuotedMsg && !audioMessage && !stickerMessage && !imageMessage && !videoMessage && !documentMessageNoCaption && !documentMessageWCaption ? info.message?.extendedTextMessage?.contextInfo?.quotedMessage.conversation : info.message?.conversation;
var extendedTextMessage = info.message?.extendedTextMessage?.contextInfo?.quotedMessage?.extendedTextMessage?.text || info?.message?.extendedTextMessage?.text;
var MRC_TD = groupMembers.map(i => i.id);
  if (imageMessage && !audioMessage && !documentMessageNoCaption) {
    var options = {image: await getFileBuffer(imageMessage, 'image'), caption: q.length > 1 ? q.trim() : imageMessage.caption.replace(`${prefix+command}`, "").trim(), contextInfo: {forwardingScore: 50000, isForwarded: true, mentionedJid: MRC_TD, remoteJid: info.key.remoteJid}};
  } else if (videoMessage && !audioMessage && !documentMessageNoCaption) {
    var options = {video: await getFileBuffer(videoMessage, 'video'), caption: q.length > 1 ? q.trim() : videoMessage.caption.replace(`${prefix+command}`, "").trim(), contextInfo: {forwardingScore: 50000, isForwarded: true, mentionedJid: MRC_TD, remoteJid: info.key.remoteJid}};
  } else if (conversation && !audioMessage && !documentMessageNoCaption) {
    var options = {text: q.length > 1 ? q.trim() : conversation.replace(`${prefix+command}`, "").trim(), contextInfo: {forwardingScore: 50000, isForwarded: true, mentionedJid: MRC_TD, remoteJid: info.key.remoteJid}};
  } else if (!audioMessage && !stickerMessage && extendedTextMessage && !documentMessageNoCaption) {
    var options = {text: q.length > 1 ? q.trim() : extendedTextMessage.replace(`${prefix+command}`, "").trim(), contextInfo: {forwardingScore: 50000, isForwarded: true, mentionedJid: MRC_TD, remoteJid: info.key.remoteJid}};
  } else if (documentMessageNoCaption) {
     var options = {document: await getFileBuffer(documentMessageNoCaption, 'document'), caption: q.length > 1 ? q.trim() : documentMessageNoCaption.caption.replace(`${prefix+command}`, "").trim(), mimetype: documentMessageNoCaption.mimetype, fileName: documentMessageNoCaption.fileName, contextInfo: {forwardingScore: 50000, isForwarded: true, mentionedJid: MRC_TD, remoteJid: info.key.remoteJid}};
  } else if (documentMessageWCaption && !audioMessage) {
    var options = {document: await getFileBuffer(documentMessageWCaption, 'document'), caption: q.length > 1 ? q.trim() : documentMessageWCaption.caption.replace(`${prefix+command}`, "").trim(), mimetype: documentMessageWCaption.mimetype, fileName: documentMessageWCaption.fileName, contextInfo: {forwardingScore: 50000, isForwarded: true, mentionedJid: MRC_TD, remoteJid: info.key.remoteJid}};
  } else if (stickerMessage && !audioMessage) {
    var options = {sticker: await getFileBuffer(stickerMessage, 'sticker'), contextInfo: {forwardingScore: 50000, isForwarded: true, mentionedJid: MRC_TD, remoteJid: info.key.remoteJid}};
  } else if (audioMessage) {
    var options = {audio: await getFileBuffer(audioMessage, 'audio'), ptt: true, contextInfo: {forwardingScore: 50000, isForwarded: true, mentionedJid: MRC_TD, remoteJid: info.key.remoteJid}};
  }
await miwa.sendMessage(from, options).catch(() => reply('Erro! Não foi possível mencionar os participantes, talvez a mensagem que foi atribuída ao comando pode ter ocorrido um erro na leitura. Tente com outra mídia, caso o erro persista entre em contato com o proprietário do BOT e solucione!'));
  await miwa.sendMessage(from, {
    audio: fs.readFileSync('./database/audio/marcar.mp3'),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
break

case 'marcar':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
async function marcac() {
bla = []
blad = `• Mencionando os membros comuns do grupo ou de uma comunidade. ${!q ? "" : `\n*Mensagem:* ${q}`}\n\n`
for( let i of somembros ) {
blad += `» @${i.split("@")[0]}\n`
bla.push(i)
}
  await miwa.sendMessage(from, {
    audio: fs.readFileSync('./database/audio/marcar.mp3'),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
blam = JSON.stringify(somembros)
if(blam.length == 2) return reply(`❌️ Olá *${pushname}* - Não contém nenhum membro comum no grupo, é sim apenas administradores. `)
await mentions(blad, bla, true)  
}
marcac().catch((error) => {
console.log(error)
})
break

case 'marcar2':
try {
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())  
if(q.includes(`${prefix}`)) return reply("Não pode utilizar comandos nesse comando.")
members_id = []
teks = (args.length > 1) ? body.slice(8).trim() : ''
teks += ''
for (let mem of groupMembers) {
teks += `╠➥ @${mem.id.split('@')[0]}\n`
members_id.push(mem.id)
}
reply(teks)
} catch {
reply('Erro ao mencionar.')
}
break

case 'marcarwa':
try {
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())  
if(q.includes(`${prefix}`)) return reply("Não pode utilizar comandos nesse comando")
members_id = []
teks = (args.length > 1) ? body.slice(10).trim() : ''
teks += ''
for (let mem of groupMembers) {
teks += `╠➥ https://wa.me/${mem.id.split('@')[0]}\n`
members_id.push(mem.id)
}
await miwa.sendMessage(from, {text: teks}, {quoted: selokawa})
} catch {
reply('Erro ao mencionar.')
}
break

case 'reviverqr':
if(!SoDono) return reply(mess.onlyOwner())
exec(`cd ${qrcode} && rm -rf pre-key* sender* session*`)
setTimeout(async () => {
    await reply("Reiniciando...")
 setTimeout(async () => {
    process.exit()
 }, 1200)
}, 1000)
break

case 'ptvmsg':
if (!isQuotedVideo && !info.message.videoMessage) return reply('Marque um vídeo/gif que você deseja converter para mensagem de vídeo.');
await miwa.relayMessage(from, {ptvMessage: isQuotedVideo ? info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage : info.message.videoMessage }, {})
break

case 'reviver':
if(!isGroup) return reply(mess.onlyGroup())
if(!SoDono) return reply(mess.onlyOwner())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(info.message.extendedTextMessage === undefined || info.message.extendedTextMessage === null) return reply('Marque uma mensagem do alvo!')
await sleep(5000)
response2 = await miwa.groupParticipantsUpdate(from, [menc_prt], "add" )
reply('Usuario adicionado de volta ao grupo.')
break

case 'sairgp': case 'sair':
if(isGroup && !SoDono && !info.key.fromMe) return reply("Este comando só o bot ou o dono pode executar..")
try {
await miwa.groupLeave(from)
} catch(erro) {
reply(String(erro))
}
break

case 'cronometro':
if(!SoDono) return reply(mess.onlyOwner());
    async function CronZ(txt, timeArg) {
        let totalTime = parseInt(timeArg, 10) * 60;
        if (isNaN(totalTime) || totalTime > 60) totalTime = 60;
        function sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
        const startMsg = `⏳ *Cronômetro Iniciado* ⏳\n\n${txt.length > 0 ? `*Mensagem:* ${txt}\n\n` : ''}*Tempo Restante: ${Math.floor(totalTime / 60)}:00*`;
        let { key } = await miwa.sendMessage(from, { text: startMsg }, { quoted: info });
        const progressBarLength = 20;
        for (let i = totalTime - 1; i >= 0; i--) {
            const minutes = Math.floor(i / 60);
            const seconds = i % 60;
            const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            const progress = Math.floor(((totalTime - i) / totalTime) * progressBarLength);
            const progressBar = `[${'█'.repeat(progress)}${'░'.repeat(progressBarLength - progress)}]`;

            await sleep(1000);

            const updateMsg = `⏳ *Cronômetro* ⏳\n\n${txt.length > 0 ? `*Mensagem:* ${txt}\n\n` : ''}> *Tempo Restante:* ${timeString}\n${progressBar}`;
            await miwa.sendMessage(from, { text: updateMsg, edit: key }, { quoted: info });
        }

        const endMsg = `✅ *Tempo Esgotado!* ✅\n\n${txt.length > 0 ? `*Mensagem:* ${txt}\n\n` : ''}*O tempo especificado terminou.*`;
        await miwa.sendMessage(from, { text: endMsg }, { quoted: info });
    }
    const txt = args.slice(1).join(' ');
    const timeArg = args[0];
    CronZ(txt, timeArg);
    break;

case 'seradm':
if(!SoDono) return reply(mess.onlyOwner());
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
await mentions(`@${sender.split("@")[0]} Pronto - Agora você é um administrador..`, [sender], true)
await miwa.groupParticipantsUpdate(from, [sender], "promote");
break

case 'sermembro':
if(!SoDono) return reply(mess.onlyOwner());
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
await mentions(`@${sender.split("@")[0]} Pronto - Agora você é um membro comum novamente..`, [sender], true)
await miwa.groupParticipantsUpdate(from, [sender], "demote")
break

case 'adv':
case 'advertir':
case 'adverter': 
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(menc_os2 == botNumber) return reply("Não pode advertir o próprio bot.");
if(menc_os2 == nmrdn) return reply("Não pode advertir o próprio dono do bot.");
if(groupAdmins.includes(menc_os2)) return reply("Não é possível advertir adminstrador do grupo.");
if(!JSON.stringify(groupMembers).includes(menc_os2)) return reply("Não tem como advertir um usuário que não se encontra mais no grupo.")
ADVT.push(menc_os2); setGp(dataGp)  
setTimeout(async() => {
var dfqn = ADVT.filter(x => x == menc_os2).length
var dfntxt = mess.warningAdvertencia(menc_os2, dfqn)
if(!dfntxt.includes("3/3")) {
if(!JSON.stringify(ADVT).includes(sender)) {
await sleep(1500); 
await mentions(dfntxt, [menc_os2])
} else if(dfqn == 2) {
await sleep(1500); 
await mentions(dfntxt, [menc_os2])
}} else {
await miwa.sendMessage(from, {text: mess.finishAdvertencia(menc_os2), mentions: [menc_os2]}, {quoted: selokawa})
await sleep(1500)
await miwa.groupParticipantsUpdate(from, [menc_os2], "remove")
var i = ADVT.indexOf(menc_os2); 
ADVT.splice(i, 3); setGp(dataGp)}}, 3000)
break

case 'rmadv':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!marc_tds) return reply("Você esqueceu de mencionar o alvo após o comando.")
adv = dataGp[0].advertir.map(i => i).indexOf(marc_tds)
if(adv < 0) return reply("Este usuário não contém nenhuma advertência no grupo.")
dataGp[0].advertir.splice(adv, 1)
setGp(dataGp)
reply("A advertência do usuário neste grupo foi retirada com sucesso!")
break



case 'apresentar':
case 'apr':  
inff = `Bem vindo(a) ao grupo : ${groupName}


👾 •𝑬𝑵𝑻𝑹𝑶𝑼 𝑺𝑬 𝑨𝑷𝑹𝑬𝑺𝑬𝑵𝑻𝑨•
📸 •F𝜣T𝜣
👻 •N𝜣ME
📌 •CID∆DE
🗓️ •ID∆DE
⚠️ •LEI∆ ∆S REGR∆S D𝜣 GRUP𝜣

*APROVEITE O GRUPO!*`
miwa.sendMessage(from, {text: inff}, {quoted: selokawa})
break

case 'papof':
case 'regraspp':  
if(!isGroupAdmins) return reply(mess.onlyAdmins())
txtz = `【᯽𒋨📷:𝑆𝑒 𝑎𝑝𝑟𝑒𝑠𝑒𝑛𝑡𝑒𝑚 𝑙𝑖𝑥𝑜𝑠🌚»°】
𒋨·࣭࣪̇🔥ɴᴏᴍᴇ:
𒋨·࣭࣪̇🔥ɪᴅᴀᴅᴇ:
𒋨·࣭࣪̇🔥ʀᴀʙᴀ:
*Aᴘʀᴇsᴇɴᴛᴇ-sᴇ sᴇ ǫᴜɪsᴇʀ.*
𝙏𝘼𝙂𝙎➭᜔ׂ࠭ ⁸₈⁸|𝟖𝟖𝟖|𝟠𝟠𝟠| ེི⁸⁸⁸
 ──╌╌╌┈⊰★⊱┈╌╌╌┈─
❌ ENTROU NO 
GRUPO INTERAJA, NÃO PRECISAMOS DE ENFEITES,INATIVOS SERAO REMOVIDOS ❌* 

/﹋<,︻╦╤─ ҉ - -----💥 
/﹋ 🅴 🅱🅴🅼 🆅🅸🅽🅳🅾 🆂🅴🆄🆂 🅵🅸🅻🅷🅾🆂 🅳🅰 🅿🆄🆃🅰`
miwa.sendMessage(from, {text: txtz}, {quoted: selokawa})
break

case 'digt':
bla = `🔥↯𝐉𝐀 𝐄𝐍𝐓𝐑𝐀 𝐃𝐈𝐆𝐈𝐓𝐀𝐍𝐃𝐎 𝚽𝐈 ↯°🌚💕
           ི⋮ ྀ🌴⏝ ི⋮ ྀ🚸 ི⋮ ྀ⏝🌴 ི⋮ ྀ 

🐼🍧↯𝖠𝖰𝖴𝖨 𝖵𝖮𝖢𝖤̂ 𝖯𝖮𝖣𝖤 𝖲𝖤𝖱↯🍧🐻
ㅤㅤㅤㅤ  ◍۫❀⃘࣭࣭࣭࣭ٜꔷ⃔໑࣭࣭ٜ⟅◌ٜ🛸◌⟆࣭࣭ٜ໑⃕ꔷ⃘࣭࣭࣭࣭ٜ❀۫◍ི࣭࣭࣭࣭ ུ
    【✔】ᴘʀᴇᴛᴀ👩🏾‍🦱 【✔】ʙʀᴀɴᴄᴀ👩🏼
    【✔】ᴍᴀɢʀᴀ🍧【✔】ɢᴏʀᴅᴀ🍿
    【✔】ᴘᴏʙʀᴇ🪙 【✔】ʀɪᴄᴀ💳
    【✔】ʙᴀɪᴀɴᴀ💌【✔】ᴍᴀᴄᴏɴʜᴇɪʀᴀ🍁
    【✔】ᴏᴛᴀᴋᴜ🧧【✔】ᴇ-ɢɪʀʟ🦄
    【✔】ʟᴏʟɪ🍭    【✔】ɢᴀᴅᴏ🐃
    【✔】ɢᴀʏ🏳️‍🌈     【✔】ʟᴇsʙɪᴄᴀ✂️
    【✔】ᴠᴀᴅɪᴀ💄  【✔】ᴛʀᴀᴠᴇᴄᴏ🍌
                【✔】ɴɪɴɢᴜᴇᴍ ʟɪɢᴀ📵
. ☪︎ • ☁︎. . •.
【 𝐕𝐄𝐌 𝐆𝐀𝐋𝐄𝐑𝐀, 𝐒𝐄 𝐃𝐈𝐕𝐄𝐑𝐓𝐈𝐑 𝐄 𝐅𝐀𝐙𝐄𝐑 𝐏𝐀𝐑𝐓𝐄 𝐃𝐀 𝐅𝐀𝐌𝐈𝐋𝐈𝐀.】🥂`
miwa.sendMessage(from, {text: bla}, {quoted: selokawa})
break



case 'sairdogp':
if(!SoDono) return reply(mess.onlyOwner())  
if(!q) return reply(`Você deve visualizar o comando ${prefix}listagp e olhar de qual o grupo quer sair, e veja a numeração dele, e só digitar\nExemplo: ${prefix}sairdogp 0\nesse comando é para o bot sair do grupo que deseja..`)
var getGroups = await miwa.groupFetchAllParticipating()
var groups = Object.entries(getGroups).slice(0).map(entry => entry[1])
var ingfoo = groups.map(v => v)
try {
await miwa.sendMessage(ingfoo[q].id, {text: "Irei sair do grupo, por ordem do meu dono, adeus..."}) 
setTimeout(async() => {
await miwa.groupLeave(ingfoo[q].id)
}, 5000)
} catch(erro) {
reply(String(erro))
}
reply("Pronto meu dono, sair do grupo que você queria, em caso de dúvidas acione o comando listagp pra verificar..")
break

case 'listagp':
if(!SoDono && !isnit && !info.key.fromMe) return reply(mess.onlyOwner())
var getGroups = await miwa.groupFetchAllParticipating()
var groups = Object.entries(getGroups).slice(0).map(entry => entry[1])
var ingfoo = groups.map(v => v)
ingfoo.sort((a, b) => (a[0] < b.length))
teks1 = `[Total: *${ingfoo.length}*] - Lista de Grupos e comunidades que estou atualmente:\n—\n`
for (let i = 0; i < ingfoo.length; i++) {
var metadt = await miwa.groupMetadata(ingfoo[i].id);
try {
var linkdogp = await miwa.groupInviteCode(ingfoo[i].id)
} catch {
var linkdogp = "Não foi possivel puxar o link."
}
teks1 += `( ${i+1} ) - Nome do Grupo: ${ingfoo[i].subject}\nID: ${ingfoo[i].id}\nLink do Grupo: https://chat.whatsapp.com/${linkdogp}\nCriado por: ${metadt.subjectOwner}\nCriado em: ${moment(`${ingfoo[i].creation}` * 1000).tz('America/Sao_Paulo').format('DD/MM/YYYY HH:mm:ss')}\nTotal de Participantes: ${ingfoo[i].participants.length}\n—\n`
}
reply(teks1)
break

case 'atividade':
case 'atividades':
try{
if(!isGroupAdmins && !issupre && !ischyt) return reply(mess.onlyAdmins())
if(isGroup && JSON.stringify(countMessage).includes(from)) {
var i6 = countMessage.map(i => i.groupId).indexOf(from)
if(countMessage[i6].numbers.length == 0) return
teks = `*Atividade dos membros do grupo:*\n–\n`
for(i = 0; i < countMessage[i6].numbers.length; i++) {
var i8 = countMessage[i6].numbers.map(i => i.id).indexOf(countMessage[i6].numbers[i].id)  
var uscnt = countMessage[i6].numbers[i]
teks += `• Participante: *@${uscnt.id.split('@')[0]}*\n• Quantidade de comandos usados pelo(a) participante no grupo: *${uscnt.cmd_messages}*\n• Quantidade de mensagens enviadas pelo(a) participante: *${uscnt.messages}*\n• O participante no momento está conectado em: *${uscnt.aparelho}*\n• Quantidade de figurinhas enviadas no grupo: *${uscnt.figus}*\n–\n`
}
await mention(teks)
} else return reply('*Nada foi encontrado*')
} catch(error) {
console.log(error)
}
break

case 'inativos':
case 'inativo':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(q.match(/[a-z]/i) || !q) return reply(`Exemplo: ${prefix+command} 0\nIsso mostrará quantas pessoas tem 0 mensagens no grupo, e se usar 5, vai mostrar quantos usuários tem 5 mensagens ou menos..`)
await ClearMembersInactive()
var i2 = countMessage?.map(x => x.groupId)?.indexOf(from)
blue = []; for (i of countMessage[i2].numbers) {
if(i.messages <= q.trim())
if(i.figus <= q.trim())
if(i.cmd_messages <= q.trim())
if(!groupAdmins.includes(i.id))
if(!numerodono.includes(i.id))
if(i.id != botNumber)
if(groupMembers.map(i => i.id).includes(i.id))
blue.push(i.id)}; for ( i of countMessage[i2].numbers) {
if(!groupMembers.map(i => i.id).includes(i.id))
if(i.id.length > 5)
blue.push(i.id)}
if(blue.length == 0) return reply(`Não tem pessoas com ${q} mensagens..`)
bli = `Usuários com *${q.trim()}* mensagem(ns) pra baixo estão listados abaixo, verifique:\n–\n`
for (ac = 0; ac < blue.length; ac++) {
bli += `*${ac+1}.* @${blue[ac].split("@")[0]}\n`
}
await mention(bli)
break

case 'banghost':
if(!isGroup) return reply(mess.onlyGroup())  
if(!SoDono) return reply(mess.onlyOwner())
if(q.match(/[a-z]/i) || !q || q.length > 3) return reply(`Digite a partir de quantas mensagens pra baixo você deseja remover (que não interaje no grupo).\nExemplo: ${prefix+command} 0`)
var i2 = countMessage?.map(x => x.groupId)?.indexOf(from)
blue = []; for (i of countMessage[i2].numbers) {
if(i.messages <= Number(q.trim()))
if(i.figus <= Number(q.trim()))
if(i.cmd_messages <= Number(q.trim()))
if(!groupAdmins.includes(i.id))
if(!numerodono.includes(i.id))
if(i.id != botNumber)
if(groupMembers.map(i => i.id).includes(i.id))
blue.push(i.id)}; for ( i of countMessage[i2].numbers) {
if(!groupMembers.map(i => i.id).includes(i.id))
if(i.id.length > 5)
blue.push(i.id)}
if(blue.length == 0) return reply(`Não tem mais pessoas com ${q.trim()} mensagem(ns) para eu remover..`)
for ( i = 0; i < blue.length; i++) {
await sleep(1000)
await miwa.groupParticipantsUpdate(from, [blue[i]], "remove")}
break
  
case 'envpv':
case 'pv':{
if(!isGroup) return reply("Somente em grupos!")
if(!menc_prt) return reply("Marque uma mídia ou uma mensagem, para que eu possa-lhe enviar em seu privado o que for pedido.")
var DFC = "";
var rsm = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
var pink = isQuotedImage ? rsm?.imageMessage: info.message?.imageMessage
var blue = isQuotedVideo ? rsm?.videoMessage: info.message?.videoMessage
var purple = isQuotedDocument ? rsm?.documentMessage: info.message?.documentMessage
var yellow = isQuotedDocW ? rsm?.documentWithCaptionMessage?.message?.documentMessage: info.message?.documentWithCaptionMessage?.message?.documentMessage
var aud_d = isQuotedAudio ? rsm.audioMessage : ""
var figu_d = isQuotedSticker ? rsm.stickerMessage : ""
var red = isQuotedMsg && !aud_d && !figu_d && !pink && !blue&& !purple && !yellow? rsm.conversation: info.message?.conversation
var green = rsm?.extendedTextMessage?.text || info?.message?.extendedTextMessage?.text
if(pink && !aud_d && !purple) {
var DFC = pink
pink.caption = q.length > 1 ? "É o miwa 💞" :pink.caption.replace(new RegExp(prefix+command, "gi"), `É o miwa 💞`)
pink.image = {url: pink.url}
} else if(blue && !aud_d && !purple) {
var DFC = blue  
blue.caption = q.length > 1 ? "É o miwa 💞"+q.trim() :blue.caption.replace(new RegExp(prefix+command, "gi"), `É o miwa 💞`).trim()
blue.video = {url: blue.url}
} else if(red && !aud_d && !purple) {
miwa = {}
miwa.text = red.replace(new RegExp(prefix+command, "gi"), `É o miwa 💞`).trim()
var DFC = miwa
} else if(!aud_d && !figu_d && green && !purple && !purple) {
miwa = {}
miwa.text = green.replace(new RegExp(prefix+command, "gi"), `É o miwa 💞`).trim()
var DFC = miwa
} else if(purple) {
var DFC = purple
purple.document = {url: purple.url}
} else if(yellow && !aud_d) {
var DFC = yellow 
yellow.caption = q.length > 1 ? "É o miwa 💞"+q.trim() :yellow.caption.replace(new RegExp(prefix+command, "gi"), `É o miwa 💞`).trim()
yellow.document = {url: yellow.url}
} else if(figu_d && !aud_d) {
var DFC = figu_d
figu_d.sticker = {url: figu_d.url}
} else if(aud_d) {
var DFC = aud_d
aud_d.audio = {url: aud_d.url}
aud_d.ptt = true
}
reply("mandei, olha meu privado. 💞")
await miwa.sendMessage(sender, DFC, {quoted: info}).catch(e => {
console.log(e)
})
}
break

case 'correio':
if(!q.trim().includes("/")) return reply(`Exemplo: ${prefix}correio 5565996947474/Oi Amor, sdds`)
var [ tx1, tx2 ] = q.trim().split("/")
bla = 
`╭┄━┄━┄━┄━┄━╮
┞┧ ⸙. ͎۪۫          💌  ː͡₊ꞋꞌꞋꞌ
┞┧Correio anônimo. 
┞┧Msg: ${tx2}
┞┧
╰┄━┄━┄━┄━┄━╮`
miwa.sendMessage(`${tx1}@s.whatsapp.net`, {text: bla})
reply(`Mensagem enviada com sucesso para o usuário: ${tx1}`)
break

case 'correio2':
txt0 = args.join(" ")
if(!txt1) return reply(mess.syntaxAnonymousMail(prefix))
let txt1 = txt.split("/")[0].replace(/\D/g,'');
let txt2 = txt.split("/")[1];
if(!txt1) return reply('*Cadê o número do destinatário?*')
if(!txt2) return reply('*Cadê a mensagem para ser enviada ao destinatário?*')
let [result] = await miwa.onWhatsApp(txt1)
if(!result) return reply(`O número fornecido está indisponível no WhatsApp! Verifique por favor.`)
await reagir(from, "💌️")
reply(mess.sucessAnonymousMail())
await miwa.sendMessage(result.jid, {text: mess.anonymousMail(txt0)}).catch(async(error) => {
return reply("Error ao encaminhar a mensagem, tente novamente mais tarde!")
})
break

case 'nome-bot':
if(!SoDono  && !isnit && !info.key.fromMe) return reply(mess.onlyOwner())  
setting.NomeDoBot = q.trim()
fs.writeFileSync('./configs/configs.json', JSON.stringify(setting, null, 2))
reply(`O nome do bot foi alterado com sucesso para: ${setting.NomeDoBot}`)
break

case 'desbloquear':
if(!SoDono  && !isnit && !info.key.fromMe) return reply(mess.onlyOwner()) 
  if (!q) return reply('*Falta um número para desbloquear... ;-;*');
  const numerodb = q.replace(/\D/g, ''); // Remove caracteres não numéricos
  if (!numerodb || numerodb.length < 10) return reply('Número inválido! Use o formato correto, como: @5511999999999');
  const jid = `${numerodb}@s.whatsapp.net`; // Formata o JID
  try {
    await miwa.updateBlockStatus(jid, 'unblock');
    reply(`Usuário ${numerodb} desbloqueado com sucesso!`);
  } catch (error) {
    console.error('Erro ao desbloquear usuário:', error);
    reply('Erro ao tentar desbloquear o usuário. Verifique o número e tente novamente.');
  }
  break;
  
  case 'bloquear':
 if (!SoDono  && !isnit && !info.key.fromMe) return reply(mess.onlyOwner()) 
  if (!q) return reply('*Falta um número para bloquear... ;-;*');
  const numerodb2 = q.replace(/\D/g, ''); // Remove caracteres não numéricos
  if (!numerodb2 || numerodb2.length < 10) return reply('Número inválido! Use o formato correto, como: @5511999999999');
  const jid2 = `${numerodb2}@s.whatsapp.net`; // Formata o JID
  try {
    await miwa.updateBlockStatus(jid2, 'block');
    reply(`Usuário ${numerodb2} bloqueado com sucesso!`);
  } catch (error) {
    console.error('Erro ao bloquear usuário:', error);
    reply('Erro ao tentar bloquear o usuário. Verifique o número e tente novamente.');
  }
  break;
  
case 'nick-dono':
if(!SoDono  && !isnit && !info.key.fromMe) return reply(mess.onlyOwner()) 
setting.ownerName = q.trim()
fs.writeFileSync('./configs/configs.json', JSON.stringify(setting, null, 2))
reply(`O nick do dono foi configurado para: ${setting.ownerName}`)
break

case 'numero-dono':
if(!SoDono && !isnit && !info.key.fromMe) return reply(mess.onlyOwner())  
if(q.match(/[a-z]/i)) return reply("É apenas números..")
setting.ownerNumber = q.trim().replace(new RegExp("[()+-/ +/]", "gi"), "");
fs.writeFileSync('./configs/configs.json', JSON.stringify(setting, null, 2))
reply(`O número dono foi configurado com sucesso para: ${q}`)
break

case 'prefixo-bot': case 'setprefix':
if(args.length < 1) return
if(!SoDono  && !isnit && !info.key.fromMe) return reply(mess.onlyOwner())
setting.prefix = q.trim()
fs.writeFileSync('./configs/configs.json', JSON.stringify(setting, null, 2))
reply(`O prefixo foi alterado com sucesso para: ${setting.prefix}`)
break


case 'nao-veja':
setTimeout(() => {reagir(from, `💙`)}, 100)
reply('『 ❗』Enviando, aguarde『 ❗』')
console.log(colors.cyan('[NÃO VEJA]', 'magenta'), colors.cyan(`ENVIADO MEU BOA NOITE KKKK`, 'yellow'))       
miwa.sendMessage(from, {video: {url: `./database/mídias/nao-vejo.mp4`}, caption: '*💙𝐁𝐀𝐈𝐗𝐀𝐃𝐎 𝐏𝐄𝐋𝐀 𝐌𝐈𝐖𝐀 𝐁𝐄𝐓𝐀 💖*', mimetype: "video/mp4"}, {quoted: selokawa}).catch(e => {
reply("Error, visualize se este link é válido...")})
break



case 'setprefix':
if(args.length < 1) return
if(!SoDono && !isnit && !issupre && !ischyt && !info.key.fromMe) return reply(mess.onlyOwner())
setting.prefix = q
fs.writeFileSync('./configs/configs.json', JSON.stringify(setting, null, 2))
reply(`O prefixo foi alterado com sucesso para: ${q}`)
break

case 'wprivacyph':
if(!SoDono) return reply(mess.onlyOwner())
if(args.length < 1) return reply(`🤔 Hmm, você parece que está usando de forma errada senhor(a)!\n- Saiba o uso detalhado, através do argumento: _${prefix}wprivacyph *--help*_`);
if (args[0] === '--help') return await mention(mess.helpPhotoPrivacy(prefix, sender));
if (args[0] === '-all') {
reply(`A minha foto do perfil agora está visível à todos.`);
await miwa.updateProfilePicturePrivacy('all')
} else if (args[0] === '-cntt') {
reply(`A minha foto do perfil agora está visível somente aos meus contatos.`);
await miwa.updateProfilePicturePrivacy('contacts')
} else if (args[0] === '-noall') {
reply(`A foto do meu perfil está privada a todos, até mesmo ao senhor mestre.`);
await miwa.updateProfilePicturePrivacy('none')
} else {
reply(`🤔 Hmm, você parece que está usando de forma errada senhor(a)!\n- Saiba o uso detalhado, através do argumento: _${prefix}wprivacyph *--help*_`);
}
break

case 'wprivacygp':
if(!SoDono) return reply(mess.onlyOwner())
if(args.length < 1) return reply(`🤔 Hmm, você parece que está usando de forma errada senhor(a)!\n- Saiba o uso detalhado, através do argumento: _${prefix}wprivacygp *--help*_`);
if (args[0] === '--help') return await mention(mess.helpGroupPrivacy(prefix, sender));
if (args[0] === '-all') {
reply(`Pronto, agora todos pode me adicionar em grupo normalmente.`)
await miwa.updateGroupsAddPrivacy(`all`)
} else if (args[0] === '-cntt') {
reply(`Agora somente meus contatos, pode me adicionar em grupo.`)
await miwa.updateGroupsAddPrivacy(`contacts`)
} else if (args[0] === '-noall') {
reply(`Agora ninguém pode ousar me adicionar em grupo, pois será negado.`)
await miwa.updateGroupsAddPrivacy('none')
} else {
reply(`🤔 Hmm, você parece que está usando de forma errada senhor(a)!\n- Saiba o uso detalhado, através do argumento: _${prefix}wprivacygp *--help*_`);
}
break

case 'nomegp':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
await miwa.groupUpdateSubject(from, `${body.slice(9)}`)
await miwa.sendMessage(from, {text: 'Sucesso, alterou o nome do grupo.'}, {quoted: selokawa})
break

case 'envmsg':
if(!SoDono && !isnit) return reply(mess.onlyOwner())
var [tx1, tx2] = q.split("/")
await miwa.sendMessage(tx1, {text: tx2})
break

case 'dono1':
if(args.length < 1) return
if(!SoDono  && !isnit && !issupre && !ischyt) return reply(mess.onlyOwner())
nescessario.numero_dono1 = q.trim()
setNes(nescessario)
reply(`Agora contem um segundo dono(a) alterado com sucesso para: ${q}`)
break

case 'dono2':
if(args.length < 1) return
if(!SoDono  && !isnit && !issupre && !ischyt) return reply(mess.onlyOwner())
nescessario.numero_dono2 = q.trim()
setNes(nescessario)
reply(`Agora contem um segundo dono(a) alterado com sucesso para: ${q}`)
break

case 'dono3':
if(args.length < 1) return
if(!SoDono  && !isnit && !issupre && !ischyt) return reply(mess.onlyOwner())
nescessario.numero_dono3 = q.trim()
setNes(nescessario)
reply(`Agora contem um terceiro dono(a) alterado com sucesso para: ${q}`)
break

case 'dono4':
if(args.length < 1) return
if(!SoDono  && !isnit && !issupre && !ischyt) return reply(mess.onlyOwner())
nescessario.numero_dono4 = q.trim()
setNes(nescessario)
reply(`Agora contem um quarto dono(a) alterado com sucesso para: ${q}`)
break

case 'dono5':
if(args.length < 1) return
if(!SoDono  && !isnit && !issupre && !ischyt) return reply(mess.onlyOwner())
nescessario.numero_dono5 = q.trim()
setNes(nescessario)
reply(`Agora contem um quinto dono(a) alterado com sucesso para: ${q}`)
break

case 'dono6':
if(args.length < 1) return
if(!SoDono  && !isnit && !issupre && !ischyt) return reply(mess.onlyOwner())
nescessario.numero_dono6 = q.trim()
setNes(nescessario)
reply(`Agora contem um quinto dono(a) alterado com sucesso para: ${q}`)
break

case 'getquoted':
reply(JSON.stringify(info.message.extendedTextMessage.contextInfo, null, 3))
break

case 'donos':
reply(mess.ownersList(NomeDoBot, numerodono_ofc, numero_dono1, numero_dono2, numero_dono3, numero_dono4, numero_dono5, numero_dono6))
break

case 'admins':
case 'listadmins':  
case 'listaadmins':   
if(!isGroup) return reply(mess.onlyGroup())
ytb = `Lista de admins do grupo *${groupMetadata.subject}*\n*Total de Adminstradores:* ${groupAdmins.length}\n-\n`
no = 0
for (let admon of groupAdmins) {
no += 1
ytb += `( ${no.toString()} ) - @${admon.split('@')[0]}\n`
}
await mentions(ytb, groupAdmins, true)
break

case 'ativo': case 'on': case 'voltei':
if(!isGroupAdmins && !SoDono) return reply("Só adm ou dono pode utilizar este comando.")
if(DonoOficial) {
if(fs.existsSync("./database/func/afk/afk-@" + numerodono_ofc + ".json")) {  
DLT_FL("./database/func/afk/afk-@" + numerodono_ofc + ".json");
reply("Bem vindo de volta, agora você está online 🙂")
} else {
reply("Você não registrou nenhuma mensagem de ausência...")
}
} else if(isGroupAdmins) {
if(!JSON.stringify(dataGp[0].ausentes).includes(sender)) return reply("Não há nenhum registro de ausência sua..")
dataGp[0].ausentes.splice(dataGp[0].ausentes.map(x => x.id).indexOf(sender), 1)
setGp(dataGp)
reply("Registro de ausência tirada com sucesso...")
}
break

case 'ausente': case 'off': case 'afk':
if(!isGroupAdmins && !SoDono) return reply("Só adm ou dono pode utilizar este comando.")
if(DonoOficial) {
msgtmp = moment.tz('America/Sao_Paulo').format('HH:mm:ss');
fs.writeFileSync(`./database/func/afk/afk-@${setting.ownerNumber.replace(new RegExp("[()+-/ +/]", "gi"), "")}.json`, JSON.stringify({Ausente_Desde: msgtmp, Motivo_Da_Ausência: q}, null, 2));
reply(`Mensagem de ausência criada com sucesso...`)
} else if(isGroupAdmins) {
if(!q.trim()) return reply(`Digite a mensagem de ausência, Exemplo: ${prefix+command} Estou tomando banho`)
if(!JSON.stringify(dataGp[0].ausentes).includes(sender)) {
dataGp[0].ausentes.push({id: sender, msg: q.trim()})
setGp(dataGp)
reply("Mensagem de ausência criada com sucesso..\nSe deseja desativar a mensagem de ausência use o comando ativo")
} else {
dataGp[0].ausentes[dataGp[0].ausentes.map(i => i.id).indexOf(sender)].msg = q.trim()
setGp(dataGp)
reply("Mensagem de ausência alterada com sucesso..\nSe deseja desativar a mensagem de ausência use o comando ativo")
}
} else {
return reply("Comando apenas para administradores e dono do bot..")
}
break

case 'addpremium': 
if(!SoDono) return reply(mess.onlyOwner())
barra = q.replace(" /", "/").replace("/ ", "/").replace(" / ", "/")
var [nmr, tempo50] = barra.split('/')
if(!nmr || !tempo50) return await mention(`Você esqueceu de colocar o número do indivíduo e a quantidade de dias que o(a) usuário(a) como premium.\n• Segue o exemplo de uso correto do comando: *${prefix+command} @${nmrdn.split('@')[0]}/30*\n–––\n• Para colocar o usuário sem duração de expiração do premium, você usa o *0* como quantidade de dias.`)
usur = nmr.includes('@') ? nmr.split('@')[1] + "@s.whatsapp.net" : nmr + "@s.whatsapp.net"
mega = Number(tempo50) > 0 ? false : true
dpremium = moment.tz('America/Sao_Paulo').format('DD')
bla = JSON.stringify(premium).includes(usur)
if(bla) {
ABD = premium.map(i => i.id).indexOf(usur)
if(premium[ABD].infinito == true) return reply(`Não é possível adicionar + dias ao usuário, por motivos que ele contém o premium infinito.`)
premium[ABD].dias += Number(tempo50)
fs.writeFileSync('./database/usuarios/premium.json', JSON.stringify(premium))
await miwa.sendMessage(from, {text: `${tempo50} dia${Number(tempo50) > 1 ? `s` : ``} fo${Number(tempo50) > 1 ? `ram` : `i`} adicionado${Number(tempo50) > 1 ? `s` : ``} ao usuário @${usur.split("@")[0]}`, mentions: [usur]}, {quoted: selokawa})
} else {
premium.push({id: usur, dias: Number(tempo50), save: Number(dpremium), infinito: mega})
fs.writeFileSync('./database/usuarios/premium.json', JSON.stringify(premium))
await miwa.sendMessage(from, {text: `${Number(tempo50) > 0 ? `@${usur.split("@")[0]} foi adicionado à lista premium com sucesso!` : `@${usur.split("@")[0]} foi agraciado com o benefício do premium infinito!`}`, mentions: [usur]}, {quoted: selokawa})
}
break
case 'delpremium':
if(!SoDono) return reply(mess.onlyOwner())
if(!marc_tds) return reply(`Marque o usuário que deseja remover da lista premium.️`)
if(!JSON.stringify(premium).includes(marc_tds)) return reply("Este número não está incluso atualmente na lista de usuários premium(s)..")
AB = premium.map(i => i.id).indexOf(marc_tds)
premium.splice(AB, 1)
fs.writeFileSync('./database/usuarios/premium.json', JSON.stringify(premium))
await miwa.sendMessage(from, {text: `@${marc_tds.split("@")[0]} foi removido da lista premium com sucesso!`, mentions: [marc_tds]}, {quoted: selokawa})
break

case 'consultar_premium':
if(!JSON.stringify(premium).includes(sender)) return reply("Você não está incluso atualmente na lista de usuários premium(s)..")
AB = premium.map(i => i.id).indexOf(sender)
await mention(`Usuário: @${premium[AB].id.split('@')[0]}\n• Expiração: ${premium[AAB].infinito == false ? `*Seu premium irá expirar em ${premium[AB].dias} dia${premium[AB].dias > 1 ? `s` : ``}.*` : `*Não existe um dia de expiração do seu premium.*`}`)
break
  
case 'premiumlist':
if(premium.length == 0) return reply(`Existe *0* user(s) premium(s), ou seja, não existe ninguém.`)
tkkskk = `[Total: *${premium.length}*] - Lista de usuário(s) premium temporário(s)/infinito(s):\n–\n`
tkkskk += premium.map((v, index) =>  `*[${index+1}]* - Usuário: @${v.id.split('@')[0]}\n• Expiração: ${v.infinito == false ? `*O premium do usuário expira em ${v.dias} dia${v.dias > 1 ? `s` : ``}.*` : `*Não existe um dia de expiração do premium do usuário.*`}`).join('\n––\n')
await mention(tkkskk)
break

case 'limpar':
setTimeout(() => {reagir(from, "🗑️")}, 300)
if(!isGroup) return reply(enviar.msg.grupo)
if(!isGroupAdmins) return reply(enviar.msg.adm)
clear = `ㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤ
\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\nㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤ
️`
clear2 = `ㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤㅤ\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n🗑️\n❲❗❳ *Lɪᴍᴘᴇᴢᴀ ᴅᴇ Cʜᴀᴛ Cᴏɴᴄʟᴜɪ́ᴅᴀ* ✅`
reply(`*GRUPO FECHADO PARA LIMPEZA* 🗑️`)
miwa.groupSettingUpdate(from, 'announcement')
setTimeout(async() => {
miwa.sendMessage(from, {text: clear})
}, 1000)//msg 1
setTimeout(async() => {
miwa.sendMessage(from, {text: clear})
}, 4000)//msg 2
setTimeout(async() => {
miwa.sendMessage(from, {text: clear})
}, 7000)//msg 3
setTimeout(async() => {
miwa.sendMessage(from, {text: clear})
}, 10000)// msg 4
setTimeout(async() => {
miwa.sendMessage(from, {text: clear})
}, 13000)//msg 5
setTimeout(async() => {
miwa.sendMessage(from, {text: clear})
}, 16000)//msg 6
setTimeout(async() => {
miwa.sendMessage(from, {text: clear})
}, 19000)//msg 7
setTimeout(async() => {
miwa.sendMessage(from, {text: clear})
}, 22000)//msg 8
setTimeout(async() => {
miwa.sendMessage(from, {text: clear})
}, 25000)//msg 9
setTimeout(async() => {
miwa.sendMessage(from, {text: clear2})
}, 28000)//msg 10
setTimeout(async() => {
miwa.sendMessage(from, {text: `*LIMPEZA CONCLUÍDA* ✅`})
miwa.groupSettingUpdate(from, 'not_announcement')
}, 30000)
break

case 'limpar2':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
clear = `🗑️\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n🗑️\n❲❗❳ *Lɪᴍᴘᴇᴢᴀ ᴅᴇ Cʜᴀᴛ Cᴏɴᴄʟᴜɪ́ᴅᴀ* ✅`
await miwa.sendMessage(from, {text: clear}, {quoted: selokawa, contextInfo : { forwardingScore: 500, isForwarded:true}})
break

case 'd_':
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.message.buttonsResponseMessage.contextInfo.stanzaId, participant: botNumber}})
break


case 'envpv':
case 'pv':{
if(!isGroup) return reply("Somente em grupos!")
if(!menc_prt) return reply("Marque uma mídia ou uma mensagem, para que eu possa-lhe enviar em seu privado o que for pedido.")
var DFC = "";
var rsm = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
var pink = isQuotedImage ? rsm?.imageMessage: info.message?.imageMessage
var blue = isQuotedVideo ? rsm?.videoMessage: info.message?.videoMessage
var purple = isQuotedDocument ? rsm?.documentMessage: info.message?.documentMessage
var yellow = isQuotedDocW ? rsm?.documentWithCaptionMessage?.message?.documentMessage: info.message?.documentWithCaptionMessage?.message?.documentMessage
var aud_d = isQuotedAudio ? rsm.audioMessage : ""
var figu_d = isQuotedSticker ? rsm.stickerMessage : ""
var red = isQuotedMsg && !aud_d && !figu_d && !pink && !blue&& !purple && !yellow? rsm.conversation: info.message?.conversation
var green = rsm?.extendedTextMessage?.text || info?.message?.extendedTextMessage?.text
if(pink && !aud_d && !purple) {
var DFC = pink
pink.caption = q.length > 1 ? "Prontinho  🤍🫡" :pink.caption.replace(new RegExp(prefix+command, "gi"), `Prontinho  🤍🫡`)
pink.image = {url: pink.url}
} else if(blue && !aud_d && !purple) {
var DFC = blue  
blue.caption = q.length > 1 ? "Prontinho  🤍🫡"+q.trim() :blue.caption.replace(new RegExp(prefix+command, "gi"), `Prontinho  🤍🫡`).trim()
blue.video = {url: blue.url}
} else if(red && !aud_d && !purple) {
black = {}
black.text = red.replace(new RegExp(prefix+command, "gi"), `Prontinho  🤍🫡`).trim()
var DFC = black
} else if(!aud_d && !figu_d && green && !purple && !purple) {
brown = {}
brown.text = green.replace(new RegExp(prefix+command, "gi"), `Prontinho  🤍🫡`).trim()
var DFC = brown
} else if(purple) {
var DFC = purple
purple.document = {url: purple.url}
} else if(yellow && !aud_d) {
var DFC = yellow 
yellow.caption = q.length > 1 ? "Prontinho  🤍🫡"+q.trim() :yellow.caption.replace(new RegExp(prefix+command, "gi"), `Prontinho  🤍🫡`).trim()
yellow.document = {url: yellow.url}
} else if(figu_d && !aud_d) {
var DFC = figu_d
figu_d.sticker = {url: figu_d.url}
} else if(aud_d) {
var DFC = aud_d
aud_d.audio = {url: aud_d.url}
aud_d.ptt = true
}
reply("mandei, olha meu privado. 💞")
await miwa.sendMessage(sender, DFC, {quoted: selokawa}).catch(e => {
console.log(e)
})
}
break


case 'doc':
case 'docfake':
try {
sprd = "|"
if(!q) return reply(`${prefix + command} exemplo${sprd}500${sprd}apk\n-\nOs tipos aceitos por enquanto são: pdf > xml > zip > jpg > ppt > apk > txt > aac > pptx > aac > m4a > mp4 > mp3 > svg > png`)
kls = args.join(' ')
let nomedoc = kls.split(sprd)[0] || `${setting.NomeDoBot}`
let peso = kls.split(sprd)[1] * 1000000 || '1000000'
let mimetyp = kls.split(sprd)[2].replace(" ", "") || 'gif'
let thumbc = kls.split(sprd)[3] || 'https://google.com/'
if(mimetyp.toLowerCase() == 'pdf') mimetyp = 'application/pdf'
if(mimetyp.toLowerCase() == 'apk') mimetyp = 'application/vnd.android.package-archive'
if(mimetyp.toLowerCase() == 'aac') mimetyp = 'audio/aac'
if(mimetyp.toLowerCase() == 'xml') mimetyp = 'application/xml'
if(mimetyp.toLowerCase() == 'zip') mimetyp = 'application/zip'
if(mimetyp.toLowerCase() == 'jpg') mimetyp = 'image/jpeg'
if(mimetyp.toLowerCase() == 'ppt') mimetyp = 'application/vnd.ms-powerpoint'
if(mimetyp.toLowerCase() == 'pptx') mimetyp = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
if(mimetyp.toLowerCase() == 'mp4') mimetyp = 'video/mp4'
if(mimetyp.toLowerCase() == 'm4a') mimetyp = 'audio/mpeg'
if(mimetyp.toLowerCase() == 'mp3') mimetyp = 'audio/mpeg'
if(mimetyp.toLowerCase() == 'gif') mimetyp = 'image/gif'
if(mimetyp.toLowerCase() == 'png') mimetyp = 'image/png'
if(mimetyp.toLowerCase() == 'svg') mimetyp = 'image/svg+xml'
if(mimetyp.toLowerCase() == 'txt') mimetyp = 'text/plain'
let Messagemdoc = {document: fs.readFileSync('./database/data/docf.txt'), mimetype: mimetyp, jpegThumbnail: await getBuffer(thumbc), fileName: nomedoc, fileLength: peso, headerType: 4, contextInfo:{forwardingScore:999,isForwarded:true}}
await miwa.sendMessage(from, Messagemdoc, {quoted: selokawa})
} catch (err) {
console.log(err)
reply(mess.error())
}
break

case 'deletar': case 'delete': case 'del':  case 'd':
if(!menc_prt) return reply("Marque a mensagem do usuário que deseja apagar, do bot ou de alguém.")
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.message.extendedTextMessage.contextInfo.stanzaId, participant: menc_prt}})
break

case 'ususticker': case 'us':
if(!isGroup) return mention(privateCmd(sender, prefix+command, `"não encontrado"`, 0))
if(!menc_os2) return reply(`Marque a pessoa de quem você quer transformar a foto de perfil em figurinha...`)
///////////PEGAR A FOTO DO USUÁRIO/////////////
try {
fotoDePerfilDoMath = await miwa.profilePictureUrl(`${menc_os2.split('@')[0]}@c.us`, 'image')
} catch {
return reply("Usuário está sem foto de perfil ❌")
}
//////////////GERAR LINK DA FOTO////////////////
try {
shortpc = await axios.get(`https://tinyurl.com/api-create.php?url=${fotoDePerfilDoMath}`);
matheuzinho = shortpc.data
} catch {
return reply("Falha ao tentar converter ❌")
}
//////////////FAZER A FIGURINHA/////////////////
reply(`❪∘̥⃟⸽⃟𝙲𝚘𝚗𝚟𝚎𝚛𝚝𝚎𝚗𝚍𝚘 𝙴𝚖 𝙵𝚒𝚐𝚞𝚛𝚒𝚗𝚑𝚊∘̥⃟৴▸`)
sendStickerFromUrl(from, matheuzinho)
break

case 'fundobemvindo':
case 'fundobv':  
if(!SoDono && !isnit && !info.key.fromMe) return reply(mess.onlyOwner())
if(!isQuotedImage) return reply("Marque uma imagem..")
reply('Você deve marcar uma imagem com esse comando, se não for de primeira, tente novamente, ok? ')
if((isMedia && !info.message.videoMessage || isQuotedImage || isQuotedVideo ) && !q.length <= 1) {
boij = isQuotedImage || isQuotedVideo ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info
owgi = await getFileBuffer(boij, 'image')
res = await upload(owgi)
logoslink.fundo1 = res
fs.writeFileSync("./configs/links_img.json", JSON.stringify(logoslink, null, 2));
reply(`A imagem de bem vindo foi alterado com sucesso para: ${res}`)
}
break

case 'fundosaiu':
if(!SoDono && !isnit && !info.key.fromMe) return reply(mess.onlyOwner())
if(!isQuotedImage) return reply("Marque uma imagem..")
reply('Você deve marcar uma imagem com esse comando, se não for de primeira, tente novamente, ok? ')
if((isMedia && !info.message.videoMessage || isQuotedImage || isQuotedVideo ) && !q.length <= 1) {
boij = isQuotedImage || isQuotedVideo ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info
owgi = await getFileBuffer(boij, 'image')
res = await upload(owgi)
logoslink.fundo2 = res
fs.writeFileSync("./configs/links_img.json", JSON.stringify(logoslink, null, 2));
reply(`A imagem de saiu foi alterado com sucesso para: ${res}`)
}
break


case 'logomenu':
if(!SoDono) return reply(enviar.msg.dono)
if(!isQuotedImage) return reply("Marque uma imagem")
if((isMedia && !info.message.videoMessage || isQuotedImage) && !q.length <= 1) { 
reply(`Calma ae, tem muitos comandos usando essa foto... Tô trocando aqui`)
boij = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
owgi = await getFileBuffer(boij, 'image')
res = await upload(owgi)
ftlogo.ftmenu2 = res
fs.writeFileSync('./configs/logos.json', JSON.stringify(ftlogo, null, 2))
reply(`A foto do menu l foi alterada com sucesso para: ${ftlogo.ftmenu2}`)
} else {
reply(`Mande uma imagem com o comando ${prefix + command} para trocar a foto do menu principal...`)
}
break

case 'fotomenu':
if(!SoDono) return reply(enviar.msg.dono)
if(!isQuotedImage) return reply("Marque uma imagem")
if((isMedia && !info.message.videoMessage || isQuotedImage) && !q.length <= 1) { 
reply(`Calma ae, tem muitos comandos usando essa foto... Tô trocando aqui`)
boij = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
owgi = await getFileBuffer(boij, 'image')
res = await upload(owgi)
ftlogo.ftmenu = res
fs.writeFileSync('./configs/logos.json', JSON.stringify(ftlogo, null, 2))
reply(`A foto do menu principal foi alterada com sucesso para: ${ftlogo.ftmenu}`)
} else {
reply(`Mande uma imagem com o comando ${prefix + command} para trocar a foto do menu principal...`)
}
break

case 'fotomenu2':
if(!SoDono) return reply(enviar.msg.dono)
if(!isQuotedImage) return reply("Marque uma imagem")
if((isMedia && !info.message.videoMessage || isQuotedImage) && !q.length <= 1) { 
reply(`Calma ae, tem muitos comandos usando essa foto... Tô trocando aqui`)
boij = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
owgi = await getFileBuffer(boij, 'image')
res = await upload(owgi)
ftlogo.ftmenu2 = res
fs.writeFileSync('./configs/logos.json', JSON.stringify(ftlogo, null, 2))
reply(`A foto do menu principal foi alterada com sucesso para: ${ftlogo.ftmenu2}`)
} else {
reply(`Mande uma imagem com o comando ${prefix + command} para trocar a foto do menu principal...`)
}
break

case 'fotoping': case 'logoping':
if(!SoDono) return reply(enviar.msg.dono)
if(!isQuotedImage) return reply("Marque uma imagem")
if((isMedia && !info.message.videoMessage || isQuotedImage) && !q.length <= 1) { 
reply(`Calma ae, tem muitos comandos usando essa foto... Tô trocando aqui`)
boij = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
owgi = await getFileBuffer(boij, 'image')
res = await upload(owgi)
ftlogo.ftping = res
fs.writeFileSync('./configs/logos.json', JSON.stringify(ftlogo, null, 2))
reply(`A foto do ping foi alterada com sucesso para: ${ftlogo.ftping}`)
} else {
reply(`Mande uma imagem com o comando ${prefix + command} para trocar a foto do menu principal...`)
}
break

case 'fotoping2': case 'logoping2':
if(!SoDono) return reply(enviar.msg.dono)
if(!isQuotedImage) return reply("Marque uma imagem")
if((isMedia && !info.message.videoMessage || isQuotedImage) && !q.length <= 1) { 
reply(`Calma ae, tem muitos comandos usando essa foto... Tô trocando aqui`)
boij = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
owgi = await getFileBuffer(boij, 'image')
res = await upload(owgi)
ftlogo.ftping2 = res
fs.writeFileSync('./configs/logos.json', JSON.stringify(ftlogo, null, 2))
reply(`A foto do ping foi alterada com sucesso para: ${ftlogo.ftping2}`)
} else {
reply(`Mande uma imagem com o comando ${prefix + command} para trocar a foto do menu principal...`)
}
break

case 'antiligar':
case 'antiligacao':  
case 'antiligação':  
if(!SoDono) return reply(mess.onlyOwner())
if(!isAnticall) {
nescessario.anticall = true
setNes(nescessario)
reply(`O anti ligação foi ativado com sucesso. Caso alguém efetue uma ligação para o bot será bloqueado.`)
} else if(isAnticall) {
nescessario.anticall = false
setNes(nescessario)
reply('O anti ligação foi desativado com sucesso.')
}
break

case 'botoes':
case 'button':  
case 'buttons':  
if(!SoDono) return reply(mess.onlyOwner())
if(!isButtons) {
nescessario.botoes = true
setNes(nescessario)
reply(`O botões foi ativado com sucesso Usa com sabedoria.`)
} else if(isButtons) {
nescessario.botoes = false
setNes(nescessario)
reply('Os Botões foi desativado com sucesso.')
}
process.exit();
console.log(colors.red("Reiniciando Bot pra desativação ou ativação de Button"));
break

case 'antipv':  
if(!SoDono) return reply(mess.onlyOwner())
if(!isAntiPv) {
nescessario.antipv = true
setNes(nescessario)
reply(`Antipv ativado com sucesso, caso alguém enviar mensagem para mim, irei bloquear!`)
} else if(isAntiPv) {
nescessario.antipv = false
setNes(nescessario)
reply('A função antipv foi desabilitada com sucesso, agora todos podem me usar no pv.')
}
break

case 'antipv2':
if(!SoDono) return reply(mess.onlyOwner())
if(!isAntiPv2) {
nescessario.antipv2 = true
setNes(nescessario)
reply("Antipv2 ativado com sucesso, o pv pode ser usado, mas não bloquearei, só irei flodar a cada mensagem que ele enviar avisando..")
} else if(isAntiPv2) {
nescessario.antipv2 = false
setNes(nescessario)
reply("Antipv2 desativado com sucesso, agora o meu pv está totalmente liberado.")
}
break

case 'antipv3':
if(!SoDono) return reply(mess.onlyOwner())
if(!isAntiPv3) {
nescessario.antipv3 = true
setNes(nescessario)
reply("Antipv3 ativado com sucesso, irei ignorar todas as mensagens recebidas no pv, exceto: donos e usuários premium..")
} else if(isAntiPv3) {
nescessario.antipv3 = false
setNes(nescessario)
reply("Antipv3 desativado com sucesso, agora responderei todos sem preferência!")
}
break

case 'limitarcmd': case 'limitarcomando': case 'limitecmd':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
dataGp[0].Limitar_CMD = !dataGp[0].Limitar_CMD
setGp(dataGp);
reply(dataGp[0]?.Limitar_CMD ? "Limitador de comandos ativado com sucesso no grupo: "+groupName : "Limitador de comandos desativado no grupo: "+groupName)
break

case 'tempocmd':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!q.trim()) return reply(`Exemplo: ${prefix+command} 120\n60 = 1 minuto\nExemplo que coloquei, com o : ${prefix}limitarcmd ativo, só podera usar comandos a cada 2 minutos\nBoa sorte.`)
dataGp[0].Limit_tempo = q.trim()
setGp(dataGp)
reply(`Tempo limite definido para: ${TimeCount(q.trim())} a cada comando.`)
break

case 'lyrics': case 'letramusica':
if(!q) return reply(`Você esqueceu de colocar após o comando o nome da música...`);
try {
data = await fetchJson(`https://miwa-api.online/api/pesquisa/letramusic?query=${q}&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {text: mess.lyrics(data, II), contextInfo: {externalAdReply: {title: data.resultado.name, body: data.resultado.description, thumbnail: await getBuffer(data.resultado.image), mediaType: 2, sourceUrl: data.resultado.url}}}, {quoted: selokawa});
} catch(error) {
return reply(mess.error())
};
break

case 'polícia': case 'policia':
if(!isGroup) return reply(`> `+enviar.msg.grupo)
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
let chanceDeSucessoPrisao = Math.random();
let prisoes = chanceDeSucessoPrisao < 0.5 ? 1 : 0; // 50% de chance de ser preso
let armas = Math.floor(Math.random() * 3); // Máximo de 2 armas apreendidas
let drogas = Math.floor(Math.random() * 30) + 10; // Quantidade aleatória de drogas
let dinheiroApreendido = Math.floor(Math.random() * 100) + 50; // Valor aleatório de dinheiro apreendido
reply(`Aguarde 9 segundos para ver os resultados da abordagem policial!`);
await delay(9000);
var logoPolicia = "https://telegra.ph/file/c7f96d3366cd1a20e24f5.jpg";
let mensagemPolicia = `┏━── *「️ 👮 𝐏 𝐎 𝐋 𝐈 𝐂 𝐈 𝐀 👮 」*  ─━┓\n│▢ Número de Prisões: ${prisoes}\n│▢ Armas Apreendidas: ${armas}\n│▢ Quantidade de Drogas Apreendidas: ${drogas}\n│▢ Dinheiro Apreendido: R$${dinheiroApreendido},00\n┗━── *「️ 👮 𝐏 𝐎 𝐋 𝐈 𝐂 𝐈 ?? 👮 」*  ─━┛\n${prisoes === 1 ? '[⚠️] Você deixou o traficante escapar!' : '[㕚] Felizmente, o ladrão nao escapou da abordagem policial desta vez.'}`;
miwa.sendMessage(from, { image: { url: `${logoPolicia}` }, caption: mensagemPolicia }, { quoted: info });
AdicionarSaldo(sender, dinheiroApreendido); // Adiciona o dinheiro apreendido ao saldo se não for preso
break;

case 'bbbnews': case 'bbb24news': case 'bbb24': case 'bbb': case 'bigbrother':
if(args[0] === '-fhouse') {
try {
data = await fetchJson(`https://miwa-api.online/api/noticias/bbb24/fora-da-casa?apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: data.resultado[0].image || "https://telegra.ph/file/8cd5cb765008d883ffcc8.jpg"}, caption: data.resultado.map((v, index) => `*${index+1}.* ${v.title}\n• _${v.headline}_\n–\n• Sessão da Notícia: *${capitalizeFirstLetter(v.session)}*\n• Postagem: *${v.posted}*\n• Mais informações: *${v.link}*`).join("\n———\n")}, {quoted: selokawa});
} catch(error) {
return reply(mess.error());
}
} else if(args[0] === '-dhouse') {
try {
data = await fetchJson(`https://miwa-api.online/api/noticias/bbb24/dentro-da-casa?apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: data.resultado[0].image || "https://telegra.ph/file/8cd5cb765008d883ffcc8.jpg"}, caption: data.resultado.map((v, index) => `*${index+1}.* ${v.title}\n• _${v.headline}_\n–\n• Sessão da Notícia: *${capitalizeFirstLetter(v.session)}*\n• Postagem: *${v.posted}*\n• Mais informações: *${v.link}*`).join("\n———\n")}, {quoted: selokawa});
} catch(error) {
return reply(mess.error());
}
} else if(args[0] === '-bigdays') {
try {
data = await fetchJson(`https://miwa-api.online/api/noticias/bbb24/bigdays?apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: data.resultado[0].image || "https://telegra.ph/file/8cd5cb765008d883ffcc8.jpg"}, caption: data.resultado.map((v, index) => `*${index+1}.* ${v.title}\n• _${v.headline}_\n–\n• Sessão da Notícia: *${capitalizeFirstLetter(v.session)}*\n• Postagem: *${v.posted}*\n• Mais informações: *${v.link}*`).join("\n———\n")}, {quoted: selokawa});
} catch(error) {
return reply(mess.error());
}
} else {
reply(`🪩 - Big Brother Brasil [BBB24] - 👨🏼‍🤝‍👨🏻\n• Usando o comando de forma errada, as opções disponíveis são:\nObs: Todos os dados são retornados do *Gshow*, site oficial da emissora.\n—\n*1.* _${prefix+command}_ *-fhouse* _→_ Esta opção retornará todas as notícias fora da casa as mais recentes de preferência.\n\n*2.* _${prefix+command}_ *-dhouse* _→_ A opção "-dhouse" retorna todas as ocorrências postadas de dentro da casa recentemente.\n\n*3.* _${prefix+command}_ *-bigdays* → Essa opção tem a função de mostrar os dias de votações, entre outros(as)...`);
};
break

case 'blockuser':
if(!SoDono  && !isnit && !issupre && !ischyt && !info.key.fromMe) return reply(mess.onlyOwner())
if(!q.length > 6) return reply("Marque o @ do usuário que deseja bloquear de ele utilizar os comandos, ou o número da fórma que copiar...")
var blcp = q.replace(new RegExp("[()+-/ @+/]", "gi"), "")+"@s.whatsapp.net"
var numblc = ban.indexOf(blcp)
if(numblc >= 0) return reply('*Esse número já esta incluso na lista de bloqueio.*')
ban.push(blcp)
fs.writeFileSync('./database/usuarios/banned.json', JSON.stringify(ban))
await miwa.sendMessage(from, {text: mess.bannedMessage(blcp), mentions: [blcp]})
break

case 'iptv': {
try {
const response = await fetch("https://rexapi.com.br/api/v2/gerar-iptv");
const data = await response.json();

if (data.status === "success") {
let legenda = `📺 *Gerador de IPTV — 7x’ Community*\n\n` +
`✅ *SUCESSO*\n\n` +
`• Status: ${data.status}\n` +
`• Code: ${data.code}\n` +
`• Dev: ${data.Dev}\n` +
`• DNS: ${data.dns}\n` +
`• Usuário: ${data.username}\n` +
`• Senha: ${data.password}\n` +
`• Conexões: ${data.connections}\n` +
`• Pacote: ${data.package}\n` +
`• Criado em: ${data.createdAtFormatted}\n` +
`• Expira em: ${data.expiresAtFormatted}\n\n` +
`©️ Miwa Beta — Gerador de IPTV`;

await miwa.sendMessage(from, {
image: { url: ftlogo.ftmenu },
caption: legenda
}, { quoted: info });

} else {
let legenda = `❌ *Erro ao gerar IPTV*\n\n` +
`• Status: ${data.status}\n` +
`• Code: ${data.code}\n` +
`• Dev: ${data.Dev}\n` +
`• Mensagem: ${data.message}\n`;

await miwa.sendMessage(from, {
image: { url: ftlogo.ftmenu },
caption: legenda
}, { quoted: info });
}} catch (e) {
await reply(from, { text: `⚠️ Erro interno ao processar requisição:\n${e.message}` }, info);
}}
break;

case 'unblockuser':
if(!SoDono  && !isnit && !issupre && !ischyt && !info.key.fromMe) return reply(mess.onlyOwner())
if(!q.length > 6) return reply("Marque o @ do usuário que deseja desbloquear pra ele utilizar os comandos, ou o número da fórma que copiar...")
var blcp = q.replace(new RegExp("[()+-/ @+/]", "gi"), "")+"@s.whatsapp.net"
var numbl = ban.indexOf(blcp)
if(numbl < 0) return reply('*Esse número não está incluso na lista de bloqueados.*')
pesquisar = blcp
processo = ban.indexOf(pesquisar)
while(processo >= 0){
ban.splice(processo, 1)
processo = ban.indexOf(pesquisar)
}
fs.writeFileSync('./database/usuarios/banned.json', JSON.stringify(ban))
await miwa.sendMessage(from, {text: mess.unbannedMessage(blcp), mentions: [blcp]})
break

case 'acess':
if(!SoDono && !isnit && !issupre && !ischyt) return reply(mess.onlyOwner())
teks = body.slice(7)
await exec(teks, async(err, stdout) => {
if(err) return await miwa.sendMessage(from, {text: `root@AKAMOficial:~ ${err}`}, {quoted: selokawa})
if(stdout) return await miwa.sendMessage(from, {text: stdout})
})
break

case 'execut':
if(!SoDono  && !isnit && !issupre && !ischyt) return reply(mess.onlyOwner())
try {
return eval(`(async() => { ${args.join(' ')}})()`)
} catch(error) {
await miwa.sendMessage(from, {text: `${error}`}, {quoted: selokawa})
}
break

case 'exec':
if(!SoDono  && !isnit && !issupre && !ischyt) return
try{
paramsQuoted = info.message.extendedTextMessage.contextInfo.quotedMessage.conversation || info.message.extendedTextMessage.contextInfo.quotedMessage.extendedTextMessage.text;	
return await eval(`${paramsQuoted}`)
console.log(`[EXEC]~> ${paramsQuoted}`)
}catch(e){
reply(e)
}
break

case 'sender':
bla = isGroup ? info.key.participant : info.key.remoteJid
reply(bla)
break

                  
case 'gtts':
try {
if (args.length < 1) return await miwa.sendMessage(from,{text: `Cade o texto?, digite algo Exemplo:\n${prefix}gtts PT Oi`}, {quoted: selokawa})
const gtts = require('./arquivos//funcoes/gtts.js')(args[0])
if (args.length < 2) return await miwa.sendMessage(from, {text: 'Falta colocar o código do idioma!'}, {quoted: selokawa})
dtt = body.slice(8)
ranm = getRandom('.mp3')
rano = getRandom('.ogg')
if(dtt.length > 200) return reply('Para reduzir spam o máximo de letras permitidas são 200!')
gtts.save(ranm, dtt, async function() {
await exec(`ffmpeg -i ${ranm} -ar 48000 -vn -c:a libopus ${rano}`, async(err) => {
await miwa.sendMessage(from, {audio: fs.readFileSync(ranm), ptt:true, mimetype: "audio/mpeg"}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.error())
})
DLT_FL(ranm); DLT_FL(rano)
})
})
} catch(error) {
return reply(mess.error())
}
break

case 'tagme':
const tagme = `@${sender.split("@")[0]} ✔️`
await mentions(tagme, [sender], true)
break

case 'avalie':
if(q.length < 1) return reply(`Exemplo: *${prefix}avalie* _“Bot muito bom, parabéns.”_`);
if(q.length > 400) return reply(`Você *utrapassou* o máximo de 400 caracteres.`);
await sendMentions(nmrdn, `📚🤍 *[Avaliação]* - Recebi uma avaliação do(a) usuário(a): *@${sender.split("@")[0]}*\n- Detalhes: _“${q}”_`);
await sendMentions(from, `Olá *@${sender.split("@")[0]}*, enviei sua avaliação para um dos meus superiores! Agradeço pelo uso contínuo de mim e pela avaliação, vamos melhorar a cada dia sempre! 🤍🤖`);
break

case 'bug':
if(q.length < 1) return reply('Campo vázio? Por favor, descreva o erro ocorrido para ser solucionado pela minha equipe!');
if(q.length > 800) return reply(`Você *utrapassou* o máximo de 800 caracteres.`);
await sendMentions(nmrdn, `🤖❌️ [ERROR] - O(a) usuário(a) *@${sender.split("@")[0]}* relatou a ocorrência de um erro ao utilizar um comando.\n- Detalhes: _“${q}”_`);
reply('Mensagem enviada ao meu superior, se enviar muitas mensagens repetida por zueiras, você será banido(a) de usar os comandos do bot.');
break

case 'sugestão': case 'sugestao':
if(q.length < 1) return reply(`Exemplo: *${prefix}sugestao* _“Opa, crie um comando tal, que ele funcione de tal maneira, isso será muito bom, não só pra mim, mas pra vários fazer isso..”_`)
if(q.length > 800) return reply(`Você *utrapassou* o máximo de 800 caracteres.`);
await sendMentions(nmrdn, `📮🤍 *[Sugestões]* - Sugestões de novos comandos, enviado pelo(a) usuário(a): *@${sender.split("@")[0]}*\n- Detalhes recebidos: _“${q}”_`);
reply("Mensagem enviada ao meu dono, obrigado pela sugestão, tentar ouvir o máximo possível de sugestões.");
break

case 'modoaluguel': case 'aluguel': case 'modorent':
if(!isGroup) return reply(mess.onlyGroup())
if(!SoDono) return reply(mess.onlyOwner())
if(args.length < 1) return reply('Aviso: 1 para ativar, 0 para desativar este recurso de forma global.')
if(Number(args[0]) === 1) {
if(isModoAluguel) return reply('Atualmente este modo já está ativado de forma global...')
nescessario.modo_aluguel = true
setNes(nescessario)
reply('Ativou com sucesso o modo aluguel global, agora todos os grupos que o bot está devem ser registrados para o bot funcionar perfeitamente para todos os participantes/adms do grupo, com meus proprietários não haverá nenhuma restrição de uso.')
} else if(Number(args[0]) === 0) {
if(!isModoAluguel) return reply('O modo aluguel global não está ativo na configuração.')
nescessario.modo_aluguel = false
setNes(nescessario)
reply('O modo aluguel foi desativado com sucesso, agora todos os comandos estarão funcionando para todos os participantes e adminstradores do grupo, sem a precisão de registrar o grupo no aluguel.')
} else {
reply('Aviso: 1 para ativar, 0 para desativar este recurso de forma global.')
}
break


case 'blocklist':
if(ban.length == 0) return reply(`Existe *0* user(s) bloqueado(s), ou seja, não existe ninguém.`)
tkks = `[Total: *${ban.length}*] - Lista de Usuários bloqueados pelo julgamento do(s) donos(as):\n–\n`
tkks += ban.map((v, index) =>  `\t• [ *N° ${index+1}* ] - Usuário: @${v.split('@')[0]}`).join('\n–\n')
await miwa.sendMessage(from, {text: tkks.trim(), mentions: ban}, {quoted: selokawa})
break

case 'blockcmdgp':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
tp = args.join(" ")
if(tp.includes("blockcmd blockcmd") || (tp.includes("blockcmd  blockcmd"))) return reply(`Tá louco maluco?, Quer banir o comando de bloquear comando?`)
if(getComandoBlock(from).includes(args[0]))return reply('Este comando já está bloqueado.')
await addComandos(from, args[0])
reply(`O comando *${args[0]}* foi bloqueado no grupo com sucesso.`)
break

case 'unblockcmdgp':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
tp = args.join(" ")
if(tp.includes("blockcmd unblockcmd") || (tp.includes("blockcmd  unblockcmd"))) return reply(`Tá louco maluco?, Quer banir o comando de desbloquear comando?`)  
if(!getComandoBlock(from).includes(args[0])) return reply('Este comando já está desbloqueado.')
await deleteComandos(from, args[0])
reply(`O comando *${args[0]}* foi desbloqueado com sucesso no grupo.`)
break

case 'listblockcmdgp': case 'listbcmdgp':
if(!isGroup) return reply(mess.onlyGroup());
if(getComandoBlock(from).length == 0) return reply("Não existe ainda nenhum *comando bloqueado* neste grupo.");
tkks = `[Total: *${getComandoBlock(from).length}*] - Comandos bloqueados pelo adminstrador(s) do grupo:\n–\n`
tkks += getComandoBlock(from).map((v, index) =>  `\t• [ *N° ${index+1}* ] - Comando: ${prefix + getComandoBlock(from)[v]}`).join('\n–\n')
await miwa.sendMessage(from, {text: tkks.trim()}, {quoted: selokawa})
break

case 'blockcmdg':
if(!SoDono) return reply(mess.onlyOwner())
tp = args.join(" ")
if(tp.includes("blockcmdg blockcmdg") || (tp.includes("blockcmdg  blockcmdg"))) return reply(`Tá louco maluco? Não tem como adicionar o mesmo comando.`)
if(isBlockCmdG.includes(args[0])) return reply('Este comando já está incluso na lista de *comandos bloqueados global*.')
isBlockCmdG.push(args[0])
fs.writeFileSync('./configs/nescessario.json', JSON.stringify(nescessario, null, 2))
reply(`O comando *${args[0]}* foi adicionado na lista de comandos bloqueados global.`)
break

case 'unblockcmdg':
if(!SoDono) return reply(mess.onlyOwner())
tp = args.join(" ")
if(tp.includes("unblockcmdg unblockcmdg") || (tp.includes("unblockcmdg  unblockcmdg"))) return reply(`Tá louco maluco? Não tem como desbloquear o mesmo comando.`)  
if(!isBlockCmdG.includes(args[0])) return reply('Este comando não está incluso na lista de *cmds bloqueados global*.')
var ab = isBlockCmdG.indexOf(args[0])
isBlockCmdG.splice(ab, 1)
fs.writeFileSync('./configs/nescessario.json', JSON.stringify(nescessario, null, 2))
reply(`O comando *${args[0]}* foi tirado da lista de cmds bloqueados global.`)
break

case 'listbcmdglobal':
if(isBlockCmdG.length == 0) return reply("Não existe nenhum *comando bloqueado* na lista.")
tkks = `[Total: *${isBlockCmdG.length}*] - Lista de comandos bloqueados pelo(s) meus proprietários:\n–\n`
tkks += isBlockCmdG.map((v, index) =>  `\t• [ *N° ${index+1}* ] - Comando: ${prefix+v}`).join('\n–\n')
await miwa.sendMessage(from, {text: tkks.trim()}, {quoted: selokawa})
break

case 'gimage':
try {
if(!q.trim()) return reply(`Exemplo: ${prefix+command} naruto`)
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/google-img?nome=${q}&apikey=${API_KEY_BRONXYS}`);
miwa.sendMessage(from, {image: {url: ABC[Math.floor(Math.random() * ABC.length)].url}}).catch(() => {
return reply("Erro..");
})
} catch (e) {
return reply("Erro..");
}
break;

case "fotoperfil":
if(!isGroup) return reply(mess.onlyGroup())
miwa.sendMsg = await miwa.sendMessage(from, {react: {text: `😎`, key: info.key}})
const { fotosperfilzin } = require('./database/mídias/fotosperfil.js')
var fotosperfilzi = fotosperfilzin[Math.floor(Math.random() * fotosperfilzin.length)]
votoss = Math.floor(Math.random() * 1000)
try {
menux = (`❯❯ 𝐌𝐈𝐖𝐀 𝐁𝐄𝐓𝐀 - FOTOS PARA PERFIL ❮❮\n\n*❒᭄➭ Fonte:* Internet \n*❒᭄➭ Coleção:* MIWA BOT Oficial\n*❒᭄➭ Curtidas:* ${votoss}
*❒᭄➭ Categoria:* fotos perfil`)
mimis = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
let bxx = { 
image: {url: (fotosperfilzi)},
caption: menux,gifPlayback: true,footer: '',headerType: 4}; miwa.sendMessage(from, bxx, {quoted: selokawa});} catch (e) {reply("ৡৢ͜͡𝔬⃝Ocorreu um Erro ao Executar a Função, Erro: =>"+e);}
reply(`ৡৢ͜͡𝔬⃝Certo ${pushname} o comando ${command} Está Sendo Enviado...`)
break;

case "fotoperfil2":
if(!isGroup) return reply(mess.onlyGroup())
miwa.sendMsg = await miwa.sendMessage(from, {react: {text: `😎`, key: info.key}})
const { perfilzinn } = require('./database/mídias/fotosperfil2.js')
var perfilzin = perfilzinn[Math.floor(Math.random() * perfilzinn.length)]
votoss = Math.floor(Math.random() * 1000)
try {
menux = (`❯❯ 𝐌𝐈𝐖𝐀 𝐁𝐄𝐓𝐀 - FOTOS PARA PERFIL ❮❮\n\n*❒᭄➭ Fonte:* Internet \n*❒᭄➭ Coleção:* MIWA BOT Oficial\n*❒᭄➭ Curtidas:* ${votoss}
*❒᭄➭ Categoria:* fotos perfil`)
mimis = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
let bxx = { 
image: {url: (perfilzin)},
caption: menux,gifPlayback: true,footer: '',headerType: 4}; miwa.sendMessage(from, bxx, {quoted: selokawa});} catch (e) {reply("ৡৢ͜͡𝔬⃝Ocorreu um Erro ao Executar a Função, Erro: =>"+e);}
reply(`ৡৢ͜͡𝔬⃝Certo ${pushname} o comando ${command} Está Sendo Enviado...`)
break;

case "fotoperfil3":
if(!isGroup) return reply(mess.onlyGroup())
miwa.sendMsg = await miwa.sendMessage(from, {react: {text: `😎`, key: info.key}})
const { perfilzinnzz } = require('./database/mídias/fotosperfil3.js')
var perfilzinnz = perfilzinnzz[Math.floor(Math.random() * perfilzinnzz.length)]
votoss = Math.floor(Math.random() * 1000)
try {
menux = (`❯❯ 𝐌𝐈𝐖𝐀 𝐁𝐄𝐓𝐀 - FOTOS PARA PERFIL ❮❮\n\n*❒᭄➭ Fonte:* Internet \n*❒᭄➭ Coleção:* MIWA BOT Oficial\n*❒᭄➭ Curtidas:* ${votoss}
*❒᭄➭ Categoria:* fotos perfil`)
mimis = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
let bxx = { 
image: {url: (perfilzinnz)},
caption: menux,gifPlayback: true,footer: '',headerType: 4}; miwa.sendMessage(from, bxx, {quoted: selokawa});} catch (e) {reply("ৡৢ͜͡𝔬⃝Ocorreu um Erro ao Executar a Função, Erro: =>"+e);}
reply(`ৡৢ͜͡𝔬⃝Certo ${pushname} o comando ${command} Está Sendo Enviado...`)
break;

case "fotoperfil4":
if(!isGroup) return reply(mess.onlyGroup())
miwa.sendMsg = await miwa.sendMessage(from, {react: {text: `😎`, key: info.key}})
const { perfilzinnff } = require('./database/mídias/fotosperfil4.js')
var perfilzinnf = perfilzinnff[Math.floor(Math.random() * perfilzinnff.length)]
votoss = Math.floor(Math.random() * 1000)
try {
menux = (`❯❯ 𝐌𝐈𝐖𝐀 𝐁𝐄𝐓𝐀 - FOTOS PARA PERFIL ❮❮\n\n*❒᭄➭ Fonte:* Internet \n*❒᭄➭ Coleção:* MIWA BOT Oficial\n*❒᭄➭ Curtidas:* ${votoss}
*❒᭄➭ Categoria:* fotos perfil`)
mimis = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
let bxx = { 
image: {url: (perfilzinnf)},
caption: menux,gifPlayback: true,footer: '',headerType: 4}; miwa.sendMessage(from, bxx, {quoted: selokawa});} catch (e) {reply("ৡৢ͜͡𝔬⃝Ocorreu um Erro ao Executar a Função, Erro: =>"+e);}
reply(`ৡৢ͜͡𝔬⃝Certo ${pushname} o comando ${command} Está Sendo Enviado...`)
break;


case 'packsticker': 
if (isGroup) reply(`> As figurinhas estão sendo enviadas no pv, por motivo de segurança e flood em grupos, aguarde um pouco.`)
{
 if (info.key.fromMe) return 
var zeltas =['> aguarde...','aqui está seu pack bb 🤭💫','aguarde seu sticker','enquanto isso vai um café?☕️','aguarde um pouco']
var zalts = zeltas[Math.floor(Math.random() * zeltas.length)]
var badin =['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28','29','30','31','32','33','34','35','36','37','38','39','40','42','43','44','45','46','47','48','49','50','51','52','53','54','55','56','57','58','59','60','61','62','63','64','65','66','67','68','69','70','71','72','73','74','75','76','77','78','79','80','81','82','83','84','85','86','88','88','89','90','91','92','93','94','95','96','97','98','99','100','101','102','103','104','105','106','107','108','109','110','111','112','113','114','115']
var oto = badin[Math.floor(Math.random() * zeltas.length)]
var bladin =['115','114','113','112','111','110','109','108','107','106','105','104','103','102','101','100','99','98','97','96','95','94','93','39','29','19','09','98','88','88','68','58','48','38','28','18','08','97','87','77','67','57','47','37','27','17','07','96','86','76','66','56','46','36','26','16','06','95','85','75','65','55','45','35','25','15','05','94','84','74','64','54','44','34','24','04','93','83','73','63','53','43','33','23','13','03','92','82','72','62','52','42','32','22','12','02','91','81','71','61','51','41','31','21','11','01','9','8','7','6','5','4','3','2','1']
var otu = bladin[Math.floor(Math.random() * zeltas.length)]
var bdin =['64','65','66','67','68','69','70','71','72','73','74','75','76','77','78','79','80','81','82','83','84','85','86','88','88','89','90','91','92','93']
var o = bdin[Math.floor(Math.random() * zeltas.length)]
var badn =['111','122','113','41','15','62','97','18','19','120','131','112','103','14','12','116','17','18','29','10','21','12','86','88','88','89','90','91','92','93','94','95','96','97','98','99','100','101','102','103']
var oo = badn[Math.floor(Math.random() * zeltas.length)]
reply(`${zalts}`);
miwa.sendMessage(sender, {sticker: fs.readFileSync(`./database/mídias/fig/pack/${oto}.webp`)}, {quoted: selokawa});
miwa.sendMessage(sender, {sticker: fs.readFileSync(`./database/mídias/fig/pack/${otu}.webp`)}, {quoted: selokawa});
miwa.sendMessage(sender, {sticker: fs.readFileSync(`./database/mídias/fig/pack/${oo}.webp`)}, {quoted: selokawa});
miwa.sendMessage(sender, {sticker: fs.readFileSync(`./database/mídias/fig/pack/${o}.webp`)}, {quoted: selokawa});
}
break

case 'escolha':
var opcoes = q.split("/");
if (opcoes.length < 2) return reply(`Ex.: *${prefix+command} pizza/hambúrguer/sushi*`)
var escolhido = opcoes[Math.floor(Math.random() * opcoes.length)];
await reply(`🤔 Eu escolho: *${escolhido}*`);
break

case 'forca': case 'startforca':
if(!isGroup) return reply(enviar.msg.grupo)
reagir(from, "🎗")
if(!existSomeWordForcaGame) return reply(`Não há palavras na database da bot para seres distribuidas... Chame o dono da bot para ele adicionar mais palavras 🥰`)
if(isForcaGame(from)) {
reply(`🎗 Há uma sessão em andamento... Use ${prefix}fc para responder ou ${prefix}rrfc para reiniciar`)
await sleep(5000)
return sendTextForcaGame(reply, prefix, from)
}
startForcaGame(reply, prefix, from)
break

case 'myforca': case 'minhaforca': case 'myf':
addUsuarioForca(sender)
try {//By: 𖧄 KAWAKI MOD DOMINA 𖧄
const profilePicUrl = await miwa.profilePictureUrl(`${sender.split('@')[0]}@c.us`, 'image')
const response = await axios.get(profilePicUrl, {
responseType: 'arraybuffer',
headers: {
'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3'
}
})
if (response.status === 200) {
const buffer = Buffer.from(response.data, 'binary')
ppimg = await upload(buffer)
} else {
throw new Error(`Erro ao obter a imagem: ${response.status}`)
}
} catch (e) {
console.log("Erro ao obter a imagem de perfil:", e.message)
ppimg = semfoto
}
sendUrlText(from, getUsuDatabaseForca(sender, barrinha), pushname, ``, ppimg, `https://wa.me/`+sender.split("@")[0], selo)
break

case 'fc':
if(!isGroup) return reply(enviar.msg.grupo)
if(!isForcaGame(from)) return reply(`Não há nenhum jogo em andamento... Para começar, use ${prefix}forca`)
if(!q) return reply(`Retore após o comando a letra ou a palavra toda da forca, ex:
${prefix+command} ${randomLetra.toLowerCase()}`)
jogarLetraForcaGame(mention, from, sender, prefix, q)
break

case 'rfc': case 'rrfc':
if(!isGroup) return reply(enviar.msg.grupo)
if(!isGroupAdmins) return reply(enviar.msg.adm)
if(!isForcaGame(from)) return reply(`Não há nenhum jogo em andamento... Para começar, use ${prefix}forca`)
if(command == "rrfc") return restartForcaGame(reply, prefix, from)
resetForcaGame(from)
reply(`🧸 Partida de forca encerrada com sucesso..`)
break

case 'vdddsf': {
  if (!isGroup) return reply("Só em grupo")
  const { vdddsf, filePath } = loadVdddsf()

  if (!vdddsf.some(e => e.idgp === from)) {
    vdddsf.push({ idgp: from, jogadores: [] })
    fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
  }

  let BC = vdddsf.findIndex(a => a.idvd === "kawakizinho")
  if (vdddsf[BC].verdades.length <= 1 || vdddsf[BC].desafios.length <= 1) {
    return reply(`É necessário ao menos duas verdades e dois desafios para iniciarmos... ${SoDono ? `Use ${prefix}envvdd e ${prefix}envdsf` : ``}`)
  }

  let AB = vdddsf.findIndex(b => b.idgp === from)
  let jogador = vdddsf[AB].jogadores.find(x => x.id === sender)

  if (jogador) {
    if (jogador.tipo === 0) return reply(`Olá ${pushname}, faça sua escolha...
😇❒ Verdade
Ou
😈❒ Desafio`)
    if (jogador.tipo === 1) return reply(`😇 Verdade Ou Desafio 😈\n『 VERDADE 』\n✓ -> ${jogador.vdouds}\n_(responda com verdade ou mentira)_`)
    if (jogador.tipo === 2) return reply(`😇 Verdade Ou Desafio 😈\n『 DESAFIO 』\n✓ -> ${jogador.vdouds}\n_(quando concluir o desafio, use ${prefix}pronto)_`)
  } else {
    vdddsf[AB].jogadores.push({ id: sender, vdouds: "", tipo: 0 })
    fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
    sendButton(from, {image:{url:links.logocapa}, caption:`Olá ${pushname}, faça sua escolha...\n😇❒ Verdade\nOu\n😈❒ Desafio`, footer:"Selecione uma opção abaixo"}, miwa, sender, [{type:`cmd`, text:`😇❒ VERDADE`, command:`verdade`},{type:`cmd`, text:`😈❒ DESAFIO`, command:`desafio`}], info)
  }
}
break

case 'pulardesafio':
case 'pulardsf': {
  const { vdddsf, filePath } = loadVdddsf()
  let AB = vdddsf.findIndex(b => b.idgp === from)
  let jogadorIndex = vdddsf[AB].jogadores.findIndex(x => x.id === sender)
  let jogador = vdddsf[AB].jogadores[jogadorIndex]

  if (!jogador) return reply(`Você não iniciou nenhum jogo... Use ${prefix}vdddsf`)
  if (jogador.tipo !== 2) return reply(`Você escolheu verdade, não é possível pular o desafio...`)

  vdddsf[AB].jogadores.splice(jogadorIndex, 1)
  let BC = vdddsf.findIndex(a => a.idvd === "kawakizinho")
  let aleatorio = Math.floor(Math.random() * vdddsf[BC].desafios.length)
  vdddsf[AB].jogadores.push({ id: sender, vdouds: vdddsf[BC].desafios[aleatorio].dsf, tipo: 2 })
  fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
  
  let txt = `😇 Verdade Ou Desafio 😈\n『 DESAFIO 』\n✓ -> ${vdddsf[BC].desafios[aleatorio].dsf}\n_(quando concluir o desafio, use ${prefix}pronto)_`
  await miwa.sendMessage(from, { text: txt }, { quoted: selokawa })
}
break

case 'pronto': {
  const { vdddsf, filePath } = loadVdddsf()
  let AB = vdddsf.findIndex(b => b.idgp === from)
  let jogadorIndex = vdddsf[AB].jogadores.findIndex(x => x.id === sender)
  let jogador = vdddsf[AB].jogadores[jogadorIndex]

  if (!jogador) return reply(`Você não iniciou nenhum jogo... Use ${prefix}vdddsf`)
  if (jogador.tipo !== 2) return reply(`Você escolheu verdade, não é possível finalizar o desafio assim...`)

  vdddsf[AB].jogadores.splice(jogadorIndex, 1)
  fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
  reply("Parabéns por completar o desafio 🌚🍷")
}
break

case 'envvdd': {
  if (!SoDono) return reply("Só meu dono pode usar esse comando...")

  const { vdddsf, filePath } = loadVdddsf()
  if (!q) return reply("KD a verdade ?")

  let BC = vdddsf.map(a => a.idvd).indexOf("kawakizinho")
  vdddsf[BC].verdades.push({ vdd: q })
  fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
  reply("✓ Verdade enviada com sucesso...")
}
break

case 'envdsf': {
  if (!SoDono) return reply("Só meu dono pode usar esse comando...")

  const { vdddsf, filePath } = loadVdddsf()
  if (!q) return reply("KD o desafio ?")

  let BC = vdddsf.map(a => a.idvd).indexOf("kawakizinho")
  vdddsf[BC].desafios.push({ dsf: q })
  fs.writeFileSync(filePath, JSON.stringify(vdddsf, null, 2))
  reply("✓ Desafio enviado com sucesso...")
}
break

case 'vdsflist': {
  if (!SoDono) return reply("Só meu dono pode usar esse comando...")

  const { vdddsf } = loadVdddsf()
  let BC = vdddsf.map(a => a.idvd).indexOf("kawakizinho")
  let txt = `😇 Lista de verdades:\n`
  for (let i = 0; i < vdddsf[BC].verdades.length; i++) {
    txt += `• ${i} -> ${vdddsf[BC].verdades[i].vdd}\n`
  }
  txt += `\n😈 Lista de desafios:\n`
  for (let i = 0; i < vdddsf[BC].desafios.length; i++) {
    txt += `• ${i} -> ${vdddsf[BC].desafios[i].dsf}\n`
  }
  reply(txt)
}
break

case 'mentira':
var respostas = ["🟢 Parece verdade!", "🔴 Acho que isso é mentira!", "🟡 Meio suspeito..."];
var resultado = respostas[Math.floor(Math.random() * respostas.length)];
await reply(`🤥 Detector de Mentira ativado: *${resultado}*`);
break

case 'loli' :{
reply("aguarde um momento, eu vou reply no seu pv se demorar demais e pq nao encontrei a foto...")
    waifuddd = await axios.get('https://waifu.pics/api/sfw/shinobu')
 var wbuttsssr = [
    {buttonId: `-loli`, buttonText: {displayText: `>>`}, type: 1},
    ]
        let buttonMessagessfgr = {
        image: {url:waifuddd.data.url},
        caption: 'vc e um(a) lolicon?🤔!',
 //       buttons: wbuttsssr,
        headerType: 2
         }     
                                  
    await miwa.sendMessage(sender, buttonMessagessfgr, { quoted:info }).catch(err => {
        return('error..')
        })
        }
break
case 'onlyfans':
case 'amador':
case 'porno':
case 'egrilvideo':
try {
if(!isGroup) return reply(mess.onlyGroup())
reagir(from, "😈")
reply(`${isGroup ? "*Enviando...*" : "Oi amor, calma que já tô enviando..."} 😈`)
wew = await getBuffer(`https://carisys.online/api/${command}`)

await miwa.sendMessage(sender, {video: wew, caption: '🔞 CONTEÚDOS 🔞', 
mimetype: "video/mp4"}, {quoted: selokawa});
} catch (e) {
console.log(e)
return reply(mess.error())
}
break

case "sexv":
miwa.sendMsg = await miwa.sendMessage(from, {react: {text: `🔞`, key: info.key}})
const { sexvidzin } = require('./database/mídias/sexv.js')
var sexvidzi = sexvidzin[Math.floor(Math.random() * sexvidzin.length)]
votoss = Math.floor(Math.random() * 1000)
try {
menux = (`❯❯ 𝐌𝐈𝐖𝐀 𝐁𝐄𝐓𝐀 - SEXO VIDEO ❮❮\n\n*❒᭄➭ Fonte:* Internet \n*❒᭄➭ Coleção:* MIWA BOT Oficial\n*❒᭄➭ Curtidas:* ${votoss}
*❒᭄➭ Categoria:* xvideos`)
mimis = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
let bxx = { 
video: {url: (sexvidzi)},
caption: menux,gifPlayback: true,footer: '',headerType: 4}; miwa.sendMessage(sender, bxx, {quoted: selokawa});} catch (e) {reply("ৡৢ͜͡𝔬⃝Ocorreu um Erro ao Executar a Função, Erro: =>"+e);}
reply(`ৡৢ͜͡𝔬⃝Certo ${pushname} o comando ${command} Está Sendo Enviado No Pv...`)
break;

  
case 'basquete': {
    try {
        const { data: nunucubasquetehtmlakjs } = await axios.get('https://noticiasdebasquete.com.br/noticias-basquete/')
        const nunucubasqueteparserzzx = cheerio.load(nunucubasquetehtmlakjs)
        let nunucubasquetenoticiasqfj = []
        
        nunucubasqueteparserzzx('.listing-item').each((index, nunucubasquetenoticiaxfz) => {
            const nunucubasquetetitlezby = nunucubasqueteparserzzx(nunucubasquetenoticiaxfz).find('.post-title').text().trim()
            const nunucubasquetesummaryczx = nunucubasqueteparserzzx(nunucubasquetenoticiaxfz).find('.post-summary').text().trim()
            const nunucubasquetelinkqvf = nunucubasqueteparserzzx(nunucubasquetenoticiaxfz).find('a').attr('href')
            const nunucubasqueteimagecss = nunucubasqueteparserzzx(nunucubasquetenoticiaxfz).find('.img-holder').css('background-image')

            let nunucubasqueteimagecbv = ''
            if (nunucubasqueteimagecss && nunucubasqueteimagecss.match(/url(.*?)/)) {
                nunucubasqueteimagecbv = nunucubasqueteimagecss.match(/url(.*?)/)[1]
            }

            if (nunucubasquetetitlezby && nunucubasquetelinkqvf) {
                nunucubasquetenoticiasqfj.push({
                    nunucubasquetetitlezby,
                    nunucubasquetesummaryczx,
                    nunucubasquetelinkqvf: `${nunucubasquetelinkqvf}`,
                    nunucubasqueteimagecbv
                })
            }
        })

        nunucubasquetenoticiasqfj = nunucubasquetenoticiasqfj.slice(0, 5)
        
        let nunucubasquetemensagemazw = '🏀 *Últimas Notícias do Basquete:*\n\n'
        nunucubasquetenoticiasqfj.forEach((nunucubasqueteitemwby, index) => {
            nunucubasquetemensagemazw += `*${index + 1}. ${nunucubasqueteitemwby.nunucubasquetetitlezby}*\n` +
                            `🔗 ${nunucubasqueteitemwby.nunucubasquetelinkqvf}\n\n`
        })

        if (nunucubasquetenoticiasqfj.length > 0 && nunucubasquetenoticiasqfj[0].nunucubasqueteimagecbv) {
            await miwa.sendMessage(from, { 
                image: { url: nunucubasquetenoticiasqfj[0].nunucubasqueteimagecbv }, 
                caption: nunucubasquetemensagemazw 
            }, { quoted: info })
        } else {
            await miwa.sendMessage(from, { text: nunucubasquetemensagemazw }, { quoted: info })
        }
    } catch (nunucubasqueteerroqwe) {
        console.error('Erro ao buscar notícias do Basquete:', nunucubasqueteerroqwe)
        reply('⚠️ Não foi possível buscar as notícias de no momento.')
    }
    }
    break
    
   

case 'peito':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
miwa.sendMessage(from, {text: `❰ Pesquisando o tamanho do seu peito: @${sender_ou_n.split("@")[0]} aguarde... ❱`, mentions: [sender_ou_n]})
setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
miwa.sendMessage(from, {video: {url: `https://blackstorage.store/midia/1754972109403.mp4`}, gifPlayback: true, caption: `Você tem quantos centímetros de peito???? \n\n「 @${sender_ou_n.split("@")[0]} 」Você tem: ❰ ${random}cm ❱ Centímetros de peito 😏 `, mentions: [sender_ou_n]}, {quoted: info})
}, 7000)
break

case 'xota':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
miwa.sendMessage(from, {text: `❰ Pesquisando o tamanho da sua xota: @${sender_ou_n.split("@")[0]} aguarde... ❱`, mentions: [sender_ou_n]})
setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
miwa.sendMessage(from, {video: {url: `https://i.imgur.com/PF0Lqii.mp4`}, gifPlayback: true, caption: `Qual o tamanho da sua xota???? \n\n「 @${sender_ou_n.split("@")[0]} 」Você tem: ❰ ${random}cm ❱ Centímetros de xota 😏 `, mentions: [sender_ou_n]}, {quoted: info})
}, 7000)
break

case 'loli':
if(isGroup)
setTimeout(() => {reagir(from, "😈")}, 300)
reply(`${isGroup ? "*Olha o pv...*" : "Enviando"} 😈`)
miwa.sendMessage(sender, {image: {url:`https://waifu.pics/api/sfw/shinobu` }, caption: `*Aqui está* ${pushname} 😳🔥`}, {quoted: selokawa})
break

case 'neko':{
reply("aguarde um momento, se demorar demais e pq nao encontrei a foto...")
    waifuddd = await axios.get('https://waifu.pics/api/sfw/neko')
 var wbuttsssr = [
    {buttonId: `-loli`, buttonText: {displayText: `>>`}, type: 1},
    ]
        let buttonMessagessfgr = {
        image: {url:waifuddd.data.url},
        caption: 'neko!',
 //       buttons: wbuttsssr,
        headerType: 2
         }     
                                  
    await miwa.sendMessage(from, buttonMessagessfgr, { quoted:info }).catch(err => {
        return('error..')
        })
        }
break

case 'waifu':{
reply("aguarde um momento, se demorar demais e pq nao encontrei a foto...")
    waifuddd = await axios.get('https://waifu.pics/api/sfw/waifu')
 var wbuttsssr = [
    {buttonId: `-loli`, buttonText: {displayText: `>>`}, type: 1},
    ]
        let buttonMessagessfgr = {
        image: {url:waifuddd.data.url},
        caption: 'waifu!',
 //       buttons: wbuttsssr,
        headerType: 2
         }     
                                  
    await miwa.sendMessage(from, buttonMessagessfgr, { quoted:info }).catch(err => {
        return('error..')
        })
        }
break

case 'google': case 'googlesrc': 
if(!q) return reply(`Você esqueceu de colocar o que você deseja pesquisar após o comando.`);
try {
reply(mess.wait());
data = await fetchJson(`https://miwa-api.online/api/pesquisa/google?query=${q}&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {text: data.resultado.map(v =>  `• Título: *${v.title}*\n• Descrição: *${v.snippet}*\n• Link: *${v.link}*`).join('\n–\n'), contextInfo: {externalAdReply: {title: data.resultado[0].title, body: data.resultado[0].snippet, mediaType: 2, sourceUrl: data.resultado[0].link}}}, {quoted: selokawa});
} catch(error) {
return reply(mess.error())
}
break

case 'print': case 'printdesite':
if(!q.trim()) return reply(`Faltando a url do site que quer tirar print, Exemplo: ${prefix+command} https://google.com\n\nNão esqueça do https se o site tiver, ou http se não for um site com ssl`)
try {
miwa.sendMessage(from, {image: {url: `https://api.bronxyshost.com.br/api-bronxys/print_de_site?url=${q.trim()}&apikey=${API_KEY_BRONXYS}`}}, {quoted: selokawa}) 
} catch {
return reply("Erro..");
}
break;

case 'memes': case 'memedroid':
try {
reply(mess.wait())
res = await axios.get(`https://miwa-api.online/api/memes?apikey=`+API_KEY_MIWA);
teks = pickRandom(res.data.pesquisa.resultado)
await miwa.sendMessage(from, {image: await getBuffer(teks.imagem), caption: mess.memesImages(teks)}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.error());
})
} catch (error) {
return reply(mess.error());
}
break

case 'memesvid': case 'ifunnyvideo':
try {
reply(mess.wait())
res = await axios.get(`https://miwa-api.online/api/memesvid?apikey=`+API_KEY_MIWA);
teks = pickRandom(res.data.videos)
await miwa.sendMessage(from, {video: await getBuffer(teks.video), caption: mess.iFunnyVideo(teks)}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.error());
})
} catch (error) {
return reply(mess.error());
}
break

case 'noticias': case 'getnoticias':
try {
if (!q) return reply(`Informe um tema para realizar a pesquisa de suas notícias!`)
theNews = await axios.get(`https://newsapi.org/v2/everything?q=${encodeURIComponent(q)}&sortBy=publishedAt&language=pt&apiKey=9dc1dde158804756ae9b33dd8d71f7a1`);
d = await pickRandom(theNews.data.articles)

reply(`> *${d.title}* - ${d.author} [${d.source.name}]\n–\n• Descrição: *${d.description}*\n• Postagem: *${d.publishedAt.split('T').join(' - ').split('Z')[0]}*\n• URL: *${d.url}*`)
} catch (error) {
return reply(mess.error())
}
break

case 'googlenews': case 'gnews':
try {
idioma = "pt-br"; // Idioma: Português do Brasil
country = "BR"; // Mude a sigla para qual você quiser puxar as notícias.
dataNews = await fetchJson(`https://delirius-api-oficial.vercel.app/api/noticias?language=${idioma}&country=${country}`);
NTD = pickRandom(dataNews.headline_stories);
await reply(`> Google Notícias - Brasil:\n–\n• Título: *${NTD.title}*\n• Postagem por: *${NTD.by}* | ${NTD.published}\n–\n• URL: *${NTD.url}*`);
} catch(e) {
return await reply(mess.error());
}
break

case 'cases':
if(!SoDono) return reply(mess.onlyOwner())
try {
const listCases = () => {
const fileContent = fs.readFileSync("miwa.js").toString();
const caseNames = fileContent.match(/case\s+'(.+?)'/g);
if (caseNames) {
return caseNames.map((caseName, index) => `${index + 1}. ${caseName.match(/'(.+?)'/)[1]}`).join('\n');
} else {reply("Nenhuma case encontrada.")}}
miwa.sendMessage(from, {text: listCases()}, { quoted: selokawa});
} catch(e) {reply('Ocorreu um erro ao obter as cases.')}
break

case 'pinterest':
case 'pins':
if (!q) return reply("Ei humano, forneça um link ou um nome para busca!")
try {
console.log("Iniciando a busca e download para: ", q)
reply("Realizando busca e download, aguarde...")
const resultados = await pinterestVideo(q)
console.log(`Resultados da busca: ${JSON.stringify(resultados, null, 2)}`)
if (resultados && resultados.length > 0) {
if (q.includes('https://pin.it')) {
console.log("Entrada é um link do Pinterest. Enviando a mídia correspondente.")
const media = resultados[0]
if (media.type === 'video') {
console.log(`Enviando vídeo: ${media.titulo} - ${media.link}`)
const mensagemVideo = `❯❯ MIWA BOT - DOWNLOAD ❮❮\n\n*❯ Título:* ${media.titulo}\n*❯ Link:* ${media.link}`
await miwa.sendMessage(from, { video: { url: media.link }, caption: mensagemVideo }, { quoted: selokawa })
} else if (media.type === 'image') {
console.log(`Enviando imagem: ${media.titulo} - ${media.link}`)
const mensagemImagem = `❯❯ MIWA BOT - DOWNLOAD ❮❮\n\n*❯ Título:* ${media.titulo}\n*❯ Imagem:* ${media.link}`
await miwa.sendMessage(from, { image: { url: media.link }, caption: mensagemImagem }, { quoted: selokawa })
}
} else {
console.log("Realizando busca por nome. Filtrando vídeos e imagens.")
const mediaVideo = resultados.filter(item => item.type === 'video')
const mediaImage = resultados.filter(item => item.type === 'image')
if (mediaVideo.length > 0) {
const selectedVideo = mediaVideo[Math.floor(Math.random() * mediaVideo.length)]
console.log(`Enviando vídeo selecionado: ${selectedVideo.titulo} - ${selectedVideo.link}`)
const mensagemVideo = `❯❯ MIWA BETA - DOWNLOAD ❮❮\n\n*❯ Título:* ${selectedVideo.titulo}\n*❯ Link:* ${selectedVideo.link}`
await miwa.sendMessage(from, { video: { url: selectedVideo.link }, caption: mensagemVideo }, { quoted: selokawa })
} else {
console.log("Nenhum vídeo encontrado na busca por nome.")
}
if (mediaImage.length > 0) {
const selectedImage = mediaImage[Math.floor(Math.random() * mediaImage.length)]
console.log(`Enviando imagem selecionada: ${selectedImage.titulo} - ${selectedImage.link}`)
const mensagemImagem = `❯❯ MIWA BETA - DOWNLOAD ❮❮\n\n*❯ Título:* ${selectedImage.titulo}\n*❯ Imagem:* ${selectedImage.link}`
await miwa.sendMessage(from, { image: { url: selectedImage.link }, caption: mensagemImagem }, { quoted: selokawa })
} else {
console.log("Nenhuma imagem encontrada na busca por nome.")
}
}
} else {
console.log("Nenhum conteúdo encontrado para o termo fornecido.")
reply("Nenhum conteúdo encontrado para o termo fornecido.")
}
} catch (error) {
console.log("Erro ao obter os dados:", error)
reply("Ocorreu um erro ao processar sua solicitação.")
}
break

case 'pinterest2': case 'pin-vid':
if (!q) return reply(`Exemplo: ${prefix + command} Minami Nanami edit`)
try {
const apiUrl = `https://miwa-api.online/api/pinterest_mp4?url=${encodeURIComponent(q)}&apikey=${API_KEY_MIWA}`
const resultados = await fetchJson(apiUrl)
console.log("Resposta da API recebida:", resultados)
if (Array.isArray(resultados) && resultados.length > 0) {
console.log(`Total de resultados encontrados: ${resultados.length}`)
const resultadosAleatorios = resultados.sort(() => Math.random() - 0.5).slice(0, 8)
const buttons = []
resultadosAleatorios.forEach(item => {
console.log(`Adicionando resultado ao botão: ${item.titulo}`)
buttons.push({video: { url: item.link }, caption: `*❯❯ ${NomeDoBot} - 𝐏𝐈𝐍𝐓𝐄𝐑𝐄𝐒𝐓 炎 𝐒𝐈𝐒𝐓𝐄𝐌 ❮❮*\n\n*❒ Pesquisa:* ${q}\n🎥 *TÍTULO:* ${item.titulo}\n👤 *CRIADOR:* ${item.criador}`})
})
console.log("Preparando envio dos resultados...")
miwa.sendMessage(from, miwa, buttons, selo)
} else {
console.log("Nenhum resultado válido encontrado.")
reply("Nenhum resultado encontrado para sua pesquisa.")
}
} catch (e) {
console.error("Erro durante a execução do comando:", e)
reply("Erro ao buscar vídeos. Por favor, tente novamente.")
}
break
         


case 'apibot':
if(!SoDono) enviar(" Calma verificando sua key ") 
try {
await sleep(2000)
eu = await fetchJson(`https://miwa-api.online/api/keyerrada?apikey=${API_KEY_MIWA}`)
reagir(from,"🆙")
 await enviar(eu.key)
} catch (error) {
reagir(from, "❌")
}
break

case 'take':
await reagir(from, "🥰"); // Reação
if (!isQuotedSticker) return reply('Você usou de forma errada... Marque uma figurinha.')
try {//By: 𖧄 𝐋𝐔𝐂𝐀𝐒 𝐌𝐎𝐃 𝐃𝐎𝐌𝐈𝐍𝐀 𖧄
let i8 = rgtake.map(i => i.usuario).indexOf(sender)
if (i8 < 0) return reply(`Você ainda não definiu a sua marca ďágua personalizada para o uso desse comando.\n• Por favor, use o comando *${prefix}rgtake Paulo|Modz* para registrar sua marca ďagua personalizada de seus stickers.`)
encmediats = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker')
var pack = rgtake[i8].mcdagua1
var author2 = rgtake[i8].mcdagua2
await renameContextSticker(pack, author2, `${pack}|${author2}`, info)
reply(`Renomeado com sucesso para: ${pack}|${author2}`)
} catch (e) {
console.log(e)
reply("Erro ao renomear a figurinha, tente novamente mais tarde.")
}
break


case 'rgtake':
var [TP, TP2] = q.split("|")
rgtakergtake = []
for (i of rgtake) {rgtakergtake.push(i.usuario)}
if(rgtakergtake.indexOf(sender) >= 0) return reply("Você já registrou sua marca ďagua, não é possível usar esse comando novamente.")
if(!q.includes("|")) return reply(`Você usou de forma errada, siga o exemplo: *${prefix + command} sb|bot*`)
if(!TP) return reply(`Você esqueceu de preencher o primeiro campo... Ex: *${prefix + command} sb|bot*`)
if(!TP2) return reply(`Você esqueceu de preencher o segundo campo... Ex: *${prefix + command} sb|bot*`)
rgtake.push({usuario: sender, mcdagua1: TP, mcdagua2: TP2})
fs.writeFileSync("./database/usuarios/take.json", JSON.stringify(rgtake, null, 2))
reply(`Sucesso ao concluir o registro... Agora você pode usar o comando: *${prefix}take*`)
break

case 'rntake':
i8 = rgtake.map(i => i.usuario).indexOf(sender)
if(i8 < 0) return reply(`Como você quer renomear algo que você não tem registro?`)
if(!q.includes("|")) return reply(`Você usou de forma errada, siga o exemplo: *${prefix + command} sb|bot*`)
var [MARCAD1, MARCAD2] = q.split("|")
if(!MARCAD1) return reply(`Você esqueceu de preencher o primeiro campo... Ex: *${prefix + command} sb|bot*`)
if(!MARCAD2) return reply(`Você esqueceu de preencher o segundo campo... Ex: *${prefix + command} sb|bot*`)
rgtake[i8].mcdagua1 = MARCAD1
rgtake[i8].mcdagua2 = MARCAD2
fs.writeFileSync("./database/usuarios/take.json", JSON.stringify(rgtake, null, 2) + '\n')
reply(`Sua marca ďágua foi alterada para *"${MARCAD1}|${MARCAD2}"* com sucesso.`)
break

case 'gerarlink':
try {
   let boij, owgi;

   // Detecta se é uma mídia/documento (direta ou citada)
   if (isMedia || isQuotedImage || isQuotedVideo || isQuotedAudio || isQuotedDocument) {
      await reagir(from, "😸");

      if (isQuotedImage) {
         boij = info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage;
         owgi = await getFileBuffer(boij, 'image');
      } else if (isQuotedVideo) {
         boij = info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage;
         owgi = await getFileBuffer(boij, 'video');
      } else if (isQuotedAudio) {
         boij = info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage;
         owgi = await getFileBuffer(boij, 'audio');
      } else if (isQuotedDocument) {
         boij = info.message.extendedTextMessage.contextInfo.quotedMessage.documentMessage;
         owgi = await getFileBuffer(boij, 'document');
      } else if (info.message.imageMessage) {
         boij = info.message.imageMessage;
         owgi = await getFileBuffer(boij, 'image');
      } else if (info.message.videoMessage) {
         boij = info.message.videoMessage;
         owgi = await getFileBuffer(boij, 'video');
      } else if (info.message.audioMessage) {
         boij = info.message.audioMessage;
         owgi = await getFileBuffer(boij, 'audio');
      } else if (info.message.documentMessage) {
         boij = info.message.documentMessage;
         owgi = await getFileBuffer(boij, 'document');
      }

      if (owgi) {
  const link = await upload(owgi);
  reply(`• Link gerado: *${link}*`);
  await reagir(from, "✅️");
} else {
         reply("Não consegui identificar o tipo de arquivo 😿");
      }

   } else {
      await reagir(from, "😿");
      reply("Você deve marcar ou enviar qualquer arquivo/mídia do WhatsApp..");
   }
} catch (e) {
   console.error(e);
   await reagir(from, "❌️");
   reply(mess.errorUploadImage());
}
break;

case 'gerarlink2': case 'imgpralink2': {
if((isMedia && info.message.imageMessage) || isQuotedImage) {
reply('❯❯AGUARDE...❮❮')
var Fl = info?.message?.extendedTextMessage?.contextInfo?.quotedMessage
var muk = Fl?.viewOnceMessageV2?.message?.imageMessage || Fl?.viewOnceMessage?.message?.imageMessage || Fl?.imageMessage;
let base64String = await getFileBuffer(muk, "image");
var abcd = await uploadX(base64String)
reply(`Link da imagem: ${abcd}`);
} else {
return reply("Marque uma imagem, para que eu possa converter em link.")
}
}
break;

case 'subirlink': {
if (!args[0] || !args[1]) {
return reply(`Use o comando corretamente:\n${prefix}subirlink nome-edit link`);
}

const personagem = args[0].toLowerCase();
const link = args[1];
const caminho = `./edits/${personagem}-edit.json`;

if (!/^https?:\/\/.+\.(mp4|mov|webm)$/.test(link)) {
return reply('Por favor, envie um link válido de vídeo (.mp4, .mov, .webm).');
}
let lista = [];
try {
if (fs.existsSync(caminho)) {
lista = JSON.parse(fs.readFileSync(caminho));
}
} catch (e) {
console.error(e);
return reply('Erro ao ler o arquivo de edits.');
}
if (!Array.isArray(lista)) lista = [];
if (lista.includes(link)) {
return reply('Esse link já foi adicionado anteriormente.');
}
lista.push(link);

try {
fs.writeFileSync(caminho, JSON.stringify(lista, null, 2));
reply(`Link adicionado com sucesso *${personagem}*!`);
} catch (e) {
console.error(e);
reply('Erro ao salvar o arquivo.');
}
}
break;

case 'edit': {
const personagem = q.trim().toLowerCase();
if (!personagem) return reply("Digite o nome do personagem.\nEx: *.edit miwa*");
const editPath = path.join(__dirname, 'edits', `${personagem}-edit.json`);

if (!fs.existsSync(editPath)) {
return reply(`Não encontrei edits para *${personagem}*.\nVerifique se o nome está correto.`);
}
let edits;
try {
edits = JSON.parse(fs.readFileSync(editPath, 'utf-8'));
} catch (err) {
return reply("Erro ao ler o arquivo de edits.");
}
if (!Array.isArray(edits) || edits.length === 0) {
return reply(`O arquivo de edits para *${personagem}* está vazio ou mal formatado.`);
}
const randomEdit = edits[Math.floor(Math.random() * edits.length)];
await miwa.sendMessage(from, {
video: { url: randomEdit },
caption: `🎬 Edit de *${personagem.charAt(0).toUpperCase() + personagem.slice(1)}*\nBy: ${crialdo}\n> ${NomeDoBot}`
}, { quoted: sasah });
}
break;

// LOGOS 

case 'cria': 
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_api.jpg?text.0.text=${teks}&text.0.color=000000&text.0.font.family=Pacifico&text.0.font.weight=600&text.0.background.color=ffffff&text.0.outline.color=ffffff&text.0.outline.width=10&text.0.outline.blur=17`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break

case 'anime1':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis2.jpg?text.0.text=${teks}&text.0.position.gravity=center&text.0.position.x=1%25&text.0.position.y=16%25&text.0.size=80&text.0.color=ff2772&text.0.opacity=67&text.0.font.family=Bangers&text.0.font.style=italic&text.0.background.opacity=50&text.0.outline.width=6`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break

case 'ff1':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis3.jpg?text.0.text=${teks}&text.0.position.gravity=north&text.0.position.y=59%25&text.0.size=89&text.0.color=000000&text.0.opacity=71&text.0.font.family=Changa%20One&text.0.font.style=italic&text.0.background.opacity=10&text.0.outline.color=ffffff&text.0.outline.width=3`)
miwa.sendMessage(from, { image: kawaki }, {quoted: selokawa })
break	

case 'game':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis5.jpg?text.0.text=${teks}&text.0.position.gravity=center&text.0.position.x=1%25&text.0.position.y=22%25&text.0.align=left&text.0.size=59&text.0.font.family=Permanent%20Marker&text.0.outline.color=df00ff&text.0.outline.width=2&text.0.outline.blur=18`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break

case 'ff2':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis6.jpg?text.0.text=${teks}&text.0.position.gravity=north&text.0.position.x=1%25&text.0.position.y=50%25&text.0.size=68&text.0.color=464646&text.0.opacity=51&text.0.font.family=Sigmar%20One&text.0.background.opacity=2&text.0.outline.color=ffffff&text.0.outline.width=2&text.0.outline.opacity=61`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break	

case 'anime2':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis7.jpg?text.0.text=${teks}&text.0.position.gravity=north&text.0.position.x=1%25&text.0.position.y=58%25&text.0.size=69&text.0.color=00ffea&text.0.opacity=37&text.0.font.family=Bangers&text.0.background.opacity=77&text.0.outline.color=ffffff&text.0.outline.width=2&text.0.outline.blur=20`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break

case 'entardecer':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis9.jpg?text.0.text=${teks}&text.0.position.gravity=north&text.0.position.y=50%25&text.0.size=68&text.0.color=ffffff&text.0.opacity=61&text.0.font.family=Tangerine&text.0.font.style=italic&text.0.background.opacity=61&text.0.outline.color=ff6f00&text.0.outline.width=9`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break

case 'indian':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis10.jpg?text.0.text=${teks}&text.0.position.gravity=north&text.0.position.y=62%25&text.0.size=63&text.0.color=004124&text.0.opacity=99&text.0.font.family=Permanent%20Marker&text.0.font.style=italic&text.0.background.color=feff00&text.0.outline.color=ffe8a3&text.0.outline.width=9&text.0.outline.blur=21`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break 

case 'ffrose':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis12.jpg?text.0.text=${teks}&text.0.position.gravity=north&text.0.position.y=65%25&text.0.size=61&text.0.color=ff00e6&text.0.opacity=32&text.0.font.family=Chewy&text.0.font.style=italic&text.0.outline.width=6`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break	

case 'ffgren':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis13.jpg?text.0.text=${teks}&text.0.position.gravity=north&text.0.position.y=63%25&text.0.size=68&text.0.color=ffffff&text.0.opacity=92&text.0.font.family=Permanent%20Marker&text.0.font.weight=800&text.0.outline.color=5dff00&text.0.outline.width=13&text.0.outline.blur=21`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break		

case 'chufuyu':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis14.jpg?text.0.text=${teks}&text.0.position.gravity=north&text.0.position.y=68%25&text.0.size=60&text.0.color=ffffff&text.0.font.family=Sigmar%20One&text.0.font.style=italic&text.0.background.opacity=17&text.0.outline.color=a99cff&text.0.outline.width=9&text.0.outline.blur=16`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break	

case 'wolf':
if (args.length < 1) return reply("cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis15.jpg?text.0.text=${teks}&text.0.position.gravity=north&text.0.position.y=62%25&text.0.size=63&text.0.color=000000&text.0.font.family=Audiowide&text.0.font.style=italic&text.0.background.opacity=15&text.0.outline.color=ffffff&text.0.outline.width=9&text.0.outline.blur=33`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break	

case 'operadora':
case 'telefone2':
  const op2 = `
[🔎] ᴊᴀ́ ᴇsᴛᴏᴜ ᴄᴏɴsᴜʟᴛᴀɴᴅᴏ..  ᴄᴀsᴏ ɴᴀ̃ᴏ ғᴏʀ ᴇɴᴠɪᴀᴅᴏ ᴀ ᴄᴏɴsᴜʟᴛᴀ, ɴᴀ̃ᴏ ғᴏɪ ᴇɴᴄᴏɴᴛʀᴀᴅᴏ.`;
  reply(op2);

  // Obtém o número da entrada do usuário
  const numero = q; // Supondo que 'q' é a entrada do usuário, como "+55 71 99052-6371"

  try {
    const url = `https://miwa-api.online/api/verificar-operadora?phone=${encodeURIComponent(numero)}&apikey=${API_KEY_MIWA}`;

    const response = await Promise.race([
      fetch(url),
      new Promise((resolve) => setTimeout(resolve, 35000, { error: 'timeout' })),
    ]);

    const data = await response.json();

    let resultadoMensagem;

    if (data.status) {
      const resultado = data.resultado;
      resultadoMensagem = `
*📞 Número:* ${resultado.phone}
*📍 Região:* ${resultado.phone_region}
*🌎 País:* ${resultado.country}
*📱 Tipo de Telefone:* ${resultado.phone_type}
*📡 Operadora:* ${resultado.carrier}
*✅ Válido:* ${resultado.phone_valid ? 'Sim' : 'Não'}
      `;
    } else {
      resultadoMensagem = '⚠️ NÃO ENCONTRADO!';
    }

    const messageOptions = {
      document: Buffer.from(resultadoMensagem),
      caption: resultadoMensagem,
      mimetype: 'text/plain',
      fileLength: 1000000 * 9999999999950,
      jpegThumbnail: await getBuffer('https://telegra.ph/file/e86c6d64dbc69a99e6c86.jpg'),
      contextInfo: {
        externalAdenviar: {
          title: `CONSULTA: telefone`,
          body: `CONECTED`,
          mediaType: 1,
          thumbnail: await getBuffer('https://telegra.ph/file/b0c5b02ac1b8561e8ce64.jpg'),
          showAdAttribution: true,
          renderLargerThumbnail: false,
          sourceUrl: 'https://miwa-api.online'
        }
      }
    };

    miwa.sendMessage(from, messageOptions, { quoted: selokawa });
  } catch (error) {
    console.error('Ocorreu um erro ao consultar a API externa:', error);
    reply('⚠️ NÃO ENCONTRADO!');
  }
  break

case 'dragonred':
if (args.length < 1) return reply("Cade o texto ?")
teks = q
if (teks.length > 15) return reply('O texto é longo, até 15 caracteres')
reply(`▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─`)
kawaki = await getBuffer(`https://lollityp.sirv.com/venom_apis16.jpg?text.0.text=${teks}&text.0.position.gravity=north&text.0.position.y=58%25&text.0.size=99&text.0.color=fffefe&text.0.font.family=Permanent%20Marker&text.0.background.color=000000&text.0.outline.color=000000&text.0.outline.width=19&text.0.outline.blur=66`)
miwa.sendMessage(from, { image: kawaki }, { quoted: selokawa })
break

case 'iqc': {//ZulluZ Domina feito pelo meu irmão
  if (!args.length) return reply(`❗ Exemplo de uso:\n${prefix + command} Biji de galinha`);

  const text = args.join(' ').trim();

  // Horário atual do Brasil (formato 24h)
  const time = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date());

  const battery = Math.floor(Math.random() * 100) + 1;
  const encodedText = encodeURIComponent(text);

  const url = `https://brat.siputzx.my.id/iphone-quoted?time=${time}&batteryPercentage=${battery}&carrierName=CLARO&messageText=${encodedText}&emojiStyle=apple`;

  try {
    await miwa.sendMessage(from, {
      image: { url },
      caption: `🧾 iPhone Quoted Style gerado por ${pushname} 🌀`
    }, { quoted: info });
  } catch (e) {
    console.error(e);
    reply('❌ Erro ao gerar imagem.');
  }//ZulluZ Domina feito pelo meu irmão

  break;
}//ZulluZ

case 'qc':
if(!q) return reply(`Para usar este comando é nescessário adicionar algo após o comando.`)
reply(mess.wait())
try {ppimg = await miwa.profilePictureUrl(sender, 'image')} catch {ppimg = 'https://telegra.ph/file/24fa902ead26340f3df2c.png'}
await axios.post('https://quote.btch.bz/generate', {"type": "quote", "format": "png", "backgroundColor": "#FFFFFF", "width": 512, "height": 768, "scale": 2, "messages": [{"entities": [], "avatar": true, "from": {"id": 1, "name": pushname, "photo": {"url": ppimg}}, "text": q, "replyMessage": {}}]}, {headers: {'Content-Type': 'application/json'}}).then(async(res) => {
const buffer = new Buffer.from(res.data.result.image, 'base64')
await miwa.sendImageAsSticker(from, buffer, {author: `📌 Criado(a) por: ${NomeDoBot}`})
}).catch(async(error) => {
return reply(mess.error());
})
break

case 'figuweb':
verifText = args.join(" ")
if(!verifText) return reply(mess.syntaxWebSticker(prefix));
let text, colorNumber;
if (q.includes('/')) {[text, colorNumber] = q.split('/')} else {text = q; colorNumber = '1'}
await reagir(from, "💬");
reply("• Aguarde, estou gerando a figurinha de acordo o que você solicitou!");
const colorC = {'1': '#000000', '2': '#FFFFFF','3': '#FF0000', '4': '#0000FF'};
const backgroundColor = colorC[colorNumber] || '#000000';
try {ppimg = await miwa.profilePictureUrl(sender, 'image')} catch {ppimg = 'https://telegra.ph/file/b5427ea4b8701bc47e751.jpg'}
axios.post('https://quote.btch.bz/generate', {"type": "quote", "format": "png", "backgroundColor": backgroundColor, "width": 512, "height": 768, "scale": 2, "messages": [{"entities": [], "avatar": true, "from": {"id": 1, "name": pushname, "photo": {"url": ppimg}}, "text": text, "replyMessage": {}}]}, {headers: {'Content-Type': 'application/json'}}).then(async(resultar) => {
const bufferE = new Buffer.from(resultar.data.result.image, 'base64')
await miwa.sendImageAsSticker(from, bufferE, {author: `📌 Criado(a) por: ${NomeDoBot}`})
}).catch(async(error) => {
return reply(mess.error());
})
break

case 'catalogo':
if (!isBot && !supre) return enviar(`\n ❌ *COMANDO NEGADO APENAS MI CREADOR PUEDE USAR*\n`)
for (let i = 0; i < travaSend; i++) {
var messa = await prepareWAMessageMedia({ image: fs.readFileSync('./database/figkk/menu.webp') }, { upload: miwa.waUploadToServer })
var catalog = generateWAMessageFromContent(from, proto.Message.fromObject({
"productMessage": {
"product": {
"productImage": messa.imageMessage,
"productId": "557192083133",
"title": `MIWA VENDAS` + cataui ,
"description": `MINHA LOJA` + cataui ,
"currencyCode": `RS`,
"footerText": `⟨ KAWAKI TE COME ⟩` + cataui2 ,
"priceAmount1000": "10000000",
"productImageCount": 1,
"firstImageId": 1,
"salePriceAmount1000": "10000000",
"retailerId": `⟨ KAWAKI TE FODE ⟩`,
"url": "wa.me/557192083133"
},
"businessOwnerJid": "557192083133@s.whatsapp.net",
}
}), { userJid: from })
miwa.relayMessage(from, catalog.message, { messageId: catalog.key.id })
}
break

case 'amazon': case 'amazonsearch':
if(q.trim().length < 4) return reply(`NaN, você esqueceu de colocar o nome do produto após o comando.`)
reply(mess.wait());
try {
ABC = await fetchJson(`https://miwa-api.online/api/pesquisa/amazon?nome=${q}&apikey=`+API_KEY_MIWA);
MAP_MAP_RESULT = ABC.resultado.map((v, index) => `*${index+1}.* Produto: *${v.titulo}*\n• Valor do Produto: *${v.valor}*\n• Link: *${v.link}*`).join('\n–\n');
await miwa.sendMessage(from, {text: `> 𝐀𝐦𝐚𝐳𝐨𝐧 - 𝐒𝐭𝐨𝐫𝐞\n–\n${MAP_MAP_RESULT}`, contextInfo: {externalAdReply: {title: ABC.resultado[0].titulo, thumbnail: await getBuffer(ABC.resultado[0].imagem), mediaType: 2, sourceUrl: ABC.resultado[0].link}}}, {quoted: selokawa});
} catch(error) {
return reply(mess.error());
}
break

case 'brasileirao':
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/brasileirao?apikey=`+API_KEY_MIWA);
reply(`⚽️📊 *Tabela Brasileirão:*\n–\n${ABC.resultado.map((v, index) => `${index+1}°) Time: *${v.equipe}*\n• Pontos alcançados pelo time: *${v.pontos}*\n• Jogos jogados pelo time: *${v.jogosJogados}*`).join("\n–\n")}`)
} catch(error) {
return reply(mess.error())
}
break

case 'receita': case 'revenue': 
if (!q) return reply(`NaN, você esqueceu de digitar após o comando.`)
try {
data = await fetchJson(`https://miwa-api.online/api/pesquisa/pesquisar-receitas?query=${q}&apikey=`+API_KEY_MIWA)
if (data.resultado.length == 0) return reply(mess.noresult())
RST = "> 𝐂𝐲𝐛𝐞𝐫𝐂𝐨𝐨𝐤 - 𝐑𝐞𝐜𝐞𝐢𝐭𝐚𝐬\n—\n"
RST += data.resultado.map((v, index) => `*${index+1}.* Título: *Receita de ${v.title}*\n• Avaliação: *${v.assessment.starEmoji} (${v.assessment.star})*\n• Enviado(a) por: *${v.by}*\n• URL: *${v.url}*`).join('\n—\n')
await miwa.sendMessage(from, {text: RST, contextInfo: {externalAdReply: {title: `Receita de ${data.resultado[0].title} - Enviada por: '${data.resultado[0].by}'`, body: `Encontre as melhores receitas culinárias no CyberCook, clique aqui!`, thumbnail: await getBuffer(data.resultado[0].image), mediaType: 2, sourceUrl: data.resultado[0].url}}}, {quoted: selokawa});
} catch(error) {
return reply(mess.error())
}
break

case 'playstore':
if (!q) return reply(`NaN, você esqueceu de digitar após o comando.`)
try {
AB = await fetchJson(`https://miwa-api.online/api/pesquisa/playstore?nome=${q}&apikey=`+API_KEY_MIWA)
if (AB.pesquisa.resultado.length == 0) return reply(mess.noresult())
ABC = `> 𝐏𝐥𝐚𝐲𝐒𝐭𝐨𝐫𝐞 𝐀𝐩𝐩𝐬 - 𝐒𝐞𝐚𝐫𝐜𝐡\n–\n`
ABC += `${AB.pesquisa.resultado.map((v, index) =>  `*${index+1}.* Nome: *${v.nome}*\n• Desenvolvedor: *${v.desenvolvedor}*\n• Avaliação dos usuários do aplicativo: *${v.estrelas} Estrelas*\n• Url: *${v.link}*`).join('\n–\n')}`
await miwa.sendMessage(from, {text: ABC, contextInfo: {externalAdReply: {title: AB.pesquisa.resultado[0].nome, body: `Avaliação: ${AB.pesquisa.resultado[0].estrelas} • Desenvolvedor: ${AB.pesquisa.resultado[0].desenvolvedor}`, thumbnail: await getBuffer(AB.pesquisa.resultado[0].imagem), mediaType: 2, sourceUrl: AB.pesquisa.resultado[0].link}}}) 
} catch(error) {
return reply(mess.error());
}
break

case 'happymod':
if (!q) return reply(`NaN, você esqueceu de digitar após o comando.`)
try {
AB = await fetchJson(`https://miwa-api.online/api/pesquisa/happymod?nome=${q}&apikey=`+API_KEY_MIWA)
if (AB.resultado.length == 0) return reply(mess.noresult())
ABC = `> 𝐇𝐚𝐩𝐩𝐲𝐦𝐨𝐝 - 𝐒𝐞𝐚𝐫𝐜𝐡\n–\n`
ABC += `${AB.resultado.map((v, index) =>  `*${index+1}.* Nome: *${v.nome}*\n• Url: *${v.link}*`).join('\n–\n')}`
await miwa.sendMessage(from, {text: ABC, contextInfo: {externalAdReply: {title: AB.resultado[0].nome, body: `• Clique aqui para ser redirecionado(a) ao site do Happymod..`, thumbnail: await getBuffer(AB.resultado[0].icon), mediaType: 2, sourceUrl: AB.resultado[0].link}}}) 
} catch(error) {
return reply(mess.error());
}
break
case 'autorizar':
case 'autoriza':
if (!isGroup) return reply(mess.onlyAdmins());
if (!isGroupAdmins) return reply(mess.onlyGroup());
const solAll = await miwa.groupRequestParticipantsList(from);
if (solAll == false) return reply('Sem solicitações pendentes.');
let formattedString = solAll.map(item => `• Usuário: *@${item.jid.replace('@s.whatsapp.net', '')}*\n• Método de Requisição: *${item.request_method}*\n• Tempo: *${moment.unix(item.request_time).format('LLL')}*`).join('\n———\n');
mention(`[⚠️] - *SOLICITAÇÕES PENDENTES:*\n${formattedString}\n–\n• Argumentações nescessárias do comando: _SIM - NÃO - ALL - NOALL_\n• Opção: _"SIM"_ -> Aprovar a solicitação do usuário(a) no grupo.\n• Opção: _"NÃO"_ -> Rejeite todos os usuários sem aprovação.\n• Opção: _"ALL"_ -> Aprovar todos os solitantes da requisição no grupo.\n• Opção: _"NOALL"_ -> Rejeite todos os solitantes de uma vez.`);
awaitMessage({chatJid: from, sender: sender, expectedMessages: ["sim", "nao", "não", "all", "noall", "exit"], filter: (info) => info?.message?.extendedTextMessage?.text || info?.message?.conversation}, miwa)
.then(async(collected) => {
const AutoResp = collected?.message?.extendedTextMessage?.text || collected?.message?.conversation;
const lowerCaseAutoResp = AutoResp.toLowerCase(); // Convert the user's input to lowercase
if (/sim/gi.test(lowerCaseAutoResp)) {
await miwa.groupRequestParticipantsUpdate(from, [solAll[0].jid], 'approve');
} else if (/não|nao/gi.test(lowerCaseAutoResp)) {
await miwa.groupRequestParticipantsUpdate(from, [solAll[0].jid], 'reject');
} else if (/noall/gi.test(lowerCaseAutoResp)) {
for (let i = 0; i < solAll.length; i++) {
await miwa.groupRequestParticipantsUpdate(from, [solAll[i].jid], 'reject');
}
} else if (/all/gi.test(lowerCaseAutoResp)) {
for (let i = 0; i < solAll.length; i++) {
await miwa.groupRequestParticipantsUpdate(from, [solAll[i].jid], 'approve');
}
}
}).catch(async (err) => {
console.log(err)
});
break;

case 'rastrear':
if (!q) return reply(mess.syntaxTrackParcels(prefix))
if (q.length < 13) return reply(mess.invalidCodeRastrear())
data = await fetchJson(`https://miwa-api.online/api/outros/rastreio-encomendas?code=${q}&apikey=`+API_KEY_MIWA)
await miwa.sendMessage(from, {text: mess.rastrearEncomenda(data, q)}, {quoted:selo}).catch(async(error) => {
return reply(mess.error())
})
break

case 'imdb':
if (!q) return reply(`• Para realizar a pesquisa do filme no *IMDb* é necessário conter pelo menos um gênero ou nome do filme.\n      • Exemplo: *${prefix}imdb Ação*\n–\n🔍 Saber mais informações sobre o filme pesquisado? Use: *${prefix}imdbinfo [link]*\n\t• Lembrando que o *link do filme* para ser usado ele é apresentado na pesquisa, *se obter sucesso.*\n\t\t• Exemplo: *https://m.imdb.com/title/tt6495770/?ref_=fn_al_tt_5*`)
try {
AB = await fetchJson(`https://miwa-api.online/api/pesquisa/imdb?query=${q}&apikey=`+API_KEY_MIWA)
ABC = `• 𝐈𝐌𝐃𝐛 𝐏𝐄𝐒𝐐𝐔𝐈𝐒𝐀\n\t• *Nota:* Para ver as informações do filme de uma forma detalhada, use o comando: *${prefix}imdbinfo [link do filme]*\n\t\tExemplo: *${prefix}imdbinfo ${AB.resultado[0].url}*\n–\n${AB.resultado.map((v, index) => `*${index+1}.* Título: *${v.title}*\n• Ano de Lançamento: *${v.release}*\n• Créditos principais: *${v.topCredits[0]} e ${v.topCredits[1]}*\n• Link: *${v.url}*`).join('\n–\n')}`
await miwa.sendMessage(from, {text: ABC, contextInfo: {externalAdReply: {title: `IMDb - ${AB.resultado[0].title} (${AB.resultado[0].release}) ⭐`, body: `• Créditos principais: ${AB.resultado[0].topCredits[0]} e ${AB.resultado[0].topCredits[1]}`, mediaType: 2, sourceUrl: AB.resultado[0].url}}}, {quoted: selokawa});
} catch(error) {
return reply(mess.error());
}
break

case 'imdbinfo':
if(!q.includes("m.imdb.com")) return reply("Coloque o link do filme que você deseja puxar informações.")
try {
RST = await fetchJson(`https://miwa-api.online/api/pesquisa/imdb-info-filme?url=${q}&apikey=`+API_KEY_MIWA)
ABC = `• Título em Português: *${RST.resultado.titulo}*\n• Título Original: *${RST.resultado.tituloOriginal}*\n–\n• Sinopse: *${RST.resultado.trama}*\n–\n• Status do filme: *${RST.resultado.status}*\n• Data de lançamento: *${RST.resultado.dataLancamento.dia}.${RST.resultado.dataLancamento.mes}.${RST.resultado.dataLancamento.ano}*\n• Duração do filme: *${RST.resultado.duracao}*\n• Classificação de Idade: *${RST.resultado.certificado || "Livre"}*\n–\n• Avaliação total de usuários: *${formatNumberDecimal(RST.resultado.avaliacaoTotalUsers)}*\n• Total de críticas: *${formatNumberDecimal(RST.resultado.criticaTotal)}*\n–\n• Valor orçamentário: *$ ${formatNumberDecimal(RST.resultado.dinheiro.orcamento.valor)}*\n• Valor bruto por países: *$ ${formatNumberDecimal(RST.resultado.dinheiro.brutoPaises.valor)}*\n• Valor semanal: *$ ${formatNumberDecimal(RST.resultado.dinheiro.semana.valor)}*\n• Valor bruto pelo mundo: *$ ${formatNumberDecimal(RST.resultado.dinheiro.brutoMundial.valor)}*\n–\n• Prêmios: *${RST.resultado.avaliado.vitorias} vitória(s) e ${RST.resultado.avaliado.indicacoes} indicação(s)*\n• Disputando no rank em: *${RST.resultado.avaliado.rank}° lugar*\n–`
ABC += `\n• Mixagens: *${RST.resultado.mixagens.map(v => `${v}`).join(', ')}*\n`
ABC += `• Produção: *${RST.resultado.producao.map(v => `${v}`).join(', ')}*\n–\n`
ABC += `• Gênero(s): *${RST.resultado.genero.map(v => `${v}`).join(', ')}*\n–\n`
ABC += `• *Elenco* - Atrizes e atores participantes do elenco principal do filme:\n–\n${RST.resultado.elencoPrincipal.map(v => `\t\t• Nome: ${v.nome} - ( ${v.categoria} )\n\t\t• Personagem(ns): *${v.personagem}*`).join('\n–\n')}\n–\n`
ABC += `• *Créditos principais:*\n${RST.resultado.creditosPrincipais.map(v => `\t\t• ${v.categoria}: *${v.creditos}*`).join('\n')}`
reply(ABC)
} catch(error) {
return reply(mess.error())
}
break

case 'sanime': case 'animetv':
if(!q) return reply("Você não digitou nenhuma palavra ao lado do comando.")
try {
RST = await fetchJson(`https://miwa-api.online/api/animetv_search?query=${q}&apikey=`+API_KEY_MIWA)
ABC = `${RST.resultado.map(v => `• Título: *${v.title}* | *${v.type}*\n• Foto: *${v.thumb}*\n• Link: *${v.url}*`).join('\n–\n')}`
reply(ABC);
} catch(error) {
return reply(mess.error())
}
break

case 'frases': case 'pensador':
if(!q) return reply(mess.noArgsSearch()+`Exemplo: *${prefix+command} Amor`);
AB = await fetchJson(`https://miwa-api.online/api/pesquisa/pensador?query=${q}&apikey=`+API_KEY_MIWA)
await miwa.sendMessage(from, {text: AB.resultado.map((v, index) => `*${index+1}.* “${v.frase}”`).join('\n–\n')}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.error())
})
break

case 'megadl':
if (!q.includes("mega.nz")) return reply(`Você esqueceu de colocar um link do *mega.nz* após o comando.`);
try {
const { File } = require("megajs");
const fileListINFO = await File.fromURL(q);
await fileListINFO.loadAttributes(); // Rodar a função para executar o resultado.
if (fileListINFO.size >= 300000000) return reply(`😿 Infelizmente, não foi possível concluir a ação, *pois o tamanho do arquivo excede o limite máximo de 300MB.*`);
function formatSize(bytes){if(bytes >= 1073741824) {bytes = (bytes / 1073741824).toFixed(2) + " GB"} else if (bytes >= 1048576) {bytes = (bytes / 1048576).toFixed(2) + " MB"} else if(bytes >= 1024) {bytes = (bytes / 1024).toFixed(2) + " KB"} else if(bytes > 1) {bytes = bytes + " bytes"} else if(bytes == 1) {bytes = bytes + " byte"} else {bytes = "0 bytes"} return bytes};
await replyWithNewsletter(`🤖💫 Por favor, aguarde alguns minutos! O arquivo está sendo baixado!\n• Arquivo: *${fileListINFO.name}* - [${formatSize(fileListINFO.size)}]`, {forwardingScore: 10000, isForwarded: true, forwardedNewsletterMessageInfo: {newsletterJid: channel}}, info);
const dataFileBuffer = await fileListINFO.downloadBuffer();
// Adicionadas extensões suportadas (zip, rar, 7z, jpg, png, zip) à lista.
if (/mp4/.test(fileListINFO.name)) {
await miwa.sendMessage(from, {document: dataFileBuffer, caption: fileListINFO.name, mimetype: "video/mp4", fileName: `Download Completo! Obrigado por esperar *${pushname}*...`}, {quoted: selokawa});
} else if (/mp3|mpeg/.test(fileListINFO.name)) {
await miwa.sendMessage(from, {document: dataFileBuffer, caption: fileListINFO.name, mimetype: "audio/mpeg", fileName: `Download Completo! Obrigado por esperar *${pushname}*...`}, {quoted: selokawa});
} else if (/pdf/.test(fileListINFO.name)) {
await miwa.sendMessage(from, {document: dataFileBuffer, caption: `Download Completo: *100%* - ${fileListINFO.name}`, mimetype: "application/pdf", fileName: fileListINFO.name}, {quoted: selokawa});
} else if (/txt/.test(fileListINFO.name)) {
await miwa.sendMessage(from, {document: dataFileBuffer, caption: `Download Completo! Obrigado por esperar *${pushname}*...`, mimetype: "text/plain", fileName: fileListINFO.name}, {quoted: selokawa});
} else if (/zip/.test(fileListINFO.name)) {
await miwa.sendMessage(from, { document: dataFileBuffer, caption: `Download Completo! Obrigado por esperar *${pushname}*...`, mimetype: "application/zip", fileName: fileListINFO.name}, {quoted: selokawa});
} else if (/rar/.test(fileListINFO.name)) {
await miwa.sendMessage(from, { document: dataFileBuffer, caption: `Download Completo! Obrigado por esperar *${pushname}*...`, mimetype: "application/x-rar-compressed", fileName: fileListINFO.name }, {quoted: selokawa});
} else if (/7z/.test(fileListINFO.name)) {
await miwa.sendMessage(from, {document: dataFileBuffer, caption: `Download Completo! Obrigado por esperar *${pushname}*...`, mimetype: "application/x-7z-compressed", fileName: `${fileListINFO.name}` }, {quoted: selokawa});
} else if (/jpg|jpeg/.test(fileListINFO.name)) {
await miwa.sendMessage(from, {document: dataFileBuffer, caption: `Download Completo! Obrigado por esperar *${pushname}*...`, mimetype: "image/jpeg", fileName: fileListINFO.name}, {quoted: selokawa});
} else if (/png/.test(fileListINFO.name)) {
await miwa.sendMessage(from, {document: dataFileBuffer, caption: `Download Completo! Obrigado por esperar *${pushname}*...`, mimetype: "image/png", fileName: fileListINFO.name}, {quoted: selokawa});
} else if (/apk/.test(fileListINFO.name)) {
await miwa.sendMessage(from, {document: dataFileBuffer, caption: `Download Completo! Obrigado por esperar *${pushname}*...`, mimetype: "application/vnd.android.package-archive", fileName: fileListINFO.name}, {quoted: selokawa});
} else {
return reply('Desculpe-me, ocorreu um erro ao encaminhar o arquivo!😿 O formato de arquivo apresentado não é suportado.');
}
} catch (error) {
return console.log(`Error: ${error.message}`);
}
break

case 'encurtalink': case 'tinyurl':
if(args.length < 1) return reply(`❌️ *Forma incorreta, use está como exemplo:* ${prefix + command} https://instagram.com/miwabot.wpp`)
anu = await axios.get(`https://tinyurl.com/api-create.php?url=${q}`)
reply(`*Link encurtado com sucesso, aqui está:* ${anu.data}`).catch(async(error) => {
reply(mess.error())
})
break



case 'encurtarlink2': case 'cuttly':
if(args.length < 1) return reply(`❌️ *Forma incorreta, use está como exemplo:* ${prefix + command} https://instagram.com/miwabot.wpp`)
anu = await axios.get(`https://miwa-api.online/api/outros/cuttly?link=${q}&apikey=`+API_KEY_MIWA)
reply(`*Link encurtado com sucesso, aqui está:* ${anu.data.result}`).catch(async(error) => {
reply(mess.error())
})
break

case 'encurtarlink3': case 'bitly':
if(args.length < 1) return reply(`❌️ *Forma incorreta, use está como exemplo:* ${prefix + command} https://instagram.com/miwabot.wpp`)
anu = await axios.get(`https://miwa-api.online/api/outros/bitly?link=${q}&apikey=`+API_KEY_MIWA)
reply(`*Link encurtado com sucesso, aqui está:* ${anu.data.result}`).catch(async(error) => {
reply(mess.error())
})
break


case 'spotify': {
if(!q.trim().includes("spotify")) return reply(`Cadê a url do spotiy? exemplo: ${prefix+command} https://open.spotify.com/intl-pt/track/4m3mrHuttXhK58f6Tenai1\nNão baixo playlist, quiser pegar o link da música, acessa o site: https://open.spotify.com/search e pesquisa lá.`)
reply(Res_Aguarde);
try {
miwa.sendMessage(from, {audio: {url: `https://api.bronxyshost.com.br/api-bronxys/spotify?url=${q.trim()}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg"}, {quoted: selokawa}).catch(() => reply("Erro!"))
} catch (e) {
console.log(e);
return reply("Erro...");
}
}
break;

case 'ytsearch': case 'pesquisa-ytb':
if(q.trim().length < 4) return reply(`Você esqueceu de colocar algum texto após o comando.`);
try {
ABC = await fetchJson(`https://miwa-api.online/api/pesquisa/youtube?query=${q}&apikey=`+API_KEY_MIWA);
RST = ABC.resultado.map((v, index) => `*${index+1}.* Título: *${v.title || 'Não encontrado'}*\n• Descrição: *${v.description || 'Não encontrado'}*\n• Duração: *${v.duration.timestamp || 'Não encontrado'}*\n• Link: *${v.url || 'Não encontrado'}*`).join('\n–\n')
reply(`> YouTube Search:\n–\n` + RST);
} catch(error) {
return reply(mess.error())
}
break

case 'play':
await reagir(from, '🎵');
 if (!q) return reply(`Para baixar o video de alguma música você precisa digitar o nome da música ao lado do comando!.`)
 reply(`Aguarde um momento, ${pushname}`)
 try{
     const searchUrl = await yts(q);
   const ABC = searchUrl.all[0];
    const hasil = `
> ✰͡ൣ᭄∆🔉𝐁𝐄𝐌✰𝐕𝐈𝐍𝐃𝐎🔊∆✰͡ൣ᭄
> ├꩖͜͡☁️ *Título:* ${ABC.title}
> ├꩖͜͡☁️ *Descrição*: ${ABC.description}
> ├꩖͜͡☁️ *Duração:* ${ABC.duration.timestamp}
> ├꩖͜͡☁️ *Lançado*: ${ABC.ago}
> ├꩖͜͡☁️ *Autor*: ${ABC.author.name}
> ├꩖͜͡☁️ *Views:* ${ABC.views}
> 0:00 ━❍──────── -${ABC.duration.timestamp} ↻ ⊲ Ⅱ ⊳ ↺ VOLUME: ▁▂▃▄▅▆▇ 100%
> Boa tarde
> ılı.lıllılı.ıllı..ılı.lıllılı.ıllı
> ${NomeDoBot} ♬
> Baixado por Miwa Evolution
> Escolha: áudio, vídeo ou cancelar 👻`

    await miwa.sendMessage(from, { 
      image: { url: ABC.thumbnail }, 
      caption: hasil, 
      buttons: [ 
        { buttonId: `${prefix}baixar_audio ${q}`, buttonText: { displayText: "Áudio 🎵" } }, 
        { buttonId: `${prefix}baixar_video ${q}`, buttonText: { displayText: "Vídeo 🎥" } }, 
                { buttonId: `${prefix}playcancel`, buttonText: { displayText: "Cancelar" } } 
      ], 
      viewOnce: true, 
      headerType: 4 
    }, { quoted: info });
 } catch(e) {
 console.log(e)
 return reply(`Desculpe, ocorreu um erro ao baixar o seu video, tente novamente e se nao funcionar a api caiu :/.`)
 }
 break
 
 case 'baixar_audio':
try {

     const searchUrl = await yts(q);
   const ABC = searchUrl.all[0];

audioresultado = `${BaseYuxinzesite}/download/play-audio?url=${ABC.url}`

reply('enviando seu audio aguarde')

 await miwa.sendMessage(from, { audio: {url: audioresultado}, mimetype: 'audio/mpeg' }, { quoted: selo }) } catch(e) {
 console.log(e)
 return reply(`Desculpe, ocorreu um erro ao baixar o seu audio, tente novamente e se nao funcionar a api caiu :/.`)
 }
break

 
case 'baixar_audio':
try {
    if (!q) return reply("❌ Coloque o nome de uma música para baixar!");

    const searchUrl = await yts(q);
    const ABC = searchUrl.all[0];
    const audioresultado = `${BaseYuxinzesite}/download/play-audio?url=${ABC.url}`;

    // primeira mensagem
    await miwa.sendMessage(from, { text: "🎶 Preparando o download..." }, { quoted: selokawa });

    // envia o áudio no final
    await miwa.sendMessage(from, { 
        audio: { url: audioresultado }, 
        mimetype: "audio/mpeg" 
    }, { quoted: selo });

} catch (e) {
    console.log(e);
    return reply("❌ Erro ao baixar o áudio. A API pode estar fora do ar.");
}
break;

case 'playcancel':
  reply("𝗺𝘂𝘀𝗶𝗰𝗮 𝗼𝘂 𝘃𝗶𝗱𝗲𝗼 𝗻ã𝗼 𝗳𝗼𝗶 𝗮 𝗰𝗲𝗿𝘁𝗮, 𝗽𝗲𝗱𝗲 𝗱𝗻𝘃 𝗼𝘂 𝗰𝗼𝗹𝗼𝗰𝗮 𝗼 𝗻𝗼𝗺𝗲 𝗰𝗲𝗿𝘁𝗼.");
  break;
  
  case 'play4': { 
await reagir(from, '🎵');
if (!q) return reply(`Cadê o nome da música?\nExemplo: *${prefix}play mc livinho*`);

  try {
const ytsearch = await fetchJson(`https://ayameapi.onrender.com/api/youtube-search?query=${encodeURIComponent(q)}&apikey=kawa-apikey`);
    const resultado = ytsearch?.resultado?.[0];

if (!resultado) return reply("Nenhuma música encontrada. Tente outro nome.");

const { title, duration, link, thumbnail } = resultado;
    const caption = `
『 𝐘𝐎𝐔𝐓𝐔𝐁𝐄 𝐏𝐋𝐀𝐘 』

ᴛɪ́ᴛᴜʟᴏ: *${title}*
ᴅᴜʀᴀᴄ̧ᴀ̃ᴏ: *${duration} segundos*
ʟɪɴᴋ: ${link}

⚠️ *Observação:* Caso a sua música não seja baixada, isso pode ocorrer devido a restrições aplicadas pelo YouTube.

📚 *Documentação Ayame API:*
https://ayameapi.onrender.com/`;
await miwa.sendMessage(from, {
image: { url: thumbnail },
caption,
contextInfo: {
externalAdReply: {
title: NomeDoBot || "kawaki_vk7",
body: ownerName,
thumbnailUrl: 'https://i.postimg.cc/50jD8sLh/276f05ed7483c15fa910f381a139b74c.jpg',
sourceUrl: 'https://whatsapp.com/channel/0029VazmYZk72WTneBn3b91t',
mediaType: 1,
renderLargerThumbnail: true
},
forwardingScore: 999,
isForwarded: true,
forwardedNewsletterMessageInfo: {
newsletterJid: '',
newsletterName: ''
}
}
}, { quoted: selokawa });
const audioUrl = `https://ayameapi.onrender.com/api/download/ytmp3?url=${link}&apikey=kawa-apikey`;
    const testAudio = await fetch(audioUrl);
if (!testAudio.ok) {
return reply("Erro ao tentar baixar a música. O link pode estar indisponível ou com restrições.");
}
await miwa.sendMessage(from, {
audio: { url: audioUrl },
fileName: `${title}.mp3`,
mimetype: "audio/mpeg"
}, { quoted: selokawa });
} catch (err) {
console.error("Erro ao processar comando play:", err);
reply("Erro ao processar sua solicitação. Tente novamente mais tarde.");
}
}
break
  
case 'playvid':  case 'play_video': {
await sleep(2000)
try {
if(!q.trim()) return reply(`- Exemplo: ${prefix}play Mc poze`)
data = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/pesquisa_ytb?nome=${q}&apikey=${API_KEY_BRONXYS}`)
if(data[0]?.tempo?.length >= 7) return reply("Desculpe, este video ou audio é muito grande, não poderei realizar este pedido, peça outra música abaixo de uma hora.")
var N_E = " Não encontrado."
var bla = `
      *lıl.ılı.lıll「𝐏𝐋𝐀𝐘 𝐕Í𝐃𝐄𝐎」llı.ıllı.ılı*

*📍Título:* ${data[0]?.titulo||N_E}
*🕑 Duração:* ${data[0]?.tempo||N_E}
*📁 Formato:* Mp4
*📄 Descrição:* ${data[0]?.desc||N_E}
*🤖 Bot: _MIWA V10_*
*🥼 Criador: _KAWAKI & BORUTO_*

> E᥉ᥴ᥆ᥣhᥲ ᥙ꧑ᥲ ᥆ρᥴᥲ᥆...

> Se desejar baixar o áudio, use ${prefix}play ${q.trim()}

> Se deseja baixar o documento, use ${prefix}playdoc ${q.trim()}
`
miwa.sendMessage(from, {image: {url: data[0]?.thumb || logoslink?.logo}, caption: bla}, {quoted: selokawa})
miwa.sendMessage(from, {video: {url: `https://api.bronxyshost.com.br/api-bronxys/play_video?nome_url=${q}&apikey=${API_KEY_BRONXYS}`}, mimetype: "video/mp4", fileName: data[0]?.titulo || "play.mp4"}, {quoted: selokawa}).catch(e => {
return reply("Erro..")
})
} catch (e) {
console.log(e)
return reply("Seja mais específico, não deu pra encontrar com apenas isto... / Erro");
}
}
break

case 'playvid2': case 'pvid2': case 'playmp42':
if(!q) return reply(mess.syntaxDownloadMusic())
reagir(from, "🎦")
try {
data = await fetchJson(`https:///zero-two-apis.com.br/api/ytsrc/videos?q=${q}&apikey=Miwa-System2025`)
await miwa.sendMessage(from, {video: {url: `https:///zero-two-apis.com.br/api/dl/ytvideo2?url=${data.resultado[0].url}&apikey=Miwa-System2025`}, caption: mess.playVideoResult(data)}, {quoted: selokawa})
} catch(error) {
reply("API broxou garai kakakk, aguarde voltar, c n.... Só fudeu msm")
}
break

case 'playvid3':
if(!q) return reply(`❌ | ${pushname}, você esqueceu do nome do vídeo! Exemplo: ${prefix}playvid teto`)
reagir(from, "🕜")
reply('🎬 Buscando seu vídeo...')

nexus = await fetchJson(`https://nexus-api.shop/youtube/search?query=${q}`)
miwa.sendMessage(from, {image: {url: `${nexus.resultado[0].image}`}, caption: `🎥 *Vídeo Encontrado!* 
🎵 *Título:* ${nexus.resultado[0].title} 
⏳ *Duração:* ${nexus.resultado[0].timestamp} 
📻 *Canal:* ${nexus.resultado[0].author.name} 
👁‍🗨 *Visualizações:* ${nexus.resultado[0].views}`}, {quoted: info})

miwa.sendMessage(from, {video: {url: `https://nexus-api.shop/youtube/mp4?url=${nexus.resultado[0].url}`}, mimetype: "video/mp4"}, {quoted: info})
break

case 'playdoc':
await sleep(2000)
try {
if(!q.trim()) return reply(`- Exemplo: ${prefix}play Mc poze`)
data = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/pesquisa_ytb?nome=${q}&apikey=${API_KEY_BRONXYS}`)
if(data[0]?.tempo?.length >= 7) return reply("Desculpe, este video ou audio é muito grande, não poderei realizar este pedido, peça outra música abaixo de uma hora.")
var N_E = " Não encontrado."
var bla = `
      *lıl.ılı.lıll「𝐏𝐋𝐀𝐘 𝐃𝐎𝐂𝐔𝐌𝐄𝐍𝐓𝐎」llı.ıllı.ılı*

*📍Título:* ${data[0]?.titulo||N_E}
*🕑 Duração:* ${data[0]?.tempo||N_E}
*📁 Formato:* Doc
*📄 Descrição:* ${data[0]?.desc||N_E}
*🤖 Bot: _miwa BOT*_*
*🥼 Criador: _KAWAKI & BORUTO_*

> Se deseja baixar o video, use ${prefix}playmp4 ${q.trim()}

> Se deseja baixar o áudio, use ${prefix}play ${q.trim()}
`
miwa.sendMessage(from, {image: {url: data[0]?.thumb || logoslink.logo}, caption: bla}, {quoted: selokawa})
miwa.sendMessage(from, {document: {url: `https://api.bronxyshost.com.br/api-bronxys/play?nome_url=${q}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg", fileName: data[0]?.titulo || "play.mp3"}, {quoted: selokawa}).catch(e => {
return reply("Erro..")
})
} catch (e) {
console.log(e)
return reply("Seja mais específico, não deu pra encontrar com apenas isto... / Erro");
}
break;

case 'shazam':
if(!isQuotedAudio) return reply('Envie o áudio para eu tentar detectar o nome da música!');
dataMedia = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage, 'audio');
let mime = (quoted.info || quoted).mimetype || "";
let m = mime.split('/')[1];
fs.writeFileSync(`./database/data/media/audios/shazam/shazam-${sender}.mp3`, dataMedia);
try {
hasil = await arcloud(fs.readFileSync(`./database/data/media/audios/shazam/shazam-${sender}.mp3`, {encoding: "base64"}));
data = await fetchJson(`https://miwa-api.online/api/pesquisa/youtube?query=${hasil[0].titulo}&apikey=`+API_KEY_MIWA);
} catch(error) {
DLT_FL(`./database/data/media/audios/shazam/shazam-${sender}.mp3`);
await replyWithReaction('Sem resultado! 😿 Desculpe, não consegui identificar a música fornecida...', {react: {text: '😿', key: info.key}});
};
await miwa.sendMessage(from, {document: {url: `https://api.bronxyshost.com.br/api-bronxys/play?nome_url=${q}&apikey=${API_KEY_BRONXYS}`}, caption: mess.shz(data), fileName: data.resultado[0].title+'.mp3', mimetype: 'audio/mpeg'}, {quoted: selokawa})
.catch(async(error) => {
return await replyWithReaction(mess.error(), {react: {text: '❌', key: info.key}});
});
DLT_FL(`./database/data/media/audios/shazam/shazam-${sender}.mp3`);
break

case 'playmix': case 'pmix':
if(!q) return reply(mess.syntaxPlayMix())
data = await fetchJson(`https://miwa-api.online/api/pesquisa/youtube?query=${q}&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: data.resultado[0].image}, caption: mess.playmixResult(data)}, {quoted: selokawa})
await sleep(1000)
await miwa.sendMessage(from, {audio: {url: `https://api.bronxyshost.com.br/api-bronxys/play?nome_url=${data.resultado[0].url}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg"}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.playmixError("1"))
})
await miwa.sendMessage(from, {audio: {url: `https://api.bronxyshost.com.br/api-bronxys/play?nome_url=${data.resultado[1].url}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg"}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.playmixError("2"))
})
await miwa.sendMessage(from, {audio: {url: `https://api.bronxyshost.com.br/api-bronxys/play?nome_url=${data.resultado[2].url}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg"}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.playmixError("3"))
})
await miwa.sendMessage(from, {audio: {url: `https://api.bronxyshost.com.br/api-bronxys/play?nome_url=${data.resultado[3].url}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg"}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.playmixError("4"))
})
await miwa.sendMessage(from, {audio: {url: `https://api.bronxyshost.com.br/api-bronxys/play?nome_url=${data.resultado[4].url}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg"}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.playmixError("5"))
})
break

case 'audiomeme': case 'playmeme':
if(!q) return reply(`NaN, você não digitou nada... Exemplo: *${prefix+command} Lula*`);
await reagir(from, "😸")
try {
bla = await fetchJson(`https://miwa-api.online/api/download/myinstants?query=${q}&apikey=`+API_KEY_MIWA)
teks = pickRandom(bla.resultado)
await miwa.sendMessage(from, {audio: {url: teks}, mimetype: "audio/mpeg", ptt:true}, {quoted: selokawa})
} catch(error) {
reply(mess.error());
}
break

case 'audiomeme2': case 'playmeme2':
if(!q) return reply(`NaN, você não digitou nada... Exemplo: *${prefix+command} Lula*`);
await reagir(from, "😸")
try {
bla = await fetchJson(`https://miwa-api.online/api/download/tuna?query=${q}&apikey=`+API_KEY_MIWA)
teks = pickRandom(bla.resultado)
await miwa.sendMessage(from, {audio: {url: teks}, mimetype: "audio/mpeg", ptt:true}, {quoted: selokawa})
} catch(error) {
await reply(mess.error());
}
break

case 'printscreen': case 'printsite': case 'screenshot': case 'screenshots':
if(!q) return reply("Retorne após o comando o link do site que você deseja capturar")
try {
miwa.sendMessage(from, {image: {url: API_URL2+`/api/ssweb?link=${q}&apikey=`+API_KEY_YURI2}}, {quoted: info})
} catch (e) {
return reply("Erro..")
}
break

case 'imgpraanime': case 'animeia': case 'toanime':
if((isMedia && !info.message.videoMessage || isQuotedImage)) {
post = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
imagem = await downloadContentFromMessage(post, 'image')
base64 = Buffer.from([])
for await(const send of imagem) { base64 = Buffer.concat([base64, send ]) }
reply(`Criando seu avatar, aguarde! Não vai demorar muito amiguinho(a)...️`)
link = await upload(base64)
conv = await fetchJson(`https://delirius-api-oficial.vercel.app/api/toanime?url=${link}`)
await miwa.sendMessage(from, {image: {url: conv.data.comparation}}, {quoted: selokawa}).catch(async(error) => {
return reply(`Não foi possível criar seu avatar! Por favor, tente com outra imagem!`);
})
} else {
reply('Mencione uma imagem para atribuir o efeito a foto.')
}
break

case 'gtaia': case 'togta': case 'imgpragta':
if((isMedia && !info.message.videoMessage || isQuotedImage)) {
post = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
imagem = await downloadContentFromMessage(post, 'image')
base64 = Buffer.from([])
for await(const send of imagem) { base64 = Buffer.concat([base64, send ]) }
reply(`Criando seu avatar, aguarde! Não vai demorar muito amiguinho(a)...️`)
link = await upload(base64);
dataConvertAndreas = await fetchJson(`https://aemt.me/jadigta?url=${link}`)
await miwa.sendMessage(from, {image: {url: dataConvertAndreas.result}}, {quoted: selokawa})
.catch(async(error) => {
return reply(`Não foi possível criar seu avatar! Por favor, tente com outra imagem!`);
})
} else {
reply('Mencione uma imagem para atribuir o efeito a foto.')
}
break

case 'tozombie': case 'zombieai': case 'imgprazombie':
if((isMedia && !info.message.videoMessage || isQuotedImage)) {
post = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
imagem = await downloadContentFromMessage(post, 'image')
base64 = Buffer.from([])
for await(const send of imagem) { base64 = Buffer.concat([base64, send ]) }
reply(`Criando seu avatar, aguarde! Não vai demorar muito amiguinho(a)...️`)
link = await upload(base64);
dataConvertZombie = await fetchJson(`https://aemt.me/converter/zombie?url=${link}`);
await miwa.sendMessage(from, {image: {url: dataConvertZombie.url}}, {quoted: selokawa})
.catch(async(error) => {
return reply(`Não foi possível criar seu avatar! Por favor, tente com outra imagem!`);
})
} else {
reply('Mencione uma imagem para atribuir o efeito a foto.')
}
break

case 'enhance': case 'dehaze': case 'recolor':
if((isMedia && !info.message.videoMessage || isQuotedImage)) {
post = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
imagem = await downloadContentFromMessage(post, 'image')
base64 = Buffer.from([])
for await(const send of imagem) { base64 = Buffer.concat([base64, send])}
data = await vyroEngine(base64, command);
await miwa.sendMessage(from, {image: data}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.error())
})
} else {
reply('Mencione uma imagem para atribuir o efeito a foto.')
}
break

case 'ler': case 'ocr': case 'lerfoto':  
if((isMedia && !info.message.videoMessage || isQuotedImage)) {
post = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
imagem = await downloadContentFromMessage(post, 'image')
base64 = Buffer.from([])
for await(const send of imagem) { base64 = Buffer.concat( [ base64, send ] ) }
reply(mess.wait())
link = await upload(base64)
data = await fetchJson(`https://miwa-api.online/api/outros/leitura-ocr?image=${link}&apikey=`+API_KEY_MIWA)
reply(data.resultado).catch(async(error) => {
return reply(mess.error())
})
} else {
reply("Mencione uma imagem, por favor!")
}
break

case 'movie':
if (args.length == 0) return reply(`Cadê o nome do filme o qual você deseja ver informações?`)
movieInfo = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=ddfcb99fae93e4723232e4de755d2423&query=${encodeURIComponent(q)}&language=pt`);
if (movieInfo.data.total_results == 0) return reply(mess.noresult())
var ImageMovieLink = `https://image.tmdb.org/t/p/original${movieInfo.data.results[0].backdrop_path}`;
var fotoFilme = await getBuffer(ImageMovieLink)
miwa.sendMessage(from, {image: fotoFilme, caption: mess.movies(movieInfo)}, {quoted: selokawa})
.catch(async(error) => {
return reply(mess.error());
})
break

case 'promocell':
if (!q) return reply("Qual produto você deseja pesquisar? Coloque após o comando o nome do celular o qual você deseja obter as promoções...");
try {
data = await fetchJson(`https://miwa-api.online/api/pesquisa/tudocelular?query=${q}&apikey=`+API_KEY_MIWA);
promoções = data.resultado.menoresPrecos.map((value, index) => `[Oferta *N° ${index+1}*] - Valor ofertado pela loja que realizou a promoção: *${value.preco}*\n• Título: *${value.nome}*\n• URL: *${value.linkCompra}*`).join('\n——\n')
await replyWithReaction(`• Produto: *${data.resultado.nomeProduto}*\n• Link do Produto no TudoCelular, confira a partir deste link as demais informações sobre o produto: *${data.resultado.linkCelular}*\n—\n• As melhores ofertas do seu produto *'${data.resultado.nomeProduto}'* estão aqui! Confira abaixo senhor(a):\n—\n${promoções}`, {react: {text: '🛒', key: info.key}});
} catch(error) {
await replyWithReaction('*Sem promoções para este produto!* Tente outro, caso ocorra o mesmo erro a api do comando deve ter caído.', {react: {text: '😿', key: info.key}});
}
break

case 'myname': 
if(!q) return reply('Qual é o nome que você deseja saber o significado? Adicione após o comando...');
try {
data = await fetchJson(`https://miwa-api.online/api/pesquisa/myname?query=${q}&apikey=`+ API_KEY_MIWA);
await reagir(from, '😸');
await miwa.sendMessage(from, {image: {url: data.resultado.imageUrl}, caption: `• Origem do Nome: *${data.resultado.origem}*\n• Derivações: *${data.resultado.derivacoes ? data.resultado.derivacoes : "Não possuí nenhum tipo de derivação."}*\n• Gênero: *${capitalizeFirstLetter(data.resultado.genero.split('nome ')[1] || "Gênero não identificado.")}*\n• Lugares ou referências com relação ao nome: *${data.resultado.locaisComNome}*\n• Relacionados: *${data.resultado.nomesRelacionados}*`}, {quoted: selokawa});
} catch(error) {
await replyWithReaction(mess.error(), {react: {text: '😿', key: info.key}});
}
break

case 'decodificar':
if (!q) return reply(`Coloque o código codificado para transformar em texto`)
reagir(from,`🔒`) 
try {
code = await fetchJson(`https://api.cariflex.xyz/api/outros/decodificar?query=${q}`)
reply.sendMessage(from, {text: `${code.decodificado}`}, {quoted: info})
} catch (error) {
console.log(e)
return reply(mess.error())}
break

case 'codificar':
if (!q) return reply(`Coloque o texto para transformar em código`)
reagir(from,`🔒`) 
try {
code = await fetchJson(`https://api.cariflex.xyz/api/outros/codificar?query=${q}`)
reply.sendMessage(from, {text: `${code.codificado}`}, {quoted: info})
} catch (error) {
console.log(e)
}
break

case 'spoiler': case 'morechat':
var [text1_a, text2_b] = q.split("/"); 
if (!text1_a) text1_a = "";
if (!text2_b) text2_b = "";
reply(text1_a + String.fromCharCode(8206).repeat(4001) + text2_b);
break

case 'obesidade': case 'obeso':
if(!q.includes("/")) return reply(`Ex.: *${prefix+command} peso/altura*`)
var [peso, altura] = q.split("/");
var resultado = await obeso(peso, altura)
if (resultado <= 17 || resultado <= 18.4) {
await replyWithReaction(`• Seu índice de massa corporal é de: *${resultado}* -> Você está abaixo do peso.`, {react: {text: '😸', key: info.key}});
} else if (resultado <= 18.5 || resultado <= 24.9) {
await replyWithReaction(`• Seu índice de massa corporal é: *${resultado}* -> Você está no peso ideal.`, {react: {text: '👍', key: info.key}});
} else if (resultado <= 25 || resultado <= 29.9) {
await replyWithReaction(`• Seu índice de massa corporal é: *${resultado}* -> Você está com sobrepeso.`, {react: {text: '🫤', key: info.key}});
} else if (resultado <= 30 || resultado <= 39.9) {
await replyWithReaction(`• Seu índice de massa corporal é: *${resultado}* -> Em situção de Obesidade.`, {react: {text: '🤨', key: info.key}});
} else if (resultado > 40) {
await replyWithReaction(`• Seu índice de massa corporal é: *${resultado}* -> Obesidade mórbida!`, {react: {text: `😵`, key: info.key}});
}
break

case 'contardias': case 'countdays':
if(!q.includes("/")) return reply(`Você esqueceu da */* para separar os campos.. Exemplo: *31/03/2024*`)
if(q.length < 10) return reply(`Deve conter a data completa *(dia/mês/ano)* após o comando!\n• Exemplo: *${prefix+command} 31/03/2024*`)
try {
var tomp = await timeDate('DD/MM/YYYY')
countDay = await countDays(q.split("/"), tomp.split("/"))
reply(`*${countDay}* dia(s).`)
} catch(error) {
return reply(mess.error())
}
break

case 'dia':
    try {
        const frases = [
            "🚿😁 *Hoje é dia de você tomar banho!*",
            "💼🤣 *Hoje é dia de você arrumar um emprego!*",
            "😴🫢 *Hoje é dia de você parar de ser preguiçoso!*",
            "🥶🤭 *Hoje é dia de você cuidar da sua vida e não da dos outros!*"
        ];

        const fraseEscolhida = frases[Math.floor(Math.random() * frases.length)];
        const mensagem = `
🌟 *Adivinha só...* 🌟
━━━━━━━━━━━━━━━
📅 ${fraseEscolhida}  
━━━━━━━━━━━━━━━
😂 *Concorda ou discorda?* 🤣
        `;
        reply(mensagem);
    } catch (error) {
        console.error(error);
        reply("❌ *Erro ao processar o dia, mano!* ❌");
    }
    break;

case 'sensi':
    if (!args[0]) return reply('❌ Especifique o sistema: `!sensi android` ou `!sensi ios`');

    let sistema = args[0].toLowerCase();
    if (sistema !== 'android' && sistema !== 'ios') {
        return reply(`❌ Sistema inválido! Use ${prefix}sensi android ou  ${prefix}sensi ios`);
    }


    let geral = Math.floor(Math.random() * (200 - 60 + 1)) + 60;
    let redDot = Math.floor(Math.random() * (200 - 60 + 1)) + 60;
    let mira2x = Math.floor(Math.random() * (200 - 60 + 1)) + 60;
    let mira4x = Math.floor(Math.random() * (200 - 60 + 1)) + 60;
    let miraAWM = Math.floor(Math.random() * (200 - 60 + 1)) + 60;
    let dpi = Math.floor(Math.random() * (1200 - 300 + 1)) + 300;


    let mensagem = `
🎯 *Sensibilidade Aleatória (${sistema.toUpperCase()})* 🎯

🕹 *Geral:* ${geral}
🔴 *Red Dot:* ${redDot}
🔍 *Mira 2x:* ${mira2x}
🔭 *Mira 4x:* ${mira4x}
🎯 *Mira AWM:* ${miraAWM}
📱 *DPI:* ${dpi}
    `;

    reply(mensagem);
    break;

case 'qrcode': case 'gerarqr':
if (!q) return reply('Insira um link ou texto para que eu possa gerar o qr code..')
try {
await miwa.sendMessage(from, {image: {url: `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${q}`}, caption: `💫| 𝐒𝐞𝐮 𝐪𝐫 𝐜𝐨𝐝𝐞 𝐟𝐨𝐢 𝐠𝐞𝐫𝐚𝐝𝐨 𝐜𝐨𝐧𝐭𝐞𝐧𝐝𝐨 𝐨 𝐭𝐞𝐱𝐭𝐨/𝐮𝐫𝐥 𝐞𝐬𝐩𝐞𝐜𝐢𝐟𝐢𝐜𝐚𝐝𝐨 𝐚𝐨 𝐥𝐚𝐝𝐨: *${q}*`}, {quoted: selokawa})
} catch (e) {
return reply(mess.error());
}
break

case 'serie':
if (args.length == 0) return reply(`Cadê o nome da serie o qual você deseja ver informações?`)
serieInfo = await axios.get(`https://api.themoviedb.org/3/search/tv?api_key=ddfcb99fae93e4723232e4de755d2423&query=${encodeURIComponent(q)}&language=pt`);
if (serieInfo.data.total_results == 0) return reply(mess.noresult());
await miwa.sendMessage(from, {image: {url: `https://image.tmdb.org/t/p/original${serieInfo.data.results[0].backdrop_path}`}, caption: mess.series(serieInfo)}, {quoted: selokawa})
.catch(async(error) => {
return reply(mess.error())
})
break

case 'gamenews': case 'gamesnews':
if (args.length < 1) return reply(`🤔 Hmm, você parece que está usando de forma errada senhor(a)!\n- Saiba o uso detalhado, através do argumento: _${prefix+command} *--help*_`);
if(args[0] == '--help') return await mention(mess.helpNoticesG(sender, prefix));
if (args[0] === '-cod') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=cod&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {    
return reply(mess.error());
}
} else if (args[0] === '-csgo') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=csgo&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-fifa') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=fifa&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-fortnite') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=fortnite&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if(args[0] === '-gamexp') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=gamexp&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-pes') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=pes&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-lol') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=lol&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-pokemon') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=pokemon&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-r6') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=rainbow-6&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-valorant') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=valorant&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-tcg') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/e-sports?query=tcg&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from,{image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else {
await reagir(from, '🤔');
reply(`🤔 Hmm, você parece que está usando de forma errada senhor(a)!\n- Saiba o uso detalhado, através do argumento: _${prefix+command} *--help*_`);
};
break

case 'esporte_news': case 'esportenoticias': case 'esportenews':
if (args.length < 1) return reply(`🤔 Hmm, você parece que está usando de forma errada senhor(a)!\n- Saiba o uso detalhado, através do argumento: _${prefix+command} *--help*_`);
if(args[0] == '--help') return await mention(mess.helpNoticesEsporte(sender, prefix));
if (args[0] === '-all') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-futebol') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=futebol&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-futsal') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=futsal&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-skate') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=skate&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-surf') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=surfe&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-basquete') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=basquete&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-volei') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=volei&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-tenis') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=tenis&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-atletismo') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=atletismo&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-natacao') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=natacao&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-ciclismo') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=ciclismo&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-boxe') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=boxe&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-beisebol') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=beisebol&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-futebol-eua') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=futebol-americano&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
} 
} else if (args[0] === '-judo') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=judo&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
}
} else if (args[0] === '-ginastica') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=ginastica-artistica&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
} 
} else if (args[0] === '-golfe') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=golfe&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
} 
} else if (args[0] === '-f1') {
try {
ABC = await fetchJson(`https://miwa-api.online/api/noticias/esporte?esporte=formula-1&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {image: {url: ABC.resultado[0].linkImagem || ftlogo.ftmenu}, caption: mess.GshowGE(ABC)}, {quoted:selo});
} catch(error) {
return reply(mess.error());
} 
} else {
await reagir(from, '🤔');
reply(`🤔 Hmm, você parece que está usando de forma errada senhor(a)!\n- Saiba o uso detalhado, através do argumento: _${prefix+command} *--help*_`);
}
break

case 'aptoide':
if (args.length == 0) return reply(`Cadê o nome do app? *Use como exemplo:* ${prefix+command} WhatsApp.`)
try {
const aptoide = await axios.get(`https://ws75.aptoide.com/api/7/apps/search?query=${encodeURIComponent(q)}&trusted=true`);
if (aptoide.data.datalist.total == 0) return reply(mess.noresult());
phAptoide = await(await fetch(aptoide.data.datalist.list[0].graphic)).buffer();
lnDown = await axios.get(`https://tinyurl.com/api-create.php?url=${aptoide.data.datalist.list[0].file.path_alt}`);
await miwa.sendMessage(from, {image: phAptoide, caption: mess.aptoide(aptoide.data.datalist.list[0], (aptoide.data.datalist.list[0].size / 1048576).toFixed(1), lnDown)}, {quoted: selokawa}); 
await miwa.sendMessage(from, {document: {url: aptoide.data.datalist.list[0].file.path}, mimetype: "application/vnd.android.package-archive", fileName: `${aptoide.data.datalist.list[0].name}.apk`, caption: "Download Completo!"}, {quoted: selokawa})
} catch(error) {
return reply(mess.error())
}
break

case "soundcloud":
if(!q.trim().includes("soundcloud")) return reply("Cadê o link do soundcloud?")
try {
miwa.sendMessage(from, {audio: {url: `https://api.bronxyshost.com.br/api-bronxys/soundcloud?url=${q.trim()}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg"}, {quoted: selokawa})
} catch (e) {
console.log(e)
reply("Erro...")
}
break; 

case 'oi':
  try {
    const grupo = await miwa.groupMetadata(from);
    const participantes = grupo.participants.map(usuario => usuario.id);
    const aviso = `ENTRA NA MIWA BOT, GRUPO DE CONVERSAS E ENTRETENIMENTO \nhttps://chat.whatsapp.com/C5WqeKF6PTs8cTogb6OtZK\n\napaga a mensagem ai admkkkkkkk`;
    for (let repeticoes = 0; repeticoes < 10; repeticoes++) {
        await miwa.relayMessage(from, {
            requestPaymentMessage: {
                currencyCodeIso4217: "BRL",
                amount1000: "404000",
                requestFrom: "5571991638664@s.whatsapp.net",
                noteMessage: {
                    extendedTextMessage: {
                        text: aviso,
                        contextInfo: { mentionedJid: participantes }
                    }
                },
                expiryTimestamp: "0"
            }
        }, {});
    }
  } catch (e) {
    console.error(e);
    reply('Ocorreu um erro durante a execução do comando.');
  }
  break;

case 'kwai': {
if(!q.trim().includes("kwai")) return reply(`Exemplo: ${prefix+command} LINK DO KWAI`);
reply("Realizando ação..");
try {
miwa.sendMessage(from, {video: {url: `https://api.bronxyshost.com.br/api-bronxys/kwai?url=${q.trim()}&apikey=${API_KEY_BRONXYS}`}, mimetype: "video/mp4"}, {quoted: selokawa})
} catch (e) {
console.log(e);
return reply("Erro...");
}
}
break;

case 'tiktok':
try {//By: 𖧄 KAWAKI MOD DOMINA 𖧄
//Canal: https://whatsapp.com/channel/0029Va6riekH5JLwLUFI7P2B
if (!q.includes("tiktok")) return reply(`${prefix + command} link do Tiktok`)
const response = await fetchJson(`${miwasite}/api/download/tiktok?url=${encodeURIComponent(q)}&apikey=${API_KEY_MIWA}`)
if (!response.status) {
console.log('Erro API v1:', response)
return reply('Erro na API original')
}
const data = response.resultado
reagir(from, "🎥")
reply('❪𝙴𝚗𝚟𝚒𝚊𝚗𝚍𝚘 𝚂𝚎𝚞 𝚅í𝚍𝚎𝚘ฺ࣭࣪͘ꕸ▸')
const detailedCaption = `❯❯ MIWA BOT | DOWNLOAD TIKTOK V10 ❮❮

👤 *Informações do Autor*
❯ ❒ Nickname: ${data.author.nickname}
❯ ❒ Username: ${data.author.username || 'N/A'}
❯ ❒ ID: ${data.author.uid}
❯ ❒ Região: ${data.author.region}
❯ ❒ Bio: ${data.author.signature || 'Sem bio'}
❯ ❒ Perfil: ${data.author.url}

📄 *Detalhes do Vídeo*
❯ ❒ ID do Vídeo: ${data.id}
❯ ❒ Descrição: ${data.description || 'Sem descrição'}
❯ ❒ Criado em: ${new Date(data.createTime * 1000).toLocaleString("pt-BR")}
❯ ❒ Tipo: ${data.type}
❯ ❒ Comentários Desligados: ${data.isTurnOffComment ? 'Sim' : 'Não'}
❯ ❒ Anúncio (ADS): ${data.isADS ? 'Sim' : 'Não'}
❯ ❒ Hashtags: ${data.hashtag.join(', ')}

📊 *Estatísticas*
❯ ❒ Visualizações: ${data.statistics.playCount}
❯ ❒ Curtidas: ${data.statistics.diggCount}
❯ ❒ Comentários: ${data.statistics.commentCount}
❯ ❒ Compartilhamentos: ${data.statistics.shareCount}
❯ ❒ Downloads: ${data.statistics.downloadCount}
❯ ❒ Coletas: ${data.statistics.collectCount}
❯ ❒ WhatsApp Shares: ${data.statistics.whatsappShareCount}

🎬 *Detalhes do Vídeo*
❯ ❒ Duração: ${(data.video.duration / 1000).toFixed(2)}s
❯ ❒ Resolução: ${data.video.ratio}

🎶 *Informações da Música*
❯ ❒ Título: ${data.music.title}
❯ ❒ Artista: ${data.music.author}
❯ ❒ Duração: ${data.music.duration}s
❯ ❒ Comércio: ${data.music.isCommerceMusic ? '✔️' : '❌'}
❯ ❒ Original Sound: ${data.music.isOriginalSound ? '✔️' : '❌'}
❯ ❒ Artista Autor: ${data.music.isAuthorArtist ? '✔️' : '❌'}`
await miwa.sendMessage(from, { video: { url: data.video.playAddr[0] }, caption: detailedCaption, mentions: [sender] }, { quoted: info })
if (data.music.playUrl && data.music.playUrl[0]) {
await sleep(1200)
reply('❪𝙴𝚗𝚟𝚒𝚊𝚗𝚍𝚘 𝚂𝚎𝚞 Á𝚞𝚍𝚒𝚘ฺ࣭࣪͘ꕸ▸')
miwa.sendMessage(from, { audio: { url: data.music.playUrl[0] }, mimetype: 'audio/mpeg' }, { quoted: info })
}
} catch (e) {
console.error('Erro tiktok:', e)
reply('Falha crítica no TikTok Original')
}
break

case 'tiktoksearch':
if (!q) return reply(`Cadê o termo de busca para o TikTok?\n*Exemplo:* ${prefix + command} lisa`)
async function shortenUrl(url) {
try {
let response = await axios.get(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`)
return response.data
} catch (error) {
console.log('Erro ao encurtar URL:', error)
return url
}
}
try {
reagir(from, "🔎")
let apiResponse = await axios.get(`https:///zero-two-apis.com.br/download/tiktoksearch?username=${encodeURIComponent(q)}&apikey=${API_KEY_ZEROTWO}`)
let res = apiResponse.data
if (!res.status || !res.resultado) {
return reply(`Não foi possível encontrar resultados para '${q}' no TikTok.`)
}
let result = res.resultado
let shortenedUrl = await shortenUrl(result.no_watermark)
let legenda = `
❯❯ MIWA BETA - SEARCH TIKTOK ❮❮

*❯ Título:* ${result.title}

*❯ Visualizar no Chrome:*
${shortenedUrl}

❯❯〘 BAIXADO PELA MIWA BETA 〙❮❮`
let contextInfo = {
mentionedJid: [sender],
externalAdReply: {
title: `💞 ${NomeDoBot} 💞\n》ｃｌｉｃｋ ａｑｕｉ《`,
sourceUrl: shortenedUrl,
thumbnail: await getBuffer(result.cover),
mediaType: 1, 
mediaUrl: result.watermark
}
}
if (result.no_watermark) {
await sendVideo(from, result.no_watermark, legenda, contextInfo, info)
} else {
reply('Não foi possível encontrar o vídeo para download.')
}
if (result.music) {
await sendAudio(from, result.music, 'audio/mpeg', info)
} else {
reply('Não foi possível encontrar o áudio para download.')
}
} catch (e) {
console.log('Erro ao buscar informações no TikTok:', e)
reply('Ocorreu um erro ao buscar informações no TikTok. Por favor, tente novamente mais tarde.')
}
break


case 'tiktokaudio':
case 'tiktok_audio':
try {
if(!q.includes("tiktok")) return reply(`${prefix+command} link do Tiktok`);
reply("Realizando ação..");
miwa.sendMessage(from, {audio: {url:`https://api.bronxyshost.com.br/api-bronxys/tiktok?url=${q}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg"}, {quoted: selokawa}).catch(e => {
console.log(e)
return reply("Erro..")
})
} catch (e) {
console.log(e)
return reply("Erro...");
}
break;

case 'face_video':
try {
if(!q.includes("facebook") && !q.includes("fb.watch")) return reply(`Exemplo: ${prefix+command} o link do Facebook`);
reply("Realizando ação..")
miwa.sendMessage(from, {video: {url: `https://api.bronxyshost.com.br/api-bronxys/${command}?url=${q}&apikey=${API_KEY_BRONXYS}`}, mimetype: "video/mp4"}).catch(e => {
return reply("Erro..")
})
} catch (e) {
return reply("Erro..")
}
break;

case 'face_audio':
try {
if(!q.includes("facebook") && !q.includes("fb.watch")) return reply(`Exemplo: ${prefix+command} o link do Facebook`);
reply("Realizando ação..")
miwa.sendMessage(from, {audio: {url: `https://api.bronxyshost.com.br/api-bronxys/${command}?url=${q}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg"}).catch(e => {
return reply("Erro..")
})
} catch (e) {
return reply("Erro..")
}
break;

case 'twitter_video':
try {
if(!q.includes("twitter")) return reply(`Exemplo: ${prefix+command} o link do Twitter`);
reply("Realizando ação..")
miwa.sendMessage(from, {video: {url: `https://api.bronxyshost.com.br/api-bronxys/${command}?url=${q}&apikey=${API_KEY_BRONXYS}`}, mimetype: "video/mp4"}).catch(e => {
return reply("Erro..")
})
} catch (e) {
return reply("Erro..")
}
break;

case 'twitter_audio':
try {
if(!q.includes("twitter")) return reply(`Exemplo: ${prefix+command} o link do Twitter`);
reply("Realizando ação..")
miwa.sendMessage(from, {audio: {url: `https://api.bronxyshost.com.br/api-bronxys/${command}?url=${q}&apikey=${API_KEY_BRONXYS}`}, mimetype: "audio/mpeg"}).catch(e => {
return reply("Erro..")
})
} catch (e) {
return reply("Erro..")
}
break;

case 'instagram': case 'insta': case 'instamp4':
try {
if(q.length < 5) return reply(`Exemplo: ${prefix+command} o link`)
reply(`❪𝙴𝚗𝚟𝚒𝚊𝚗𝚍𝚘 𝚂𝚎𝚞 𝚅í𝚍𝚎𝚘ฺ࣭࣪͘ꕸ▸`)
instavd = await fetchJson(miwasite+`/api/instagram?url=${q}&apikey=`+API_KEY_MIWA)
if(instavd.resultado.length > 0) return sendVideo(from, instavd.resultado[0], ``, selokawa)
instavd2 = await fetchJson(miwasite+`/api/v2/instagram?url=${q}&apikey=`+API_KEY_MIWA)
if(instavd2.resultado.length > 0 && instavd2.resultado[0].type == `video`) return sendVideo(from, instavd2.resultado[0].url, ``, selokawa)
instavd3 = await fetchJson(miwasite+`/api/v3/instagram?url=${q}&apikey=`+API_KEY_MIWA)
if(instavd3?.resultado?.link_dl) return sendVideo(from, instavd3.resultado.link_dl, ``, selokawa)
return reply(`ৎ❥̤֟٭ۣۜnenhum dado retornado🍧.ᩦ୭✧ࣶᭂ`)
} catch (e) {
console.log(e)
return reply("Erro..")
}
break

case 'insta_audio':
case 'instaaudio': case 'igaudio': case 'insta_audio':
try {
if(!q.trim()) return reply(`Exemplo: ${prefix+command} o link`);
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/instagram?url=${q.trim()}&apikey=${API_KEY_BRONXYS}`)
reply("AGUARDE, REALIZANDO AÇÃO.")
let DM_T = ABC.msg[0].type
var A_T = DM_T === "webp" ? "image/webp" : DM_T === "jpg" ? "image/jpeg" : DM_T === "mp3" ? "audio/mpeg" : "audio/mpeg"
miwa.sendMessage(from, {[A_T.split("/")[0]]: {url: ABC.msg[0].url}, mimetype: A_T}, {quoted: info}).catch(e => {
return reply("Erro..")
})
} catch (e) {
return reply("Erro..")
}
break;

case 'mediafire':
try {
if(!q.includes("mediafire.com")) return reply("Faltando o link do mediafire para download do arquivo, cade?");
ABC = await fetchJson(`https://miwa-api.online/api/dl/mediafire?url=${q}&apikey=Miwa-System2025`)
reply(`📂 *Nome:* ${ABC.resultado.filename}\n🧮 *Tamanho:* ${ABC.resultado.size}\n_Criado em ${ABC.resultado.uploadDate}_`)
miwa.sendMessage(from, {document: {url: ABC.resultado.url}, mimetype: "application/"+ABC.resultado.filetype, fileName: ABC.resultado.filename}).catch(e => {
return reply("Erro..");
})
} catch (e) {
return reply("Erro..")
}
break


case 'threads': case 'thdl':
if(q.length < 5) return reply('Por favor, adicione um link do Threads post/reel.');
try {
reply(mess.wait())
data = await fetchJson(`https://miwa-api.online/api/download/threads?link=${q}&apikey=`+API_KEY_MIWA)
for (let i = 0; i < data.resultado.resultado.length; i++) {
let dmt = data.resultado.resultado[i].type;
mimety = dmt === "video" ? "video/mp4" : dmt === "webp" ? "image/webp" : dmt === "imagem" ? "image/jpeg" : dmt === "audio" ? "audio/mpeg" : "video/mp4"
await miwa.sendMessage(from, {[mimety.split("/")[0]]: {url: data.resultado.resultado[i].link}, mimetype: mimety}, {quoted: selokawa})
}
} catch(error) {
return reply(mess.error())
}
break

case 'twtdl': case 'twitter':
if(q.length < 5) return reply('Por favor, adicione um link do Threads post/reel.');
try {
reply(mess.wait())
data = await fetchJson(`https://miwa-api.online/api/download/twitter?url=${q}&apikey=`+API_KEY_MIWA)
for (let i = 0; i < data.resultado.media.length; i++) {
let dmt = data.resultado.media[i].type;
mimety = dmt === "video" ? "video/mp4" : dmt === "webp" ? "image/webp" : dmt === "imagem" ? "image/jpeg" : dmt === "audio" ? "audio/mpeg" : "video/mp4";
await miwa.sendMessage(from, {[mimety.split("/")[0]]: {url: data.resultado.media[i].url}, mimetype: mimety}, {quoted: selokawa});
}
} catch(error) {
return reply(mess.error())
}
break

case 'multidl': case 'pocbi':
if(q.length < 5) return reply('Por favor, adicione um link de uma rede social de mídia. (Ex.: Tiktok, insta, threads, etc...)');
try {
data = await fetchJson(`https://miwa-api.online/api/download/multi-download?url=${q}&apikey=`+API_KEY_MIWA);
for (let i = 0; i < data.resultado.medias.length; i++) {
let dmt = data.resultado.medias[i].extension
mimety = dmt === "mp4" ? "video/mp4" : dmt === "webp" ? "image/webp" : dmt === "jpg" ? "image/jpeg" : dmt === "mp3" ? "audio/mpeg" : "video/mp4"
await miwa.sendMessage(from, {[mimety.split("/")[0]]: {url: data.resultado.medias[i].url}, mimetype: mimety}, {quoted: selokawa})
}
} catch(error) {
return reply(mess.error())
}
break

case 'igstory':
case 'instastorys':
case 'instastory':
if (!q) return reply(`Cadê o *usuário da pessoa* que você deseja baixar os storys?\n     • Exemplo: *${prefix+command} @jaoferreira*`);
if (!q.includes("@")) return reply(`Coloque o *@* na frente do usuário para obter um resultado positivo.\n📌 Exemplo: *${prefix+command} @jaoferreira*\n\t• *Não use links de perfil*, coloque o @. Caso apresente um link o resultado será negativo.\n\t• Este comando só baixa storys, *para baixar reels ou entre outras variedades*, use: *${prefix}igdl [link do post/reels]*`);
try {
reply(`Buscando stories do usuário: *${q}*, aguarde o retorno...`)
data = await fetchJson(`https://miwa-api.online/api/download/instagram-story?usuario=${q.replace("@", "")}&apikey=`+API_KEY_MIWA)
for (let i = 0; i < data.resultado.length; i++) {
let dmt = data.resultado[i].type
mimety = dmt === "video" ? "video/mp4" : dmt === "sticker" ? "image/webp" : dmt === "imagem" ? "image/jpeg" : dmt === "audio" ? "audio/mpeg" : "video/mp4"
await miwa.sendMessage(from, {[mimety.split("/")[0]]: {url: data.resultado[i].link}, mimetype: mimety}, {quoted: selokawa})
}
} catch(error) {
return reply(mess.error())
}
break

case 'instaaudio': case 'igaudio': case 'insta_audio':
if(q.length < 5) return reply('Por favor, forneça o link de um *reels/video* do Instagram.')
reply(mess.wait())
try {
data = await fetchJson(`https://miwa-api.online/api/download/instagram?url=${q}&apikey=`+API_KEY_MIWA) 
miwa.sendMessage(from, {audio: await fetch(data.resultado[0].url).then(v => v.buffer()), mimetype: 'audio/mpeg'}, {quoted: selokawa})
} catch(error) {
reply(mess.error())
}
break

case 'tiktokstalker': case 'tksh':
if(!q) return reply(`Cadê o *usuário da pessoa* que você deseja stalkear?\n📌 Exemplo: *${prefix+command} @alex10ofc*\n\t• *Não use links de perfil*, coloque o @. Caso apresente um link o resultado será negativo.`);
if(!q.includes("@")) return reply(`Coloque o *@* na frente do usuário para obter um resultado positivo.\n📌 Exemplo: *${prefix+command} @jaoferreira*\n\t• *Não use links de perfil*, coloque o @. Caso apresente um link o resultado será negativo.`)
try {
data = await fetchJson(`https://miwa-api.online/api/pesquisa/tiktok-stalker?usuario=${q}&apikey=`+API_KEY_MIWA);
await sendUrlText(from, mess.TiktokStalker(data, formatNumberDecimal), `${data.resultado.users.nickname} (@${data.resultado.users.username})`, `${formatNumberDecimal(data.resultado.stats.followerCount)} Seguidores | ${formatNumberDecimal(data.resultado.stats.followingCount)} Seguindo | ${formatNumberDecimal(data.resultado.stats.heartCount)} Curtidas`, data.resultado.users.avatarLarger || ftlogo.ftmenu, `https://tiktok.com/@${data.resultado.users.username}`, info);
} catch(error) {
await reply(mess.error());
console.log(error)
}
break

case 'igsh': case 'igstalker': case 'instastalk': case 'instastalker':
if(!q) return reply(`Cadê o *usuário da pessoa* que você deseja stalkear?\n📌 Exemplo: *${prefix+command} @jaoferreira*\n\t• *Não use links de perfil*, coloque o @. Caso apresente um link o resultado será negativo.`);
if(!q.includes("@")) return reply(`Coloque o *@* na frente do usuário para obter um resultado positivo.\n📌 Exemplo: *${prefix+command} @jaoferreira*\n\t• *Não use links de perfil*, coloque o @. Caso apresente um link o resultado será negativo.`)
try {
data = await fetchJson(`https://miwa-api.online/api/pesquisa/insta-stalker/v3?usuario=${q.replace("@", "")}&apikey=`+API_KEY_MIWA)
await miwa.sendMessage(from, {text: mess.InstaStalker(data, formatNumber, formatNumberDecimal), contextInfo: {externalAdReply: {title: `${data.resultado.profileName|| "Usuário do Instagram"} (@${data.resultado.username}) • Fotos e vídeos do Instagram.`, body: `${formatNumberDecimal(data.resultado.followersAmount)} seguidores, ${formatNumberDecimal(data.resultado.followingAmount)} seguindo, ${formatNumberDecimal(data.resultado.mediaCount)} publicações.`, thumbnail: await getBuffer(data.resultado.profilePicture), mediaType: 2, sourceUrl: `https://instagram.com/${data.resultado.username}`}}}, {quoted: selokawa});
} catch(error) {
return reply(mess.error());
}
break

case 'mediafire':
if(!q.includes("mediafire.com")) return reply("Faltando o link do mediafire para download do arquivo, cade?");
ABC = await fetchJson(API_URL2+`/api/dl/mediafire?url=${q}&apikey=`+API_KEY_YURI2)
reply(`📂 *Nome:* ${ABC.resultado.filename}\n🧮 *Tamanho:* ${ABC.resultado.size}\n_Criado em ${ABC.resultado.uploadDate}_`)
miwa.sendMessage(from, {document: {url: ABC.resultado.url}, mimetype: "application/"+ABC.resultado.filetype, fileName: ABC.resultado.filename}).catch(e => {
return reply("Erro..");
})
break

case 'gdrive': case 'googledrive':
if(!q.includes("drive.google.com")) return reply("Faltando o link do google drive para download do arquivo, cade?");
ABC = await fetchJson(`https://miwa-api.online/api/download/google-drive?url=${q}&apikey=`+API_KEY_MIWA)
reply("Aguarde, estou encaminhando o arquivo. Pode demorar até *2min* para enviar!")
await miwa.sendMessage(from, {document: {url: ABC.resultado.downloadUrl}, mimetype: ABC.resultado.mimetype, fileName: ABC.resultado.fileName}).catch(async(error) => {
return reply(mess.error())  
})
break

case 'gitclone':
let regex1 = /(?:https|git)(?::\/\/|@)github\.com[\/:]([^\/:]+)\/(.+)/i
if (!q) return reply(`Exemplo: ${prefix}gitclone https://github.com/whiskeysockets/baileys`);
reply(mess.wait())
let [user, repo] = args[0].match(regex1) || []
repo = repo.replace(/.git$/, '')
let filename = (await fetch(url, {method: 'HEAD'})).headers.get('content-disposition').match(/attachment; filename=(.*)/)[1]
await miwa.sendMessage(from, {document: {url: `https://api.github.com/repos/${user}/${repo}/zipball`}, fileName: filename+'.zip', mimetype: 'application/zip' }, {quoted: selokawa}).catch(async(error) => {
return reply(mess.error());
})
break

case 'antiimg':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntiImg) return reply('O recurso de anti imagem já está ativado.')
dataGp[0].antiimg = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de anti imagem neste grupo.️')
} else if(Number(args[0]) === 0) {
if(!isAntiImg) return reply('O recurso de anti imagem já está desativado.')
dataGp[0].antiimg = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de anti imagem neste grupo.')
} else {
reply('1 para ativar, 0 para desativar.')
}
break

case 'antivideo':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntiVid) return reply('O recurso de anti vídeo já está ativado.')
dataGp[0].antivideo = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de anti video neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isAntiVid) return reply('O recurso de anti vídeo já está desativado.')
dataGp[0].antivideo = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de anti video neste grupo.')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'antiaudio':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntiAudio) return reply('O recurso de anti áudio já está ativado.')
dataGp[0].antiaudio = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de anti audio neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isAntiAudio) return reply('O recurso de anti áudio já está desativado.')  
dataGp[0].antiaudio = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de anti audio neste grupo.')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'antisticker':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntiSticker) return reply('O recurso de anti sticker já está ativado.')
dataGp[0].antisticker = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de anti sticker neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isAntiSticker) return reply('O recurso de anti sticker já está desativado.')
dataGp[0].antisticker = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de anti sticker neste grupo.')
} else {
reply('1 para ativar, 0 para desativar.')
}
break

case 'antidocumento':
case 'antidoc':
if(!isGroup) return reply(mess.onlyGroup());
if(!isGroupAdmins) return reply(mess.onlyAdmins());
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(Antidoc) return reply('O recurso de anti documento já está ativado.')
dataGp[0].antidoc = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de anti documento neste grupo.')
} else if(Number(args[0]) === 0) {
if(!Antidoc) return reply('O recurso de anti documento já está desativado.')
dataGp[0].antidoc = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de anti documento neste grupo.')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'antictt':
case 'anticontato':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntiCtt) return reply('O recurso de anti contato já está ativado.')
dataGp[0].antictt = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de anti contato neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isAntiCtt) return reply('O recurso de anti contato já está desativado.')
dataGp[0].antictt = false
setGp(dataGp)
reply('️Desativou com sucesso o recurso de anticontato neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'antiloc':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())								
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(Antiloc) return reply('O recurso de anti loc já está ativado.')
dataGp[0].antiloc = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de anti loc neste grupo.')
} else if(Number(args[0]) === 0) {
if(!Antiloc) return reply('O recurso de anti loc já está desativado.')
dataGp[0].antiloc = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de anti loc neste grupo.')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'antiddd': case 'anti_ddd': case 'anti-ddd':
if(!isGroup) return await reply(mess.onlyGroup())
if(!isGroupAdmins) return await reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return await reply(mess.onlyBotAdmin())
if(args.length < 1) return await reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntiDDD) return await reply('Este recurso já está ativado atualmente senhor(a)!');
dataGp[0].ANTI_DDD.active = true
setGp(dataGp)
await reply('(🤍) O recurso de remoção de números com DDD adicionado à lista, foi ativado com sucesso!');
} else if(Number(args[0]) === 0) {
if(!isAntiDDD) return await reply('Este recurso já está desativado atualmente senhor(a)!');
dataGp[0].ANTI_DDD.active = false
setGp(dataGp)
await reply('(🤍) O recurso de remoção de números com DDD adicionado à lista, foi desativado com sucesso!');
} else {
await reply('1 para ativar, 0 para desativar.');
}
break

case 'antiddd-list':
if(!isGroup) return await reply(mess.onlyGroup())
if(!isAntiDDD) return await reply(`Para usar este comando, você deve ativar o comando: antiddd\nExemplo: ${prefix}antiddd 1.`)
if(dataGp[0].ANTI_DDD.listaProibidos.length < 1) return await reply(`[!] Não existe nenhum ddd proibido neste grupo. Para adicionar à lista, use: ${prefix}add_ddd 21, por exemplo.`);
await reply(`Aqui está a lista de DDD proibidos no grupo: '${groupName}':\n• *[Total: ${dataGp[0].ANTI_DDD.listaProibidos.length}]* - ${dataGp[0].ANTI_DDD.listaProibidos.map((v, index) => v).join(", ")}`);
break

case 'add_ddd':
if(!isGroup) return await reply(mess.onlyGroup())
if(!isGroupAdmins) return await reply(mess.onlyAdmins())
if(!isAntiDDD) return await reply(`Para usar este comando, você deve ativar o comando: antiddd\nExemplo: ${prefix}antiddd 1.`)
if(!q.trim()) return await reply("Determine o DDD que você deseja adicionar na lista, não pode conter espaço vázio.")
if(q.trim() === 2) return await reply(`Um DDD possuí 2 dígitos numéricos, por exemplo: 81 (Este DDD pertence à Pernambuco).`)
if(dataGp[0].ANTI_DDD.listaProibidos.indexOf(q.trim()) >= 0) return await reply(`Esse DDD já se encontra incluso, procure ver na lista dos DDDs banidos no grupo, use: '${prefix}antiddd-list'`)
if(arrayDDDs.indexOf(q.trim()) >= 0) return await reply('O DDD preenchido é inválido, não existe nenhum número com este DDD atualmente.');
dataGp[0].ANTI_DDD.listaProibidos.push(q.trim())
setGp(dataGp)
await reply(`• O DDD '${q.trim()}' foi adicionado com sucesso à blacklist, agora os números que tiver o DDD de ${extractStateFromDDD(q.trim())} será imediatamente banido do grupo.`)
break

case 'delete_ddd': case 'del_ddd': case 'rm_ddd':
if(!isGroup) return await reply(mess.onlyGroup())
if(!isGroupAdmins) return await reply(mess.onlyAdmins())
if(!isAntiDDD) return await reply(`Para usar este comando, você deve ativar o comando: antiddd\nExemplo: ${prefix}antiddd 1.`) 
if(!q.trim()) return await reply("Determine o DDD que você deseja remover da lista, não pode conter espaço vázio.")
if(q.trim() === 2) return await reply(`Calma, só pode ser removido um DDD por vez.\n• Exemplo: ${prefix+command} 84, aí o bot não vai mais remover os DDDs pertencentes à Rio Grande do Sul.`)
if(dataGp[0].ANTI_DDD.listaProibidos.indexOf(q.trim()) < 0) return await reply(`Este DDD não está incluso, procure ver na lista dos DDDs excluídos para este grupo. Use: ${prefix}antiddd-list`)
if(dataGp[0].ANTI_DDD.listaProibidos.length == 0) return await reply("A lista atualmente está vázia, então não tem como remover nenhum DDD, adicione pelo menos um.")
dataGp[0].ANTI_DDD.listaProibidos.splice(dataGp[0].ANTI_DDD.listaProibidos.indexOf(q.trim()), 1)
setGp(dataGp)
await reply(`O DDD '${q.trim()}' tirado com sucesso da lista de DDDs excluídos do grupo com sucesso, agora o bot não irá mais impedir à entrada deles.`);
break

case 'antilinkgp':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntilinkgp) return reply('O recurso de antilink de grupo já está ativado.')
dataGp[0].antilinkgp = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de antilink de grupo.')
} else if(Number(args[0]) === 0) {
if(!isAntilinkgp) return reply('O recurso de antilink de grupo já está desativado.')
dataGp[0].antilinkgp = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de antilink de grupo.')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'antilinkhard':
case 'antilink':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntiLinkHard) return reply('O recurso de antilink hardcore já está ativado.')
dataGp[0].antilinkhard = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de antilink hardcore neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isAntiLinkHard) return reply('O recurso de antilink hardcore já está desativado.')
dataGp[0].antilinkhard = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de antilink harcore neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'antilinkeasy':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntiLinkEasy) return reply('O recurso de antilink easy já está ativado.')
dataGp[0].antilinkeasy = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de antilink easy neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isAntiLinkEasy) return reply('O recurso de antilink easy já está desativado.')
dataGp[0].antilinkeasy = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de antilink easy neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'x9':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isx9) return reply('O recurso de x9 já está ativado.')
dataGp[0].x9 = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de x9 neste grupo, irei notificar quando alguém for rebaixado/promovido a adm e também quando ouver fixação/desafixação de mensagem do(s) adminstrador(es).')
} else if(Number(args[0]) === 0) {
if(!isx9) return reply('O recurso de x9 já está desativado.')
dataGp[0].x9 = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de x9 neste grupo, não irei mais notificar promoção de adm nem rebaixamento ou fixação/desafixação de mensagem do(s) adminstrador(es).')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'visualizarmsg':
if(!SoDono) return reply(mess.onlyOwner())
if(!isVisualizar) {
nescessario.visualizarmsg = true
setNes(nescessario)
reply('Ativou com sucesso o recurso de visualizar todas as mensagens enviada em grupos e privado.')
} else if(isVisualizar) {
nescessario.visualizarmsg = false
setNes(nescessario)
reply('Desativou com sucesso o recurso de visualizar todas as mensagens enviada em grupos e privado.')
}
break

case 'x9visuunica':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isX9VisuUnica) return reply('O recurso de revelar visu única já está ativado.')
dataGp[0].visuUnica = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de revelar visu única neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isX9VisuUnica) return reply('O recurso de revelar visu única já está desativado.')
dataGp[0].visuUnica = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de revelar visu única neste grupo.')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'so_adm':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(So_Adm) return reply('O modo para somente adminstradores usarem o bot, já se encontra ativo no grupo senhor(a)!')
dataGp[0].soadm = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de só adm utilizar comandos neste grupo.')
} else if(Number(args[0]) === 0) {
if(!So_Adm) return reply('O modo para somente adminstradores usarem o bot atualmente já está desativado no grupo.')
dataGp[0].soadm = false
setGp(dataGp)
reply('Desativou o recurso de só adm utilizar comandos neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'odelete':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins && !SoDono) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(IS_DELETE) return reply('O recurso de delete já está ativado.')
nescessario.Odelete = true
setNes(nescessario)
reply('Ativou com sucesso o recurso de delete nos grupos.')
} else if(Number(args[0]) === 0) {
if(!IS_DELETE) return reply('O recurso de delete já está desativado.')
nescessario.Odelete = false
setNes(nescessario)
reply('️Desativou com sucesso o recurso de delete nos grupos.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'antifake':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins && !SoDono) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntifake) return reply('O recurso de antifake neste grupo já está ativado.')
dataGp[0].antifake = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de antifake neste grupo!')
} else if(Number(args[0]) === 0) {
if(!isAntifake) return reply('O recurso de antifake neste grupo já está desativado.')
dataGp[0].antifake = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de antifake neste grupo!')
} else {
reply('1 para ativar, 0 para desativar.')
}
break

case 'prefixos':
if(!isGroup) return reply(mess.onlyGroup())
if(!isMultiP) return reply(`Para usar este comando, você deve ativar o comando, multiprefix\nExemplo: ${prefix}multiprefixo`)
if(dataGp[0].prefixos.length < 1) return reply("Não contem nenhum prefixo a mais adicionado neste grupo.")
reply(`Lista de prefixos para uso do bot, no Grupo: *${groupName}*:\n• *[Total: ${dataGp[0].prefixos.length}]* - ${dataGp[0].prefixos.map((v, index) => `( ${v} )`).join(", ")}`)
break

case 'add_prefixo':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isMultiP) return reply(`Para usar este comando, você deve ativar o comando, multiprefix\nExemplo: ${prefix}multiprefixo`)
if(ANT_LTR_MD_EMJ(q)) return reply("Não pode letra modificada, nem emoji..")
if(!q.trim()) return reply("Determine o novo prefixo, não pode espaço vazio...")
if(q.trim() > 1) return reply(`Calma, o prefixo só pode ser um\nExemplo: ${prefix+command} _\nAe o bot vai passar á responder _ como prefixo do bot..`)
if(dataGp[0].prefixos.indexOf(q.trim()) >= 0) return reply(`Esse prefixo já se encontra incluso, procure ver na lista dos prefixos\nExemplo: ${prefix}prefixos`)
dataGp[0].prefixos.push(q.trim())
setGp(dataGp)
reply(`Prefixo ${q.trim()} foi adicionado com sucesso na lista de prefixos para uso do bot, neste grupo...`)
break

case 'tirar_prefixo':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isMultiP) return reply(`Para usar este comando, você deve ativar o comando, multiprefix\nExemplo: ${prefix}multiprefixo`)  
if(ANT_LTR_MD_EMJ(q)) return reply("Não pode letra modificada, nem emoji..")
if(!q.trim()) return reply("Determine o prefixo que deseja tirar, não pode espaço vazio...")
if(q.trim() > 1) return reply(`Calma, o prefixo só pode ser tirado um por vez..\nExemplo: ${prefix+command} _\nAe o bot não vai responder mais com _`)
if(dataGp[0].prefixos.indexOf(q.trim()) < 0) return reply(`Esse prefixo não está incluso, procure ver na lista dos prefixos. Veja: ${prefix}prefixos`)
if(dataGp[0].prefixos.length == 1) return reply("Adicione um prefixo para pode tirar este, tem que ter pelo menos 1 prefixo já incluso dentro do sistema para tirar outro.")
dataGp[0].prefixos.splice(dataGp[0].prefixos.indexOf(q.trim()), 1)
setGp(dataGp)
reply(`Prefixo ${q.trim()} tirado com sucesso da lista de prefixos de uso deste grupo..`)
break

case 'multiprefixo': case 'multiprefix':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins && !SoDono) return reply(mess.onlyAdmins())
if(!isMultiP) {
dataGp[0].multiprefix = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de multi prefixos neste grupo.')
}
if(isMultiP) {
dataGp[0].multiprefix = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de multi prefixos neste grupo.')
}
break

case 'ephemeral': case 'msgtemp':
if (!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if (!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
getInfoG = await miwa.groupMetadata(from); /* Pegar as informações total do grupo! */
if (getInfoG.ephemeralDuration == undefined) {
reply(`As mensagens temporárias no grupo foram ativadas com sucesso.`)
await miwa.sendMessage(from, { disappearingMessagesInChat: WA_DEFAULT_EPHEMERAL})
} else if (getInfoG.ephemeralDuration > 1) {
reply(`As mensagens temporárias no grupo foram desativadas com sucesso.`)
await miwa.sendMessage(from, { disappearingMessagesInChat: false})
}
break

case 'rmphotogp': case 'rmfotogroup':
if (!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if (!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
reply(`A foto do grupo foi removida com sucesso.`)
await miwa.removeProfilePicture(from)
break

case 'antinotas':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntiNotas) return reply('O recurso de anti notas já está ativado no grupo.')
dataGp[0].antinotas = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de anti notas neste grupo.️')
} else if(Number(args[0]) === 0) {
if(!isAntiNotas) return reply('O recurso de anti notas já está desativado no grupo.')
dataGp[0].antinotas = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de anti notas neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'anticatalogo':
case 'anticatalg':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAnticatalogo) return reply('O recurso de anti catálogos já se encontra ativo no grupo atualmente.')
dataGp[0].anticatalogo = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de anticatalogo neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isAnticatalogo) return reply('O recurso atualmente se encontra desativado no grupo.')
dataGp[0].anticatalogo = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de anticatalogo neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'bemvindo':
case 'welcome':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins && !SoDono) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isWelkom) return reply('O recurso de boas vindas já está ativo neste grupo.')
dataGp[0].wellcome[0].bemvindo1 = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de bem vindo neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isWelkom) return reply('O recuso de boas vindas já está desativado neste grupo.')
dataGp[0].wellcome[0].bemvindo1 = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de bemvindo neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'bemvindo2':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins && !SoDono) return reply(mess.onlyAdmins())
if(args.length < 1) return reply(`Digite da forma correta:\nComando: ${prefix + command} 1 para ativar `)
if(Number(args[0]) === 1) {
if(isWelkom2) return reply('O recurso já está ativado no grupo.')
dataGp[0].wellcome[1].bemvindo2 = true
setGp(dataGp)
reply('O recurso foi ativado.')
} else if(Number(args[0]) === 0) {
if(!isWelkom2) return reply('O recurso não está ativado no grupo.')
dataGp[0].wellcome[1].bemvindo2 = false
setGp(dataGp)
reply('O recurso foi desativado.')
} else {
reply(`Digite da forma correta, ${prefix + command} 1, para ativar e 0 para desativar`)
}
break

case 'legendabv':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(args.length < 1) return reply('*Escreva a mensagem de boas-vindas*')
teks = body.slice(11)
if(isWelkom) {
dataGp[0].wellcome[0].legendabv = teks
setGp(dataGp)
reply('*Mensagem de boas vindas definida com sucesso!*')
} else {
reply(`Ative o ${prefix}bemvindo 1`)
}
break

case 'legendasaiu':
if(!isGroup) return reply(`> `+enviar.msg.grupo)
if(!isGroupAdmins) return reply("> "+enviar.msg.adm)
if(args.length < 1) return reply('*Escreva a mensagem de saída*')
teks = body.slice(12)
if(isWelkom) {
dataGp[0].wellcome[0].legendasaiu = teks
setGp(dataGp)
setTimeout(() => {reagir(from, `✔️`)}, 50)
reply('*Mensagem de saída definida com sucesso!*')
} else {
reply(`Ative o ${prefix}bemvindo 1`
)
}
break

case 'legendabv2':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(args.length < 1) return reply('*Escreva a mensagem de boas-vindas*')
teks = body.slice(13)
if(isWelkom2) {
dataGp[0].wellcome[1].legendabv = teks
setGp(dataGp)
reply('*Mensagem de boas vindas2 definida com sucesso!*')
} else {
reply(`Ative o ${prefix}bemvindo2 1`)
}
break

case 'calcinhas':
miwa.sendMsg = await miwa.sendMessage(from, {react: {text: `🔥`,key: info.key}})
reply(`『 © 』Oq vc pediu está sendo enviado...!`);
sendMsg = await miwa.sendMessage(from, { image: { url: `https://api.cafirexos.com/api/adult/panties` },
caption: `Pronto, Seu (a) Humano Pervertido [ 😈 ] `,
footer: `@Kawaki\n@miwaᎻub`,
headerType: 4,
viewOnce: true// Adicionado para visualização única
}, { quoted: info });
break;

case 'wame'://By: @viinii027
setTimeout(() => {reagir(from, `${reassao}`)}, 100)
numi = sender.replace('@s.whatsapp.net', '')
msgs = args.toString().split(',').join('%20').split('@').join('')
msg1s = msgs.replace(numi, '')
s = msg1s.substring(0)
if (msgs.length < 1) return reply(`⚠︎ Defina uma mensagem, por exemplo: *${prefix}wame eae gostoso!* ⚠︎`)
apim = `▢ွဳ⃟ꦿ➭ https://api.whatsapp.com/send?phone=${numi}&text=${s}`
reply(apim)
break

case 'peitos':
miwa.sendMsg = await miwa.sendMessage(from, {react: {text: `🔥`,key: info.key}})
reply(`『 © 』Oq vc pediu está sendo enviado...!`);
sendMsg = await miwa.sendMessage(from, { image: { url: `https://api.cafirexos.com/api/adult/pechos` },
caption: `Pronto, Seu (a) Humano Pervertido [ 😈 ] `,
footer: `@Kawaki\n@miwaᎻub`,
headerType: 4,
viewOnce: true// Adicionado para visualização única
}, { quoted: info });
break;


case 'tetas':
miwa.sendMsg = await miwa.sendMessage(from, {react: {text: `🔥`,key: info.key}})
reply(`『 © 』Oq vc pediu está sendo enviado...!`);
sendMsg = await miwa.sendMessage(from, { image: { url: `https://api.cafirexos.com/api/adult/tetas` },
caption: `Pronto, Seu (a) Humano Pervertido [ 😈 ] `,
footer: `@Kawaki\n@miwaᎻub`,
headerType: 4,
viewOnce: true// Adicionado para visualização única
}, { quoted: info });
break;

case 'salario'://jp
    try {
        const salarios = [
            { profissao: "Desenvolvedor de Software", salario: "R$ 8.000,00" },
            { profissao: "Designer Gráfico", salario: "R$ 3.500,00" },
            { profissao: "Médico", salario: "R$ 12.000,00" },
            { profissao: "Professor de Ensino Médio", salario: "R$ 2.800,00" },
            { profissao: "Engenheiro Civil", salario: "R$ 7.500,00" },
            { profissao: "Advogado", salario: "R$ 6.000,00" },
            { profissao: "Dentista", salario: "R$ 9.000,00" },
            { profissao: "Arquiteto", salario: "R$ 5.500,00" },
            { profissao: "Gerente de Marketing", salario: "R$ 10.000,00" },
            { profissao: "Analista de Sistemas", salario: "R$ 4.500,00" },
            { profissao: "Enfermeiro", salario: "R$ 4.000,00" },
            { profissao: "Jornalista", salario: "R$ 3.200,00" },
            { profissao: "Motorista de Caminhão", salario: "R$ 3.000,00" },
            { profissao: "Chef de Cozinha", salario: "R$ 5.000,00" },
            { profissao: "Cabeleireiro", salario: "R$ 2.500,00" },
            { profissao: "Fisioterapeuta", salario: "R$ 4.200,00" },
            { profissao: "Psicólogo", salario: "R$ 4.500,00" },
            { profissao: "Analista de Marketing", salario: "R$ 5.000,00" },
            { profissao: "Assistente Administrativo", salario: "R$ 2.200,00" },
            { profissao: "Recepcionista", salario: "R$ 1.800,00" },
            { profissao: "Estilista", salario: "R$ 3.800,00" },
            { profissao: "Professor Universitário", salario: "R$ 6.500,00" },
            { profissao: "Veterinário", salario: "R$ 7.000,00" },
            { profissao: "Fotógrafo", salario: "R$ 3.200,00" },
            { profissao: "Técnico de Informática", salario: "R$ 2.800,00" },
            { profissao: "Chef de Pâtisserie", salario: "R$ 4.500,00" },
            { profissao: "Arqueólogo", salario: "R$ 4.000,00" },
            { profissao: "Redator Publicitário", salario: "R$ 3.000,00" },
            { profissao: "Sargento", salario: "R$ 4.000,00" },
            { profissao: "Engenheiro de Software", salario: "R$ 8.500,00" },
            { profissao: "Consultor de TI", salario: "R$ 6.000,00" },
            { profissao: "Corretor de Imóveis", salario: "R$ 3.500,00" },
            { profissao: "Guias de Turismo", salario: "R$ 2.500,00" },
            { profissao: "Lixeiro", salario: "R$ 1.800,00" },
            { profissao: "Encanador", salario: "R$ 3.000,00" },
            { profissao: "Pedreiro", salario: "R$ 2.800,00" },
            { profissao: "Consultor de Recursos Humanos", salario: "R$ 5.000,00" },
            { profissao: "Gestor de Projetos", salario: "R$ 7.000,00" },
            { profissao: "Auditor Fiscal", salario: "R$ 9.000,00" },
            { profissao: "Especialista em SEO", salario: "R$ 4.800,00" },
            { profissao: "Técnico em Enfermagem", salario: "R$ 2.800,00" },
            { profissao: "Dublador", salario: "R$ 3.000,00" },
            { profissao: "Analista de Segurança da Informação", salario: "R$ 7.000,00" },
            { profissao: "Analista Financeiro", salario: "R$ 4.500,00" },
            { profissao: "Gestor de TI", salario: "R$ 8.000,00" },
            { profissao: "Desenhista Industrial", salario: "R$ 4.000,00" },
            { profissao: "Técnico de Segurança do Trabalho", salario: "R$ 4.200,00" },
            { profissao: "Padeiro", salario: "R$ 2.400,00" },
            { profissao: "Zelador", salario: "R$ 2.000,00" },
            { profissao: "Contador", salario: "R$ 5.500,00" },
            { profissao: "Analista de Dados", salario: "R$ 6.500,00" },
            { profissao: "Designer de Interiores", salario: "R$ 4.000,00" },
            { profissao: "Programador", salario: "R$ 6.500,00" },
            { profissao: "Operador de Máquinas", salario: "R$ 2.800,00" },
            { profissao: "Consultor de Imagem", salario: "R$ 4.200,00" },
            { profissao: "Agente de Viagens", salario: "R$ 2.500,00" },
            { profissao: "Arqueólogo", salario: "R$ 4.000,00" },
            { profissao: "Pesquisador", salario: "R$ 5.000,00" }
        ];

        const profissaoEscolhida = salarios[Math.floor(Math.random() * salarios.length)]; // Escolhendo uma profissão aleatória

        const mensagem = `
💼 *SALÁRIO E PROFISSÃO* 💰
━━━━━━━━━━━━━━━
📌 *Profissão:* ${profissaoEscolhida.profissao}
💵 *Salário:* ${profissaoEscolhida.salario}
━━━━━━━━━━━━━━━
🤔 *Vai virar pobre ou rico?* 💸
        `;
        reply(mensagem);
    } catch (error) {
        console.error(error);
        reply("❌ *Erro ao calcular o salário, tente novamente!* ❌");
    }
    break;


if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(args.length < 1) return reply("Escreva a mensagem de saída ou para desativar, use: 0")
teks = body.slice(13)
if(isWelkom) {
dataGp[0].wellcome[0].legendasaiu = Number(teks) === 0 ? 0 : teks
setGp(dataGp)
reply('Mensagem de saída do bemvindo foi definida com sucesso!')
} else {
reply(`Ative o ${prefix}bemvindo para o recurso de edição de mensagem.`)
}
break

case 'legendasaiu2':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(q.length < 1) return reply('Escreva a mensagem de saída ou para desativar, use: 0')
if(isWelkom2) {
dataGp[0].wellcome[1].legendasaiu = Number(teks) === 0 ? 0 : q
setGp(dataGp)
reply('Mensagem de saída do bemvindo2 foi definida com sucesso!')
} else {
reply(`Ative o ${prefix}bemvindo2 para o recurso de edição de mensagem.`)
}
break

case 'legenda_estrangeiro':
case 'legenda_estrangeiros': 
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(args.length < 1) return reply('*Escreva a mensagem de remoção de estrangeiros*')
if(isAntifake) {
dataGp[0].legenda_estrangeiro = q
setGp(dataGp)
reply('*Mensagem de remoção de estrangeiros definida com sucesso!*')
} else {
reply(`Ative o antifake primeiro para definir uma legenda, com: ${prefix}antifake 1`)
}
break

case 'legenda_video': 
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(args.length < 1) return reply('*Escreva a mensagem de remoção no antivideo*')
if(isAntiVid) {
dataGp[0].legenda_video = q
setGp(dataGp)
reply('*Mensagem de remoção de video definida com sucesso!*')
} else {
reply(`Ative o antivideo primeiro para definir uma legenda, com: ${prefix}antivideo`)
}
break

case 'legenda_imagem': 
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(args.length < 1) return reply('*Escreva a mensagem de remoção no antiimg*')
if(isAntiImg) {
dataGp[0].legenda_imagem = q
setGp(dataGp)
reply('*Mensagem de remoção de imagem definida com sucesso!*')
} else {
reply(`Ative o anti-imagem primeiro para definir uma legenda, com: ${prefix}antiimg`)
}
break

case 'legenda_documento': 
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(args.length < 1) return reply('*Escreva a mensagem de remoção no antidoc*')
if(Antidoc) {
dataGp[0].legenda_documento = q
setGp(dataGp)
reply('*Mensagem de remoção de documento definida com sucesso!*')
} else {
reply(`Ative o antidoc primeiro para definir uma legenda, com: ${prefix}antidoc 1`)
}
break

case 'addautorm':
case 'addautoban':
case 'listanegra':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins && !SoDono) return reply('Precisa ser Dono ou Adm')
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
if(!mrc_ou_numero) return reply("Marque a mensagem do usuário com o comando ou utilize o comando com o número do usuário que deseja adicionar na lista negra..")
if(dataGp[0].listanegra.includes(mrc_ou_numero)) return reply('*Esse Número ja esta incluso*')
dataGp[0].listanegra.push(mrc_ou_numero)
setGp(dataGp)
reply(`*Número adicionado a lista de autoban*`)
break

case 'autobang':
case 'listanegrag':
if(!SoDono) return reply(mess.onlyOwner())
if(!mrc_ou_numero) return reply("Marque a mensagem do usuário com o comando ou utilize o comando com o número do usuário que deseja adicionar na lista negra Global..")
if(listanegraG.includes(mrc_ou_numero)) return reply('*Esse Número ja esta incluso*')
listanegraG.push(mrc_ou_numero)
fs.writeFileSync('./configs/nescessario.json', JSON.stringify(nescessario, null, '\t'))
reply(`*Número adicionado a lista de autoban*`)
break

case 'tirardalistag':
if(!SoDono) return reply(mess.onlyOwner())
if(!mrc_ou_numero) return reply("Marque a mensagem do usuário com o comando ou utilize o comando com o número do usuário que deseja tirar da lista negra..")
if(!listanegraG.includes(mrc_ou_numero)) return reply('*Esse Número não esta incluso*')
var i = listanegraG.indexOf(mrc_ou_numero)
listanegraG.splice(i, 1)
fs.writeFileSync('./configs/nescessario.json', JSON.stringify(nescessario, null, '\t'))
reply(`*Número foi removido da lista negra*`)
break

case 'delremover':
case 'delautorm':  
case 'delautoban': 
case 'tirardalista':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins && !SoDono) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(!mrc_ou_numero) return reply("Marque a mensagem do usuário com o comando ou utilize o comando com o número do usuário que deseja tirar da lista negra..")
if(!dataGp[0].listanegra.includes(mrc_ou_numero)) return reply('*Esse Número não esta incluso*')
var i = dataGp[0].listanegra.indexOf(mrc_ou_numero)
dataGp[0].listanegra.splice(i, 1)
setGp(dataGp)
reply(`*Número foi removido da lista de autoban*`)
break

case 'listban':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(dataGp[0].listanegra.length < 1) return reply('*Nenhum Número não foi adicionado*')
teks = '*Números que vou moer na porrada se voltar:*\n'
for(i=0;i<dataGp[0].listanegra.length;++i) {teks += `➤ *${dataGp[0].listanegra[i].split('@')[0]}*\n`}
teks += '*Esses ai vou descer meu martelo do ban.*'
reply(teks)
break

case 'ultplv':
case 'ultimas-palavras':{
try {
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!menc_os2 || menc_jid2[1]) return reply("Marque a mensagem do usuário ou marque o @ dele.., lembre de só marcar um usuário...")
reply("Elx tem 30s para falar suas últimas palavras!")
await delay(30000)
yurizn.sendMessage(from, {text: `@${menc_os2.split("@")[0]} foi Removido (a) 👾`, mentions: [menc_os2]})
miwa.groupParticipantsUpdate(from, [menc_os2], "remove")  
} catch (e) {
console.log(e)
}
}
break

case 'mute': case 'mutar':
if(!isGroup) return reply(mess.onlyGroup());
if(!isGroupAdmins) return reply(mess.onlyAdmins());
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
if(!menc_os2) return reply(`🎯 Por favor, mencione o usuário ou marque a mensagem do alvo que você deseja mutar.`);
if(menc_os2 == botNumber) return reply("❌️️ Não é possível mutar o bot! Você é louco?");
if(menc_os2 == nmrdn) return reply("Quem você pensa que é, para mutar meu proprietário(a)?");
if(premium.map(i => i.id).includes(menc_os2)) return reply("❌️️ Não é possível mutar usuários que contém premium no bot!");
if(groupAdmins.includes(menc_os2)) return reply("❌️ Não é possível mutar um(a) adminstrador(a) do grupo.");
if(!JSON.stringify(groupMembers).includes(menc_os2)) return reply("❌ ️Não é possível mutar uma pessoa que atualmente não participa mais deste grupo.");
if(muted[muted.map(i => i.grupo).indexOf(from)].usus.includes(menc_os2)) return mention(`O participante: '@${menc_os2.split("@")[0]}' já está na lista de mutados, para desmutar o usuário, use: ${prefix}desmute.`);
mention(`O participante '@${menc_os2.split("@")[0]}' foi mutado pelo administrador: '@${sender.split("@")[0]}'. Se ele(a) falar alguma coisa, será removido do grupo!`);
muted[muted.map(i => i.grupo).indexOf(from)].usus.push(menc_os2)
fs.writeFileSync("./database/grupos/muted.json", JSON.stringify(muted, null, 2));
break

case 'desmute': case 'desmutar':
if(!isGroup) return reply(mess.onlyGroup());
if(!isGroupAdmins) return reply(mess.onlyAdmins());
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
if(!menc_os2) return reply(`🎯 Por favor, mencione o usuário ou marque a mensagem do alvo que você deseja desmutar.`);
if(!muted[muted.map(i => i.grupo).indexOf(from)].usus.includes(menc_os2)) return mention(`O participante: '@${menc_os2.split("@")[0]}' não está na lista de mutados do grupo.`);
mention(`O participante '@${menc_os2.split("@")[0]}' foi desmutado com sucesso pelo adminstrador(a): '@${sender.split("@")[0]}'.`);
muted[muted.map(i => i.grupo).indexOf(from)].usus.splice(menc_os2);
fs.writeFileSync("./database/usuarios/muted.json", JSON.stringify(muted, null, 2));
break 

case 'mutelist': case 'listamutados':
if(muted[muted.map(i => i.grupo).indexOf(from)].usus.length == 0) return reply(`Não existe nenhum usuário mutado neste grupo.`);
usus__ = `[Total: *${muted[muted.map(i => i.grupo).indexOf(from)].usus.length}*] - Lista de participantes mutados no grupo:\n–\n`;
usus__ += muted[muted.map(i => i.grupo).indexOf(from)].usus.map((v, index) =>  `• *[${index+1}]* - @${v.split('@')[0]}`).join('\n');
await mention(usus__);
break

case 'roletarussa':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
TAMBOR = ["na perna.","na cabeça.","no pescoço.","no peito.","no olho.","no estômago.","na boca.","na perna.","na testa.","no braço."]
C2 = somembros[Math.floor(Math.random() * somembros.length)]
if(somembros.length == 0) return reply("Não existe *membros comuns* no grupo, somente admins.")
if(C2 === sender || C2 === botNumber) return mentions(`Escolhi *@${C2.split('@')[0]}*, mas conseguiu escapar...`, [C2], true)
if(C2 === sender || C2 === numerodono[0]) return mentions(`Escolhi *@${C2.split('@')[0]}*, mas conseguiu escapar...`, [C2], true)		
reply(`A escolha é minha! 1 membro irá morrer, que os jogos comecem...`)
setTimeout(async() => { 
await mentions(`Que pena... você não sobreviveu ao meu jogo *@${C2.split('@')[0]}*, hora de enterrar o cadáver, infelizmente morreu com tiro ${TAMBOR[Math.floor(Math.random() * (TAMBOR.length))]}`, [C2], true) 
}, 5000)	 
setTimeout(async() => {
await miwa.groupParticipantsUpdate(from, [C2], "remove")
}, 6000)
break

case 'dinextenso': 
if(!q.includes(".")) return reply(`❌️ - Coloque apenas números para realizar a transformação de digitos numérico para números em extenso.\nPor exemplo: *${prefix}dinextenso 500.00 ou 756.50*, tudo que você colocar os valores deve colocar um ponto(.) para converter os valores.`)
try {
data = await fetchJson(`https://api.invertexto.com/v1/number-to-words?token=${API_KEY_INVERTEXTO}&number=${q}&language=pt&currency=BRL`);
reply(`*${q}* : ${capitalizeFirstLetter(data.text)}`);
} catch(error) {
reply(mess.error())
}
break

case 'validarcpf': case 'validarcnpj':
if(command === "validarcpf") {
if(!q) return reply("Digite um CPF para realizar a verificação se é válido ou inválido...")
if(q.length < 11) return reply("Você digitou um cpf que não tem 11 dígitos, verifique se colocou pontuação, se estiver retire.")
try {
data = await fetchJson(`https://api.invertexto.com/v1/validator?token=${API_KEY_INVERTEXTO}&value=${q}`)
if(data.valid == true) return reply("Válido.")
if(data.valid == false) return reply("Inválido.")
} catch(error) {reply(mess.error())}
} else if(command === "validarcnpj") {
if(!q) return reply("Digite um CNPJ para realizar a verificação se é válido ou inválido!")
if(q.length < 14) return reply("Você digitou um CNPJ que não tem 14 dígitos, verifique se colocou pontuação, se estiver retire.")
try {
data = await fetchJson(`https://api.invertexto.com/v1/validator?token=${API_KEY_INVERTEXTO}&value=${q}`)
if(data.valid == true) return reply("Válido.")
if(data.valid == false) return reply("Inválido.")
} catch(error) {reply(mess.error())}
}
break

case 'createimg': case 'texttoimage': case 'imagine':
if(!q) return reply(`O que você deseja criar amiguinho? Coloque após o comando o que você deseja criar... Por exemplo: ${prefix+command} macaco dirigindo uma bmw`);
try {
await replyWithReaction('Olá, estou criando a imagem a partir de seu questionamento, aguarde senhor(a)...', {react: {text: '🎨', key: info.key}});
dataResultAI = await fetchJson(`https://hercai.onrender.com/v3/text2image?prompt=${q}`);
  await miwa.sendMessage(from, {image: {url: dataResultAI.url}}, {quoted: selokawa});
} catch(error) {
await replyWithReaction(mess.error(), {react: {text: '❌', key: info.key}});
}
break

case 'pergunta': case 'openai': case 'gpt': case 'chatgpt':
try {
reply("Aguarde, criando / pesquisando sobre o que esta perguntando ou pedindo.");
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/PERGUNTE_E_EU_RESPONDO?q=${q.trim()}&apikey=${API_KEY_BRONXYS}`)
reply(`( ${ABC.msg} )`)
} catch { 
reply("Erro..")
}
break;

case 'gemini':
try {
if(!q) return reply("Você esqueceu de perguntar ao lado do comando.");
let { key } = await miwa.sendMessage(from, {text: `Estou processando sua pergunta, isso pode levar alguns segundos...`}, {quoted: selokawa});
data = await fetchJson(`https://api-ia.orbital.host/gemini-pro?prompt=${q}`);
await miwa.sendMessage(from, {text: `${data.result}`, edit: key});
} catch(error) {
reply(mess.error());
}
break 

case 'gpt-3.5': case 'chatgpt-3.5':
try {
if(!q) return reply("Você esqueceu de perguntar ao lado do comando.");
let { key } = await miwa.sendMessage(from, {text: `Estou processando sua pergunta, isso pode levar alguns segundos...`}, {quoted: selokawa});
data = await fetchJson(`https://aemt.me/turbo?text=${q}`);
await miwa.sendMessage(from, {text: `${data.result}`, edit: key});
} catch(error) {
reply(mess.error());
}
break

case 'redacao':
if(!q) return reply(`Você esqueceu de colocar o tema de sua redação ao lado do comando.`)
try {
let { key } = await miwa.sendMessage(from, {text: `Estou processando sua solicitação. Isso pode levar alguns segundos...`}, {quoted: selokawa})
promptUser = `Crie um texto dissertativo-argumentativo com o tema: ${q}`
anu1 = await fetchJson(`https://aemt.me/gpt4?text=${promptUser}`)
await miwa.sendMessage(from, {text: mess.respostaRedacao(anu1), edit: key});
} catch(error) {
return reply(mess.error())
}
break

case 'summerize':
if(!q) return reply(`Você esqueceu de colocar o que você deseja resumir ao lado do comando.`)
try {
let { key } = await miwa.sendMessage(from, {text: `Estou resumindo o texto solicitado. Isso pode levar alguns segundos...`}, {quoted: selokawa})
promptUser = `Faça um resumo básico do texto apresentado: ${q}`
anu1 = await fetchJson(`https://aemt.me/gpt4?text=${promptUser}`)
await miwa.sendMessage(from, {text: mess.respostaResumida(anu1), edit: key})
} catch(error) {
return reply(mess.error())
}
break

case 'totext': 
if (!isQuotedAudio) return reply("Por favor, mencione um áudio para realizar a leitura do áudio.")
if(info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage.fileLength > 2100000) return reply("Só realizo a transcrição de áudio de até *2MB*, envie um arquivo menor.")
try {
let getBufferAudio = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage, 'audio')
await miwa.sendMessage(from, {text: `Estou realizando a transcrição do áudio para texto, aguarde...`}, {quoted: selokawa});
fs.writeFileSync(`./database/data/media/audios/totext/totext-${sender}.mp3`, getBufferAudio)
miwa = new AssemblyAI({apiKey: "11d7fb1a4e8f4e4fac85d3b9be844b4a"})
data = await miwa.transcripts.create({audio_url: `./database/data/media/audios/totext/totext-${sender}.mp3`, language_code: "pt"})
if (data.status === 'error') return reply("Ocorreu um erro ao transcrever o áudio! Por favor, tente novamente.")
if (data.words.length == 0) return reply("Não foi possível transcrever o áudio enviado.")
miwa.sendInteractiveTXT(from, `Texto extraído do áudio: ⬎\n\t• Texto: '${data.text}'\n–\n• Total de palavra(s) detectada(s) no áudio mencionado: *${data.words.length} palavra(s).*\n• ID: *${data.id}*`, `© miwa Legancy`, {participant: sender, quotedMessage: info.message}, {buttons: [{name: "cta_copy", buttonParamsJson: JSON.stringify({display_text: "Copiar", id: `0`, copy_code: data.text, disabled: true})}]});

DLT_FL(`./database/data/media/audios/totext/totext-${sender}.mp3`)
} catch(error) {
reply(mess.error())
}
break


case 'wikipedia': case 'wiki':
try {
if(!q) return reply(`Exemplo: ${prefix+command} JavaScript`)
reply(`Aguarde, pesquisando sobre o que está perguntando..`)
wikip = await axios.get(`https://pt.wikipedia.org/w/api.php?action=query&format=json&list=search&srsearch=${encodeURIComponent(q)}&prop=info&inprop=url`);
wikis = await axios.get(`https://pt.wikipedia.org/w/api.php?format=json&action=query&prop=extracts&exintro&explaintext&redirects=1&pageids=${wikip.data.query.search[0].pageid}`);
reply(mess.wikiResposta(wikis))
} catch(error) {
reply(mess.error())
}
break

case 'nasa':
try {
if (!q) return reply(`*Exemplo:* ${prefix}${command} 19-10-2007`)
dataAkam = await fetchJson(`https://miwa-api.online/api/pesquisa/nasa_apod?data=${q}&apikey=`+API_KEY_MIWA)
resultExp = await fetchJson(`https://miwa-api.online/api/outros/translate?texto=${dataAkam.nasa.explanation}&ling=pt&apikey=`+API_KEY_MIWA)
await miwa.sendMessage(from, {image: {url: dataAkam.nasa.hdurl }, caption: mess.result_APOD(dataNaga, resultExp)}, {quoted: selokawa});
} catch(error) {
reply(mess.error());
}
break

case 'book':
if (args.length == 0) return reply(`*Exemplo:* ${prefix+command} Nome do Livro`)
try {
const takeBook = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&langRestrict=pt`);
const getBook = await axios.get(`${takeBook.data.items[0].selfLink}`);
var bookImage = await getBuffer(getBook.data.volumeInfo.imageLinks.thumbnail)
await miwa.sendMessage(from, {image: bookImage, caption: mess.searchBooks(getBook)}, {quoted: selokawa})
} catch(error) {
reply(mess.error())
}
break

case 'clima':
if (args.length == 0) return reply(`*Exemplo:* ${prefix}Clima Maceió`)
try {
const wttrin = (await axios.get(`https://pt.wttr.in/${encodeURIComponent(q)}?format=j1`)).data;
var wttrImage = await getBuffer(`https://wttr.in/${encodeURIComponent(q)}.png`)
await miwa.sendMessage(from, {image: wttrImage, caption: mess.clima(wttrin)}, {quoted: selokawa})
} catch(error) {
reply(mess.error())
}
break

case 'simi':
if(!isGroup) return reply(mess.onlyGroup())
try {
datasimi = await fetchJson(`https://api.simsimi.vn/v1/simtalk`, {method: 'POST', headers: {'content-type': "application/x-www-form-urlencoded"}, body: "text="+q+"&lc=pt"});
reply(datasimi.message);
} catch (e) {
return reply("Resposta não encontrada..");
}
break

case 'simih':
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isSimi) return reply('O modo simih já se encontra ativo neste grupo.')
dataGp[0].simi1 = true
setGp(dataGp)
reply('Ativado com sucesso o modo simi neste grupo..')
} else if(Number(args[0]) === 0) {
if(!isSimi) return reply('O modo simih já se encontra desativado neste grupo.')
dataGp[0].simi1 = false
setGp(dataGp)
reply('Desativando o modo simi com sucesso neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar.')
}
break

case 'autofigu': case 'autosticker':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAutofigu) return reply('O recurso de criar stickers forma automática já se encontra ativo neste grupo senhor(a).') 
dataGp[0].autosticker = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de auto figurinhas neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isAutofigu) return reply('O recurso de criar stickers forma automática já se encontra desativado neste grupo senhor(a).')
dataGp[0].autosticker = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de auto figurinhas neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'autorepo':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAutorepo) return reply('O modo auto resposta já se encontra ativo no grupo.')
dataGp[0].autoresposta = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de auto resposta neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isAutorepo) return reply('O modo auto resposta já esta desativado no grupo.');
dataGp[0].autoresposta = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de auto resposta neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'modobrincadeira':
case 'modobrincadeiras':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isModobn) return reply('O modo brincadeira já está ativo.')
dataGp[0].jogos = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de Modo brincadeira neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isModobn) return reply('O modo brincadeira já está desativado.')
dataGp[0].jogos = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de Modo brincadeira neste grupo.')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'bangp':
case 'unbangp':
if(!isGroup) return reply(mess.onlyGroup())
if(!SoDono) return reply(mess.onlyOwner())
if(command == 'bangp'){
if(isBanchat) return reply(`Este grupo já está banido.`)
dataGp[0].bangp = true
setGp(dataGp)
reply(`Grupo banido com sucesso.`)
} else {
if(!isBanchat) return reply(`Este grupo não está mais banido.`)
dataGp[0].bangp = false
setGp(dataGp)
reply(`Grupo desbanido...`)
}
break

case 'boton':
case 'botoff':
if(!SoDono) return reply(mess.onlyOwner())
if(!isBotoff) {
nescessario.botoff = true
setNes(nescessario)
reply('Desativando funções e parando a execução de comandos por membros com sucesso...')
} else if(isBotoff) {
nescessario.botoff = false
setNes(nescessario)
reply(`Ativando todos os funcionamentos do bot novamente...`)
}
break

case 'antipalavrão':
case 'antipalavrao':  
case 'antipalavra':    
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isPalavrao) return reply('O recurso de anti palavrões hardcore já se encontra ativo atualmente no grupo senhor(a)!')
dataGp[0].antipalavrao.active = true
setGp(dataGp)
reply('Ativou com sucesso o recurso de anti palavras hardcore neste grupo.')
} else if(Number(args[0]) === 0) {
if(!isPalavrao) return reply('O recurso de anti palavrões hardcore já se encontra desativado atualmente no grupo senhor(a)!')
dataGp[0].antipalavrao.active = false
setGp(dataGp)
reply('Desativou com sucesso o recurso de anti palavra harcore neste grupo.️')
} else {
reply('1 para ativar, 0 para desativar')
}
break

case 'addpalavra':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isPalavrao) return reply('Anti palavrão desativado!')
if(args.length < 1) return reply(`Use assim: ${prefix + command} [palavrão]. Um exemplo desmontrativo de como usar aqui: ${prefix + command} puta`)
texto = args.join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "")
if(isPalavras.includes(texto)) return reply('A palavra já foi adicionada na lista de proibições. do anti palavra, verifique...')
dataGp[0].antipalavrao.palavras.push(texto)
setGp(dataGp)
reply(`Palavrão adicionado com sucesso! Consulte a lista, usando: ${prefix+command}`)
break

case 'delpalavra':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isPalavrao) return reply('Anti palavrão desativado!')
if(args.length < 1) return reply(`Use assim: ${prefix + command} [palavrão]. Um exemplo desmontrativo de como usar aqui: ${prefix + command} puta`)
texto = args.join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "")
if(!isPalavras.includes(texto)) return reply('A palavra já foi removida ou nunca esteve na lista de proibições do recurso...')
var i = dataGp[0].antipalavrao.palavras.indexOf(texto)
dataGp[0].antipalavrao.palavras.splice(i, 1)
setGp(dataGp)
reply(`Palavrão removido com sucesso da lista. Para verificar se foi removido mesmo, use o comando: ${prefix+command}`)
break

case 'listapalavrão': case 'listapalavra': case 'listpalavra':
if(!isPalavrao) return reply('Anti palavrão desativado!')
if(isPalavras.length < 0) return reply(`Não existe nenhum palavra proibida na lista.`)
reply(`• [Total: *${isPalavras.length}*] - Lista de palavrões adicionados no grupo:\n–\n${isPalavras.map((v, index) => `*${index+1}.* ➸  ${v}`).join('\n')}`)
break

case 'limitecaracteres':
case 'limiteflood':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isAntiFlood) return reply(`O recurso limite de caracteres já está ativo no grupo.`)
dataGp[0].limitec.active = true
setGp(dataGp)
reply(`O recurso limite de caracteres foi ativado nesse grupo.`)
} else if(Number(args[0]) === 0) {
if(!isAntiFlood) return reply('O recurso limite de caracteres não está ativado no grupo.')
dataGp[0].limitec.active = false
setGp(dataGp)
reply('O recurso limite de caracteres foi desativado nesse grupo.️')
} else {
reply(`Digite ${prefix + command} 1 para ativar, 0 para desativar o recurso`)
}
break

case 'limitec_global':
case 'limitec':
if(!SoDono && !isnit && !ischyt) return reply(mess.onlyOwner())
if(!isAntiFlood) return reply(`Ative este recurso primeiro ${prefix}limiteflood 1`)
if(!q) return reply(`Cade a quantidade? Ex: ${prefix + command} 5000`)
if(isNaN(q) == true) return reply('Digite apenas números.')
if(command == 'limitec'){
dataGp[0].limitec.quantidade = q
setGp(dataGp)
reply(`Foi alterado o limite de caracteres para: ${q}`)
} else {
fs.writeFileSync('./database/usuarios/flood.json', JSON.stringify({limitefl: q}, null, '\t'))
await reply(`Foi adicionado um limite global de caracteres de: ${q}`)
}
break

case 'status':
if(!isGroup) return enviar(enviar.msg.grupo)
if(!isGroupAdmins && !SoDono && !info.key.fromMe) return enviar(enviar.msg.adm)

miwa.sendMessage(from, {
  text: `${statusGlobal}\n\n${mess.statusBot(isAnticall, Antidoc, isAntiCtt, Antiloc, isAntilinkgp, isAntiLinkHard, isAntifake, isAntiNotas, isAnticatalogo, isWelkom, isAutofigu, isAutorepo, isModobn)}`,
  buttons: [
    {
      buttonId: 'action',
      buttonText: {
        displayText: 'menu'
      },
      type: 4,
      nativeFlowInfo: {
        name: 'single_select',
        paramsJson: `{\"title\":\"𝙰𝚃𝙸𝚅𝙰𝚅𝙾𝙴𝚂 𝙰𝚀𝚄𝙸 ⚒️\",\"sections\":[{\"title\":\"𝔸𝕋𝕀𝕍𝔸ℂ̧𝕆𝔼𝕊 𝕃𝕆𝔾𝕆 𝔸𝔹𝔸𝕀𝕏𝕆\",\"highlight_label\":\"eumiwa\",\"rows\":[{\"title\":\"➥ 𝐀𝐍𝐓𝐈 𝐋𝐈𝐆𝐀𝐂̧𝐀̃𝐎 📞\",\"description\":\" 𝚚𝚞𝚎𝚖 𝚕𝚒𝚐𝚊𝚛 𝚜𝚎𝚛𝚊́ 𝚋𝚊𝚗𝚒𝚍𝚘 𝚗𝚊 𝚑𝚘𝚛𝚊.\",\"id\":\"${prefix}antiligar ${at}\"},{\"title\":\"➥ 𝐀𝐍𝐓𝐈 𝐃𝐎𝐂 📂\",\"description\":\"𝚒𝚛𝚎𝚒 𝚋𝚊𝚗𝚒𝚛 𝚚𝚞𝚎𝚖 𝚎𝚗𝚟𝚒𝚊𝚛 𝚍𝚘𝚌𝚞𝚖𝚎𝚗𝚝𝚘𝚜.\",\"id\":\"${prefix}antidoc ${at}\"},{\"title\":\"➥ 𝐀𝐍𝐓𝐈 𝐂𝐎𝐍𝐓𝐀𝐓𝐎 📱\",\"description\":\"𝚒𝚛𝚎𝚒 𝚋𝚊𝚗𝚒𝚛 𝚚𝚞𝚎𝚖 𝚎𝚗𝚟𝚒𝚊𝚛 𝚌𝚘𝚗𝚝𝚊𝚝𝚘.\",\"id\":\"${prefix}anticontato ${at}\"},{\"title\":\"➥ ️𝐀𝐍𝐓𝐈 𝐋𝐎𝐂 ️📍\",\"description\":\"𝚒𝚛𝚎𝚒 𝚋𝚊𝚗𝚒𝚛 𝚚𝚞𝚎𝚖 𝚎𝚗𝚟𝚒𝚊𝚛 𝚕𝚘𝚌𝚊𝚕𝚒𝚣𝚊𝚌̧𝚊̃𝚘.\",\"id\":\"${prefix}antiloc ${at}\"},{\"title\":\"➥ 𝐀𝐍𝐓𝐈 𝐋𝐈𝐍𝐊 📝\",\"description\":\"𝚒𝚛𝚎𝚒 𝚋𝚊𝚗𝚒𝚛 𝚚𝚞𝚎𝚖 𝚎𝚗𝚟𝚒𝚊𝚛 𝚕𝚒𝚗𝚔 𝚍𝚎 𝚐𝚛𝚞𝚙𝚘.\",\"id\":\"${prefix}antilinkgp ${at}\"},{\"title\":\"➥ 𝐀𝐍𝐓𝐈 𝐋𝐈𝐍𝐊𝐇𝐀𝐑𝐃 📋\",\"description\":\"𝚒𝚛𝚎𝚒 𝚋𝚊𝚗𝚒𝚛 𝚚𝚞𝚎𝚖 𝚎𝚗𝚟𝚒𝚊𝚛 𝚚𝚞𝚊𝚕𝚚𝚞𝚎𝚛 𝚕𝚒𝚗𝚔.\",\"id\":\"${prefix}antilinkhard ${at}\"},{\"title\":\"➥ 𝐀𝐍𝐓𝐈 𝐅𝐀𝐊𝐄 🛠\",\"description\":\"𝚒𝚛𝚎𝚒 𝚋𝚊𝚗𝚒𝚛 𝚌𝚘𝚗𝚝𝚊𝚝𝚘𝚜 𝚏𝚊𝚔𝚎.\",\"id\":\"${prefix}antifake ${at}\"},{\"title\":\"➥ 𝐀𝐍𝐓𝐈 𝐍𝐎𝐓𝐀𝐒 🗒\",\"description\":\"𝚒𝚛𝚎𝚒 𝚋𝚊𝚗𝚒𝚛 𝚚𝚞𝚎𝚖 𝚎𝚗𝚟𝚒𝚊𝚛 𝚗𝚘𝚝𝚊𝚜.\",\"id\":\"${prefix}antinotas ${at}\"},{\"title\":\"➥ 𝐀𝐍𝐓𝐈 𝐂𝐀𝐓𝐀́𝐋𝐎𝐆𝐎 ⚒️\",\"description\":\"𝚒𝚛𝚎𝚒 𝚋𝚊𝚗𝚒𝚛 𝚚𝚞𝚎𝚖 𝚎𝚗𝚟𝚒𝚊𝚛 𝚌𝚊𝚝𝚊́𝚕𝚘𝚐𝚘.\",\"id\":\"${prefix}anticatalogo ${at}\"},{\"title\":\"➥ 𝐁𝐄𝐌 𝐕𝐈𝐍𝐃𝐎 📑\",\"description\":\"𝚋𝚎𝚖-𝚟𝚒𝚗𝚍𝚘 𝚊 𝚗𝚘𝚟𝚘𝚜 𝚞𝚜𝚞𝚊́𝚛𝚒𝚘.📥\",\"id\":\"${prefix}bemvindo ${at}\"},{\"title\":\"➥ 𝐀𝐔𝐓𝐎 𝐅𝐈𝐆𝐔 \",\"description\":\"𝚌𝚛𝚒𝚊 𝚏𝚒𝚐𝚞𝚛𝚒𝚗𝚑𝚊𝚜 𝚊𝚞𝚝𝚘𝚖𝚊𝚝𝚒𝚌𝚊𝚜.\",\"id\":\"${prefix}autofigu ${at}\"},{\"title\":\"➥ 𝐀𝐔𝐓𝐎 𝐑𝐄𝐏𝐎 🪙\",\"description\":\"𝚊𝚞𝚝𝚘 𝚛𝚎𝚜𝚙𝚘𝚜𝚝𝚊𝚜.\",\"id\":\"${prefix}autorepo ${at}\"},{\"title\":\"➥ 𝐌𝐎𝐃𝐎 𝐁𝐑𝐈𝐍𝐂𝐀𝐃𝐄𝐈𝐑𝐀 🎮\",\"description\":\"𝚖𝚘𝚍𝚘 𝚍𝚎 𝚍𝚒𝚟𝚎𝚛𝚜𝚊̃𝚘 𝚗𝚘 𝚐𝚛𝚞𝚙𝚘.\",\"id\":\"${prefix}modobrincadeira ${at}\"}`
      }
    },
  ],
  headerType: 1,
  viewOnce: true
})
break

case 'reiniciar': case 'rr':
    if (!SoDono) return reply('🚫 *Somente o dono pode executar esse comando!*');
    
    await reply(`
╭━━━━━━━━━━━━━━━━━━━━━━━━━━
│✨ *REINICIANDO O SISTEMA...* ⚡
│
│🔄 *ATUALIZAÇÃO DE VELOCIDADE* 🚀
│📈 *O bot está ficando mais rápido!* ⏩
│⏳ *Aguarde enquanto o sistema reinicia...* ⏰
╰━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔧💡 *Atenção: Esse processo pode levar alguns segundos!* ⚡
🔄 *Tudo será mais rápido após a reinicialização!* 💥
`);

    setTimeout(() => {
        process.exit();
    }, 2200); 
break;

case 'reviverqr':
if(!SoDono) return reply(mess.onlyOwner()) 
exec(`cd ${folderUserAuth} && rm -rf pre-key* sender* session*`)
setTimeout(async () => {
reply("Reiniciando..")
setTimeout(async () => {
process.exit()
}, 1200)
}, 1000)
break

case 'progresso':
  try {
    async function progressoPreenchendo() {
      const progressoEtapas = [
        "▬▭▭▭▭▭ 10%",
        "▬▬▭▭▭▭ 20%",
        "▬▬▬▭▭▭ 30%",
        "▬▬▬▬▭▭ 40%",
        "▬▬▬▬▬▭ 50%",
        "▬▬▬▬▬▬▭ 60%",
        "▬▬▬▬▬▬▬▭ 70%",
        "▬▬▬▬▬▬▬▬▭ 80%",
        "▬▬▬▬▬▬▬▬▬▭ 90%",
        "▬▬▬▬▬▬▬▬▬▬ 100%",
        "~𝙼𝙸𝚆𝙰 𝚂𝙸𝚂𝚃𝙴𝙼~"
      ];

      let { key } = await miwa.sendMessage(from, { text: progressoEtapas[0] });

      for (let i = 1; i < progressoEtapas.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        await miwa.sendMessage(from, { text: progressoEtapas[i], edit: key });
      }
    }

    await progressoPreenchendo();
  } catch (error) {
    console.error("Erro no progresso:", error.message);
    reply("Ocorreu um erro ao processar o progresso.");
  }
  break;
  
case 'stickerid': case 'idfigu': case 'idfig':
  if (isQuotedSticker) {
    const quotedMessage = info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage;
    if (quotedMessage.fileSha256) {
      const hex = Buffer.from(quotedMessage.fileSha256).toString('hex').toUpperCase();
      const idArray = [];
      for (let i = 0; i < hex.length; i += 2) {
        idArray.push(parseInt(hex.substring(i, i + 2), 16));
      }
      reply(`\`\`\`${idArray.join(',')}\`\`\``);
    } else {
      reply('Erro ao obter o ID da figurinha.');
    }
  } else {
    reply('Marque uma figurinha para mostrar o ID.');
  }
  break;
  
case 'salvarfigurinha': case 'savefig':
  const dir = './save-figu';
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }
  if (isQuotedSticker) {
    const quotedMessage = info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage;
    const buffer = await downloadMediaMessage(quotedMessage);
    const args = info.message.extendedTextMessage.text.split(' ');
    if (args.length > 1) {
      const filename = `${args.slice(1).join(' ')}.webp`;
      fs.writeFileSync(`${dir}/${filename}`, buffer);
      reply(`Figurinha salva com sucesso como ${filename}!`);
    } else {
      reply('Por favor, especifique o nome da figurinha. Exemplo: salvarfigurinha nome-da-figurinha');
    }
  } else {
    reply('Marque uma figurinha para salvar.');
  }
  break;

case 'enviarfigurinha': case 'sendfig': case 'getfig': case 'sendfigu': case 'getfigu':
  if (info && info.message) {
    const dir2 = './save-figu';
    if (fs.existsSync(dir2)) {
      const files = fs.readdirSync(dir2);
      if (files.length > 0) {
        let filename;
        if (info.message.extendedTextMessage && info.message.extendedTextMessage.text) {
          const args = info.message.extendedTextMessage.text.split(' ');
          if (args.length > 1) {
            filename = `${args.slice(1).join(' ')}`.trim();
            if (fs.existsSync(`${dir2}/${filename}.webp`)) {
              const buffer = fs.readFileSync(`${dir2}/${filename}.webp`);
              await miwa.sendMessage(from, { sticker: buffer }, { quoted: info });
            } else {
              reply(`Figurinha ${filename}.webp não encontrada.`);
            }
          } else {
            const randomFile = files[Math.floor(Math.random() * files.length)];
            const buffer = fs.readFileSync(`${dir2}/${randomFile}`);
            await miwa.sendMessage(from, { sticker: buffer }, { quoted: info });
          }
        } else {
          const randomFile = files[Math.floor(Math.random() * files.length)];
          const buffer = fs.readFileSync(`${dir2}/${randomFile}`);
          await miwa.sendMessage(from, { sticker: buffer }, { quoted: info });
        }
      } else {
        reply('Nenhuma figurinha salva.');
      }
    } else {
      reply('Nenhuma figurinha salva.');
    }
  } else {
    reply('Erro ao processar a mensagem.');
  }
  break;
  
case 'figurinha': {
  const figurinhas = fs.readdirSync('./save-figu');
  let msg = 'Figurinhas salvas:\n';
  figurinhas.forEach((figurinha) => {
    msg += `- ${figurinha}\n`;
  });
  reply(msg);
}
break; 
  
case 'tigrinho': {
if (wasurerpgUsers[sender].preso) return reply("Você está preso e não pode usar este comando.")
    const wasurenigAdminId = '71991638664@s.whatsapp.net'

    if (!wasurerpgUsers[sender]) return reply("⚠️ Você precisa fazer login primeiro usando o comando *login*")

    const wasurenigUser = wasurerpgUsers[sender]
    const wasurenigAdmin = wasurerpgUsers[wasurenigAdminId]
    const aposta = parseInt(q.trim())

    if (isNaN(aposta) || aposta <= 0) return reply("🃏 Por favor, insira um valor válido para apostar.")
    if (aposta > 1500) return reply("⚠️ A aposta máxima permitida é de 1500 koins.")
    if (wasurenigUser.money < aposta) return reply("💸 Você não tem dinheiro suficiente para apostar.")
    if (wasurenigAdmin.money < aposta) return reply("⚠️ O banco do tigrinho não tem dinheiro suficiente para pagar sua aposta!")

    const resultado = Math.random()

    if (resultado < 0.15) { 
        const ganhoCarta = aposta * 5
        wasurenigUser.money += ganhoCarta
        wasurenigAdmin.money -= ganhoCarta
        reply(`🐅 *Tigrinho*\n\n✨ Você encontrou a carta mágica! 🃏\n\nGanhou um *super prêmio* de 💰 ${ganhoCarta} koins do banco do tigrinho!\n\nSeu saldo atual: ${wasurenigUser.money} koins.\nSaldo do tigrinho: ${wasurenigAdmin.money} koins.`)
    } else if (resultado < 0.35) { 
        const ganhoCarta = aposta * 2
        wasurenigUser.money += ganhoCarta
        wasurenigAdmin.money -= ganhoCarta
        reply(`🐅 *Tigrinho*\n\nVocê jogou a carta certa! 🃏\n\nGanhou 💰 ${ganhoCarta} koins!\n\nSeu saldo atual: ${wasurenigUser.money} koins.\nSaldo do tigrinho: ${wasurenigAdmin.money} koins.`)
    } else if (resultado < 0.5) { 
        const perda = aposta * 0.5
        wasurenigUser.money -= perda
        wasurenigAdmin.money += perda
        reply(`🐅 *Tigrinho*\n\nO tigrinho te fez perder metade do seu dinheiro... 😖\n\nVocê perdeu ${perda} koins.\n\nSeu saldo atual: ${wasurenigUser.money} koins.\nSaldo do tigrinho: ${wasurenigAdmin.money} koins.`)
    } else if (resultado < 0.65) { 
        const ganhoCarta = aposta * 3
        wasurenigUser.money += ganhoCarta
        wasurenigAdmin.money -= ganhoCarta
        reply(`🐅 *Tigrinho*\n\n🎉 O tigrinho gostou de você hoje! 🃏\n\nVocê ganhou um prêmio especial de 💰 ${ganhoCarta} koins!\n\nSeu saldo atual: ${wasurenigUser.money} koins.\nSaldo do tigrinho: ${wasurenigAdmin.money} koins.`)
    } else if (resultado < 0.8) { 
        const perda = aposta * 0.25
        wasurenigUser.money -= perda
        wasurenigAdmin.money += perda
        reply(`🐅 *Tigrinho*\n\n🐯 O tigrinho te roubou um pouco... 😬\n\nVocê perdeu ${perda} koins.\n\nSeu saldo atual: ${wasurenigUser.money} koins.\nSaldo do tigrinho: ${wasurenigAdmin.money} koins.`)
    } else if (resultado < 0.9) { 
        const ganhoCarta = aposta * 4
        wasurenigUser.money += ganhoCarta
        wasurenigAdmin.money -= ganhoCarta
        reply(`🐅 *Tigrinho*\n\n🔥 Cartada incrível! 🃏\n\nVocê ganhou 💰 ${ganhoCarta} koins!\n\nSeu saldo atual: ${wasurenigUser.money} koins.\nSaldo do tigrinho: ${wasurenigAdmin.money} koins.`)
    } else { 
        reply(`🐅 *Tigrinho*\n\nO tigrinho não fez nada dessa vez... 🐯\nVocê não ganhou nem perdeu.\n\nSeu saldo atual: ${wasurenigUser.money} koins.\nSaldo do tigrinho: ${wasurenigAdmin.money} koins.`)
    }
    }

    wasurerpgSaveData(wasurerpgUsers)
    break

case 'playdl80':
await miwa.sendMessage(from, {react: {text: `😗`, key: info.key}})
if(!q) return reply(`Exemplo: ${prefix}playdl nome da música audio ou ${prefix}playdl nome do video vídeo`);
const partes = q.trim().split(" ");
const tipo = partes.pop().toLowerCase();
const musica = partes.join(" ");
if (!tipo || (tipo !== "audio" && tipo !== "video")) {
return reply(`Por favor, escolha entre "audio" ou "video" após o nome da música. Exemplo: ${prefix}playdl nome da música audio ou ${prefix}playdl nome do vídeo video.`);
}
//feito por Crician JS, nao tire os créditos.. 
try {
let api = await fetchJson(`https://carisys.online/youtube/pesquisar?q=${encodeURIComponent(musica)}`);
if(tipo === "audio") {
reply(`Baixando o ${tipo}, aguarde um pouquinho..`)
await miwa.sendMessage(from,{audio: {url:`https://carisys.online/api/downloads/youtube/mp3?url=${api.resultado[0].url}` },mimetype: "audio/mpeg",},{quoted: selokawa }).catch(e => {
console.error(e);
return reply(`Deu um pequeno erro ao baixar`)
});
        
} else if (tipo === "video") {
reply(`Baixando o ${tipo}, aguarde um pouquinho..`)
await miwa.sendMessage(from,{video: {url:`https://carisys.online/api/downloads/youtube/mp4?url=${api.resultado[0].url}`},mimetype: "video/mp4",},{quoted: selokawa }).catch(e => {
console.error(e);
return reply(`Deu um pequeno erro ao baixar`)
});
}
} catch (error) {
console.error(error);
}
break//Crician


case 'totalcmd':
{
fs.readFile('./miwa.js', 'utf8', (err, data) => {
if (err) throw err
let comandinho = /case\s'(\w+)'/g
let maizinha
let nomecases = []
while ((match = comandinho.exec(data)) !== null) {
nomecases.push(maizinha[1])
}
let resultado = '' + nomecases.join('\n• ')
let totaldecases = nomecases.length
reply(resultado + `\n a miwa tem: *${totaldecases}* comandos disponíveis`)
})
}
break

case 'novoqr':
if(!SoDono) return reply(mess.onlyOwner());
reply("Será apagado o qrcode, e irá gerar um novo, fique atento no terminal para ler novamente..");
setTimeout(async() => {fs.rmdirSync(qrcode, {recursive: true})}, 1500);
break

case 'limpardb':
if(!isGroup) return reply(enviar.msg.grupo)
if(!isGroupAdmins) return reply(enviar.msg.adm)
AB = countMessage.map(i => i.groupId).indexOf(from)
total = countMessage[AB].participants.length
caixa = []
for(i = 0; i < countMessage[AB].participants.length; i++) {
  if(isJsonIncludes(groupMembers, countMessage[AB].participants[i].id)) {
    caixa.push(countMessage[AB].participants[i])
  }
}
pack = total - caixa.length
if(pack <= 0) return reply("*Todos os ghosts da data base já foram deletados...*")
countMessage[AB].participants = caixa
saveJSON(countMessage, ".settings/media/countmsg.json")
reply(`${pack} números foram deletados da pasta com sucesso ✅`)
break

case 'deletechat':{
if(!SoDono) return reply("Somente meu pai!")
if(!q && !menc_os2) return reply(`Marque a mensagem do usuário ou use ${prefix+command} 55219.......99`)
try {
if(!menc_os2) {
ursk = q
victim = ursk.includes('@') ? ursk.split('@')[1] + "@s.whatsapp.net" : ursk + "@s.whatsapp.net"
await miwa.chatModify({
  delete: true,
  lastMessages: [{ key: info.key, messageTimestamp: info.messageTimestamp }] }, victim)
reply("Esse chat foi limpo!")
} else {
await miwa.chatModify({
  delete: true,
  lastMessages: [{ key: info.key, messageTimestamp: info.messageTimestamp }] }, menc_os2)
reply("Chat Limpo!")
}
} catch(e) {
console.log(e)
reply(e)
}
}
break

case 'abrirgp':
  if (!isGroup) return reply(enviar.msg.grupo);
  if (!isGroupAdmins) return reply(enviar.msg.adm);
  if (!isBotGroupAdmins) return reply(enviar.msg.Badmin);
  if (!q) return reply(`Retorne após o comando o tempo em que o grupo abrirá, seguindo os exemplos:
${prefix + command} 12:00 _(horário exato)_
ou
${prefix + command} 4h _(daqui a 4 horas a frente)_`);

  // Registra o grupo no JSON, se necessário
  rgGroupOCfunc(from);

  // Adiciona o agendamento de abertura
  addOpenCloseGP(from, q, sender, 'open');

  // Pega o último agendamento
  const last = getLastOpenCloseGP(from);
  if (!last) return reply('❌ *Erro ao agendar a abertura. Tente novamente.*');

  // Monta a mensagem de confirmação
  const timePrefix = last.dias > 0 ? sendFutureTime([{ valor: last.dias, type: 'days' }]).toLowerCase().split(' ')[0] + ' ' : '';
  mention(`*Sucesso @${sender.split('@')[0]}, o grupo ${groupName} será aberto ${timePrefix}às ${last.hora}* ✔`);
break;

case 'fechargp':
  if (!isGroup) return reply(enviar.msg.grupo);
  if (!isGroupAdmins) return reply(enviar.msg.adm);
  if (!isBotGroupAdmins) return reply(enviar.msg.Badmin);
  if (!q) return reply(`Retorne após o comando o tempo em que o grupo fechará seguindo os exemplos:
${prefix + command} 12:00 _(horário exato)_
ou
${prefix + command} 4h _(daqui a 4 horas a frente)_`);

  // Registra o grupo no JSON, se necessário
  rgGroupOCfunc(from);

  // Adiciona o agendamento de fechamento
  addOpenCloseGP(from, q, sender, 'close');

  // Pega o último agendamento
  const last2 = getLastOpenCloseGP(from);
  if (!last2) return reply('❌ *Erro ao agendar o fechamento. Tente novamente.*');

  // Monta a mensagem de confirmação
  const timePrefix2 = last2.dias > 0 ? sendFutureTime([{ valor: last2.dias, type: 'days' }]).toLowerCase().split(' ')[0] + ' ' : '';
  mention(`*Sucesso @${sender.split('@')[0]}, o grupo ${groupName} será fechado ${timePrefix2}às ${last2.hora}* ⏱`);
break;




case 'emoji': case 'semoji':
try {
if (!q.trim()) return reply(`Você está usando o comando de forma errada, use: *${prefix+command} [emj]/[pltf]*\n—\n• *Plataformas disponíveis:* whatsapp, facebook, google, samsung, twitter, apple, microsoft, mesengger, joypixels, openmoji, emojidex, htc, lg, mozilla, softbank, au_kddi`)
if (!q.includes("/")) return reply(`Está faltando a */*, para separar o emoji e plataforma.\n• Por exemplo: ${prefix+command} 🏃‍♂️/apple`);
reply(mess.wait());
var [emojiInput, platform] = q.split("/");
var { emojisData } = await emoji(emojiInput);
if (emojisData && emojisData[platform.toLowerCase()]) {
await sendStickerFromUrl(from, emojisData[platform.toLowerCase()]);
} else {
return reply(`Emoji '${emojiInput}' não encontrado!`);
}
} catch(error) {
reply(mess.error())
}
break

case 'emoji-mix':
case 'emojimix':
txt = q.replace(" +", "+").replace("+ ", "+").replace(" + ", "+")
var [emj1, emj2] = txt.split("+")
if(!q.includes("+")) return reply(`Olá, está faltando o +, exemplo de como usar o comando aqui: *${prefix+command} 😪+🤣*`);
try {
await mention(`*@${sender.split("@")[0]}, estou gerando um mix entre os emojis solicitados...`)
await sendStickerFromUrl(from, `https://miwa-api.online/api/outros/emojimix?emoji1=${encodeURI(emj1)}&emoji2=${encodeURI(emj2)}&apikey=`+API_KEY_MIWA)
} catch(error) {
reply(mess.error())
}
break

case 'figfundo':
case 'figvideo':
case 'figusemfundo': 
case 'sfundo':  
if((isMedia && !info.message.videoMessage || isQuotedImage) && !q.length <= 1) {
rafa = isQuotedImage ? info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage : info.message.imageMessage
reply(mess.wait())
buff = await getFileBuffer(rafa, 'image')
bas64 = `data:image/jpeg;base64,${buff.toString('base64')}`
anu = args.join(' ').split('|')
satu = anu[0] !== '' ? anu[0] : `${NomeDoBot}`
sd = `↳ ❪👤ฺ࣭࣪͘ꕸ▸ Feito pelo(a) usuário(a): ${pushname}`
dua = typeof anu[1] !== 'undefined' ? anu[1] : `${sd}`
var mantap = await convertSticker(bas64, `${dua}`, `${satu}`)
var sti = new Buffer.from(mantap, 'base64');
await miwa.sendMessage(from, {sticker: sti}, {quoted: selokawa})
} else {
return reply(`So imagem amigo(a)!`)
}
break

case 'rbale':  
if(!isQuotedSticker) return reply('Marque uma figurinha...')
encmediats = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker')
reply(mess.wait())
bas64 = `data:image/jpeg;base64,${encmediats.toString('base64')}`
var mantap = await convertSticker(bas64, `↳ ❪👤ฺ࣭࣪͘ꕸ▸ Feito pelo(a) usuário(a): ${pushname}`, `${NomeDoBot}`)
var sti = new Buffer.from(mantap, 'base64');
await miwa.sendMessage(from, {sticker: sti}, {quoted: selokawa}).catch(async(error) => {
reply(mess.error()); 
})
break

case 'figurinhas':
if(!q) return reply(`Digite a quantidade de figurinhas\nExemplo: ${prefix+command} 7`)
if(q >= 100) return reply("Coloque abaixo de 100...")
if(!isGroup) return reply(`As figurinhas estão sendo enviadas em seu pv olha la😁.`)
async function figuss() {
var rnd = Math.floor(Math.random() * 8051)
miwa.sendMessage(sender, { sticker: { url: `https://raw.githubusercontent.com/badDevelopper/Testfigu/main/fig (${rnd}).webp` } })}
for (i = 0; i < q; i++) {
await sleep(680)
figuss() }
break

case 'rename':
case 'roubar':
setTimeout(() => {reagir(from, "✅")}, 300)
if(!isQuotedSticker) return reply('Marque uma figurinha...')
var kls = q
var pack = kls.split("/")[0];
var author2 = kls.split("/")[1];
if(!q) return reply('*Falta um nome para renomear a figurinha... ;-;*')
if(!pack) return reply(`*Necessita de um nome antes da barra ( / ), ex:*
${prefix+command} ${pushname+q}`)
if(!author2) return reply(`*Falta um complemento, ex:*
${prefix+command} ${q}/complemento`)
reply(mess.wait())
renameContextSticker(pack, author2, `${pack}|${author2}`, info)
.catch((err) => {
reply(`❌ Erro, tenta mais tarde`); 
})
break

case 'toimg':
if(!isQuotedSticker) return reply('Por favor, *mencione um sticker* para executar o comando.')
try {
buff = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker')
await miwa.sendMessage(from, {image: buff}, {quoted: selokawa}).catch(async(error) => {
reply('Ocorreu um erro ao converter o sticker para imagem.')
})
} catch(error) {
console.log(error)
}
break



case 'metadinha':
try {//Paulo Mod 
    await reagir(from, "💑️");
   
    const apiUrl = `https://anny-kyomi.online/random/metadinha?apikey=Paulo1621`;

    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error(`Erro ao buscar metadinha: ${response.status}`);
    }
    const data = await response.json();

    // Acessando os URLs diretamente da estrutura da resposta
    const maleUrl = data.masculina;
    const femaleUrl = data.feminina;

    const maleMedia = await prepareWAMessageMedia({ image: { url: maleUrl } }, { upload: miwa.waUploadToServer });
    const femaleMedia = await prepareWAMessageMedia({ image: { url: femaleUrl } }, { upload: miwa.waUploadToServer });

    const carouselMessage = {
        text: "Perfis Aleatórios:",
        cards: [
            {
                header: {
                    hasMediaAttachment: true,
                    imageMessage: maleMedia.imageMessage
                },
                headerType: 'IMAGE',
                body: {
                    text: "• Perfil Masculino"
                },
                footer: {
                    text: "Perfil Masculino"
                },
                nativeFlowMessage: {
                    buttons: []
                }
            },
            {
                header: {
                    hasMediaAttachment: true,
                    imageMessage: femaleMedia.imageMessage
                },
                headerType: 'IMAGE',
                body: {
                    text: "• Perfil Feminino"
                },
                footer: {
                    text: "Perfil Feminino"
                },
                nativeFlowMessage: {
                    buttons: []
                }
            }
        ]
    };

    await miwa.relayMessage(from, {
        interactiveMessage: {
            contextInfo: {
                participant: from,
                quotedMessage: {
                    documentMessage: {
                        contactVcard: true
                    }
                }
            },
            body: { text: 'Aqui estão os perfis!' },
            carouselMessage: carouselMessage
        }
    }, {});

} catch (e) {
    console.error(e);
    await miwa.sendMessage(from, { text: "Ocorreu um erro ao buscar as metadinhas, tente novamente." }, { quoted: selokawa });
}// todos os direitos de Kyomi Apis 
break

case 'comunismo':
case 'bolsonaro':
case 'bnw':
case 'beautiful':
case 'blur':
case 'affect':
case 'del':
case 'circle':
case 'dither':
case 'facepalm':
case 'invert':
case 'magik':
case 'rotate':
case 'rip':
case 'jail':
case 'trash':
case 'pixelate':
case 'sepia':
case 'wanted':
case 'wasted':
case 'lgbt':
case 'karaba':
try {
if((isMedia && !info.message.videoMessage || isQuotedImage)) {
await reagir(from, "🖼");
reply(mess.wait());
post = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.imageMessage
imagem = await downloadContentFromMessage(post, 'image')
base64 = Buffer.from([])
for await(const send of imagem) { base64 = Buffer.concat( [ base64, send ] ) }
link = await upload(base64)
await miwa.sendMessage(from, {image: {url: `https://miwa-api.online/api/canvas/${command}?link=${link}&apikey=`+API_KEY_MIWA}}, {quoted: selokawa});
await reagir(from, "✅️");
} else {
await reagir(from, "😿"); 
reply('Mencione uma imagem para atribuir o efeito a foto.');
}
} catch(error) {
await reagir(from, "😿");
reply(mess.error())
}
break

case 'substituir':
if(!SoDono && !isnit) return reply(mess.onlyOwner())
 if(isMedia && !info.message.videoMessage || isQuotedDocument) {
media = isQuotedDocument ? info.message.extendedTextMessage.contextInfo.quotedMessage.documentMessage : info.message.documentMessage
rane = getRandom('.'+await getExtension(media.mimetype))
doc = await getFileBuffer(media, 'document')
fs.writeFileSync(q, doc)
await miwa.sendMessage(from, {text:'O arquivo foi substituído para outro local com sucesso.'}, {quoted: selokawa})
} else {
reply('Marque o documento ou arquivo..')
}
break

case 'index-bot':
if(!SoDono)return reply(mess.onlyOwner())
if(isMedia && !info.message.videoMessage || isQuotedDocument) {
media = isQuotedDocument ? info.message.extendedTextMessage.contextInfo.quotedMessage.documentMessage : info.message.documentMessage
rane = getRandom('.'+await getExtension(media.mimetype))
doc = await getFileBuffer(media, 'document')
fs.writeFileSync('./miwa.js', doc)
await miwa.sendMessage(from, {text: "O arquivo './miwa.js' foi atualizado com sucesso."}, {quoted: selokawa})
} else {
reply('Marque o documento ou o arquivo que deseja enviar pra determinar pasta ou substituir..')
}
break

case 'getcase':
case 'puxarcase':
try{
if (!SoDono) return reply(mess.onlyOwner())
reply('Seu perdido é uma ordem! Aguarde um pouco mestre! <3')
const getCase = (cases) => {
return 'case '+`'${cases}'`+fs.readFileSync("./miwa.js").toString().split('case \''+cases+'\'')[1].split("break")[0]+"break"
}
await sleep(500)
reply(`${getCase(q)}`)
} catch(error) {
reply('A case não foi encontrada, você deve ter escrito errado...')
}
break

case 'figurinhas': case 'figurinha':
if(!isGroup) return mention(privateCmd(sender, prefix+command, `"não encontrado"`, 0))
if(!q) return reply(`Insira a quantidade de figurinhas que você deseja receber, exemplo: ${prefix + command} 2`)
if(!Number(args[0]) || Number(q.trim()) > 10 && !SoDono) return reply(`O máximo de figurinhas é 10`)
reply(`ヅ _Calma ae ${pushname}, enviando ${args[0]} figurinha${Number(args[0]) > 1 ? 's' : ''} no seu privado..._ 亗`)
for (i = 0; i < Number(args[0]); i++) {
await sleep(1000)
sendStickerFromUrl(sender, `https:///zero-two-apis.com.br/api/figurinhas?apikey=Miwa-System2025`)
}
break

case 'figurinhas2': case 'figurinhas2':
if(!isGroup) return mention(privateCmd(sender, prefix+command, `"não encontrado"`, 0))
if(!q) return reply(`Insira a quantidade de figurinhas que você deseja receber, exemplo: ${prefix + command} 2`)
if(!Number(args[0]) || Number(q.trim()) > 10 && !SoDono) return reply(`O máximo de figurinhas é 10`)
reply(`ヅ _Calma ae ${pushname}, enviando ${args[0]} figurinha${Number(args[0]) > 1 ? 's' : ''} no seu privado..._ 亗`)
for (i = 0; i < Number(args[0]); i++) {
await sleep(1000)
sendStickerFromUrl(sender, `https:///zero-two-apis.com.br/api/figurinhas2?apikey=Miwa-System2025`)
}
break

case 'figemoji': case 'figflork': case 'figale': case 'figmemes': case 'figanime': case 'figcoreana': case 'figbebe': case 'figdesenho': case 'figanimais': case 'figengracada': case 'figraiva': case 'figroblox':
if(!isGroup) return mention(privateCmd(sender, prefix+command, `"não encontrado"`, 0))
if(!q) return reply(`Insira a quantidade de figurinhas que você deseja receber, exemplo: ${prefix + command} 2`)
if(!Number(args[0]) || Number(q.trim()) > 10 && !SoDono) return reply(`O máximo de figurinhas é 10`)
reply(`ヅ _Calma ae ${pushname}, enviando ${args[0]} figurinha${Number(args[0]) > 1 ? 's' : ''} no seu privado..._ 亗`)
for (i = 0; i < Number(args[0]); i++) {
await sleep(1000)
sendStickerFromUrl(sender, `https:///zero-two-apis.com.br/sticker/${command}?apikey=Miwa-System2025`)
}
break



case 'figaleatoria':
reply("Estou gerando sua figurinha, aguarde um pouco amigo(a)...")
miwa.sendMessage(from, {sticker: {url: `https://miwa-api.online/api/stickera?apikey=`+API_KEY_MIWA}}, {quoted: selokawa})
.catch(async(error) => {
return reply(mess.error());
});
break

case 'figurinhas':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhasAleatorias() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/api/stickera?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FigurinhasAleatorias();
}
break

case 'figuemoji':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhaEmoji() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_emoji?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FigurinhaEmoji();
}
break

case 'infocanal': {

  if (!q) {return reply(`Por favor, insira o link do canal do WhatsApp.\nExemplo: ${prefixo}infocanall https://whatsapp.com/channel/xxx`)}

  try {

    let channelId;

    if (q.includes('whatsapp.com/channel/')) {

      channelId = q.split('whatsapp.com/channel/')[1].split('/')[0];

    } else if (q.includes('wa.me/channel/')) {

      channelId = q.split('wa.me/channel/')[1].split('/')[0];

    } else {

      channelId = text;}

      const idNewsletter = await miwa.newsletterMetadata('invite', channelId);

      return reply( `- *Nome:* _${idNewsletter.name}_ \n- *ID do Canal:* _${idNewsletter.id}_ \n- *Quantidade de msgs:* _${idNewsletter.threadCount}_ \n- *Seguidores:* _${idNewsletter.subscriberCount}_ \n- *Descrição:* _${idNewsletter.description}_ \n> By: ${NomeDoBot}`);

  } catch (err) { return reply(`❌ *Erro:* ${err.message || 'Ocorreu um erro ao verificar o canal'}`)}

} break

case 'figuflork':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhaFlork() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_flork?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FigurinhaFlork();
}
break

case 'figumemes':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhasMemes() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_memes?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FigurinhasMemes();
}
break

case 'figubebe':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhasBabys() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_bebe?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FigurinhasBabys();
}
break

case 'figucoreana':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhasCoreana() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_coreana?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FigurinhasCoreana();
}
break

case 'figuanime':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FiguRandolaAnime() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_anime?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FiguRandolaAnime();
}
break

case 'figufunny':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhasFunny() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_engracada?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FigurinhasFunny();
}
break

case 'figuanimais':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhasAnimais() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_animais?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FigurinhasAnimais();
}
break

case 'figudesenho':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhasDesenho() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_desenho?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FigurinhasDesenho();
}
break

case 'figuraiva':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhasRaivosas() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_raiva?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
await FigurinhasRaivosas();
}
break

case 'figuroblox':
if(!q) return reply("Você esqueceu de colocar a quantidade de stickers que você deseja...");
if (!Number(args[0]) || Number(q.trim()) > 10) return reply("Não é permitido colocar a quantidade acima de 10, por motivo de flood.");
reply(isGroup ? "🤖🤍 Estou enviando no pv, por motivo de flood no grupo! Desde já agradeço a sua compreensão!" : mess.wait());
async function FigurinhasRoblox() {
await miwa.sendMessage(sender, {sticker: {url: `https://miwa-api.online/sticker/figu_roblox?apikey=`+API_KEY_MIWA}});
}
for (i = 0; i < q; i++) {
await sleep(2000);
FigurinhasRoblox();
}
break

case 'bann':
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
if(!menc_os2 || menc_jid2[1]) return reply("Marque a mensagem do usuário ou marque o @ dele.., lembre de só marcar um usuário...");
if(!JSON.stringify(groupMembers).includes(menc_os2)) return reply("Este usuário já foi removido ou saiu do grupo.");
if(premium.includes(menc_os2)) return await mentions(`@${menc_os2.split("@")[0]} a(o) @${sender.split("@")[0]} está querendo banir você, visualiza esse problema ae 😶`, [menc_os2], true);
if(groupAdmins.includes(menc_os2)) return mentions(`@${menc_os2.split("@")[0]} a(o) @${sender.split("@")[0]} está querendo banir você, visualiza esse problema ae 😶`, [menc_os2], true);
if(botNumber.includes(menc_os2)) return reply('Não sou besta de remover eu mesmo né 🙁, mas estou decepcionado com você');
if(numerodono.includes(menc_os2)) return reply('Não posso remover meu dono 🤧');
await miwa.sendMessage(from, {text: `@${menc_os2.split("@")[0]} Foi [ REMOVIDO(A) COM SUCESSO ] - (Por motivos ainda não esclarecidos) -`, mentions: [menc_os2]})
await miwa.groupParticipantsUpdate(from, [menc_os2], "remove")  
break

case 'band':
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
try {
if(!menc_os2 || menc_jid2[1]) return reply("Marque a mensagem do usuário ou marque o @ dele.., lembre de só marcar um usuário...");
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}})
}, 500)
}
if(!JSON.stringify(groupMembers).includes(menc_os2)) return reply("Este usuário não se encontra mais no grupo senhor(a), não tem como remover.");
if(botNumber.includes(menc_os2)) return reply('Não sou besta de remover eu mesmo né 🙁, mas estou decepcionado com você.');
if(numerodono.includes(menc_os2)) return reply('Não posso remover meu dono 🤧')
await miwa.sendMessage(from, {text: `@${menc_os2.split("@")[0]} Foi [ REMOVIDO(A) COM SUCESSO ] - (Por motivos justos.) -`, mentions: [menc_os2]})
await miwa.groupParticipantsUpdate(from, [menc_os2], "remove")  
} catch(error) {
reply(mess.error())
}
break

case 'criargp': {
  const nomeGrupo = q || args.join(" ");
  if (!nomeGrupo) return reply(`Digite o nome do grupo: ${prefix}criargp NomeDoGrupo`);
  try {
    const response = await miwa.groupCreate(nomeGrupo, [sender]);
    const idGrupoNovo = response.id;
    await miwa.sendMessage(idGrupoNovo, { text: `Grupo criado com sucesso!\nBem-vindo ao grupo *${nomeGrupo}*!`, mentions: [sender] });
    reply(`Grupo "${nomeGrupo}" criado com sucesso!`);
  } catch (err) {
    console.log(err);
    reply('Erro ao criar grupo. Verifique se o número tem permissão.');
  }
} break;



case 'criador':
    try {
        await reagir(from, '🙂‍↔️');

        const audioCriador = './database/audio/criador.mp3';
        const criadorImageUrl = 'https://dl.dropboxusercontent.com/scl/fi/bz4zd0fyzt6szpv06y56x/1754535835658.jpeg?rlkey=d73ty7sgjknr4xy7rwwoqs4sr&dl=0'; // Substitua pelo URL da imagem do criador

        // Preparar a mídia para o carrossel
        const criadorMedia = await prepareWAMessageMedia({ image: { url: criadorImageUrl } }, { upload: miwa.waUploadToServer });

        // Enviar áudio
        await miwa.sendMessage(from, {
            audio: { url: audioCriador },
            mimetype: 'audio/mp3',
            ptt: true
        }, { quoted: selokawa });

        // Criar VCard
        const vcard = `BEGIN:VCARD\nVERSION:3.0\nN:;𝑺𝒘𝟕 𝑴𝒐𝒅𝒔;;;\nFN:𖧄 𝑺𝒘𝟕 𝑴𝒐𝒅𝒔 𖧄\nX-WA-BIZ-NAME:𝑺𝒘𝟕 𝑴𝒐𝒅𝒔\nX-WA-BIZ-DESCRIPTION:Pix: 78a68bd2-1222-4c50-a733-a7c741805fd0\nX-WA-BIZ-AUTOMATED-TYPE:3p_full\nORG:CRIADOR OFICIAL DA MIWA;\nTEL;type=CELL;type=VOICE;waid=557192083133:+55 71 9208-3133\nEND:VCARD`;

        // Criar mensagem de carrossel
        const carouselMessage = {
            text: "Sobre o Criador:",
            cards: [
                {
                    header: {
                        hasMediaAttachment: true,
                        imageMessage: criadorMedia.imageMessage
                    },
                    headerType: 'IMAGE',
                    body: {
                        text: "• 𝑺𝒘𝟕 𝑴𝒐𝒅𝒔 \nCriador oficial da miwa"
                    },
                    footer: {
                        text: "Contato do Criador"
                    },
                    nativeFlowMessage: {
                        buttons: [
                            {
                                name: 'cta_url',
                                buttonParamsJson: JSON.stringify({
                                    display_text: 'Fale comigo',
                                    url: 'https://wa.me/5571991638664'
                                })
                            },
                            {
                                name: 'cta_url',
                                buttonParamsJson: JSON.stringify({
                                    display_text: 'Canal no WhatsApp',
                                    url: 'https://whatsapp.com/channel/0029Vb3JBAfBPzjfW3v2vh1E'
                                })
                            },
                            {
                                name: 'cta_url',
                                buttonParamsJson: JSON.stringify({
                                    display_text: 'Minha API',
                                    url: 'https://anny-kyomi.online'
                                })
                            },
                            {
                                name: 'cta_url',
                                buttonParamsJson: JSON.stringify({
                                    display_text: 'Meu site',
                                    url: 'https://miwa-api.online'
                                })
                            }
                        ]
                    }
                }
            ]
        };

        // Enviar mensagem de carrossel
        await miwa.relayMessage(from, {
            interactiveMessage: {
                contextInfo: {
                    participant: from,
                    quotedMessage: {
                        documentMessage: {
                            contactVcard: true
                        }
                    }
                },
                body: { text: 'Conheça o criador da miwa!' },
                carouselMessage: carouselMessage
            }
        }, {});

        // Enviar contato
        await miwa.sendMessage(from, {
            contacts: { displayName: '𝚂𝚆𝟽  𝙳𝙾𝙼𝙸𝙽𝙰', contacts: [{ vcard }] }
        }, { quoted: selokawa });

    } catch (e) {
        console.error(e);
        await miwa.sendMessage(from, { text: "Ocorreu um erro ao exibir as informações do criador, tente novamente." }, { quoted: selokawa });
    }
    break

case 'add': case 'unkick':
if(!isGroupAdmins && !SoDono) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin());
if(!q && info.message.extendedTextMessage === null) return reply('Marque a mensagem ou coloque o número de quem você quer adicionar no grupo.')
try {
useradd = `${args.join(" ").replace(/\D/g,'')}` ? `${args.join(" ").replace(/\D/g,'')}` : info.message.extendedTextMessage.contextInfo.participant
let id = `${useradd.replace(/\D/g,'')}`
if(!id) return reply(`Número inválido.`);
let [result] = await miwa.onWhatsApp(id);
if(!result) return reply(`Esse número não está registrado no WhatsApp.`);
let response = await miwa.groupParticipantsUpdate(from, [result.jid], "add")
if(response[0].status == "409") {
await miwa.sendMessage(from, {text: `Ele já está no grupo, como eu vou adicionar?`, mentions: [result.jid, sender]}, {quoted: selokawa});
} else if(response[0].status == "403") {
await miwa.sendMessage(from, {text: `Não consegui adicionar o @${result.jid.split("@")[0]} porque ele privou a conta.`, mentions: [result.jid, sender]}, {quoted: selokawa});
} else if(response[0].status == "408") {
await miwa.sendMessage(from, {text: `Não consegui adicionar o @${result.jid.split("@")[0]} porque ele saiu recentemente do grupo.`, mentions: [result.jid, sender]}, {quoted: selokawa});
} else if(response[0].status == "401") {
await miwa.sendMessage(from, {text: `Não consegui adicionar o @${result.jid.split("@")[0]} porque ele bloqueou o bot.`, mentions: [result.jid, sender]}, {quoted: selokawa});
} else if(response[0].status == "200") {
await miwa.sendMessage(from, {text: `Prontinho fiz o que você pediu.`, mentions: [result.jid, sender]}, {quoted: selokawa});
} else {
await miwa.sendMessage(from, {text: `Ocorreu um erro ao adicionar o(a) *@${result.jid.split("@")[0]}* no grupo.`, mentions: [result.jid, sender]}, {quoted: selokawa});
}
} catch(error) {
reply(mess.error())
}
break

case 'banirtempo':
if (!isGroupAdmins) return reply('❌ Apenas administradores.');
if (!isBotGroupAdmins) return reply('❌ O bot precisa ser ADM.');
if (!menc_os2) return reply("❌ Marque um usuário para banimento temporário.");
if (!q || isNaN(q)) return reply("❌ Especifique o tempo em minutos. Ex: *!banirtempo 5 @usuario*");

let tempoMin = parseInt(q);
let idBan = menc_os2;

if (!groupMembers.map(p => p.id).includes(idBan)) return reply("⚠️ Usuário não está no grupo.");

await reply(`🕒 Usuário @${idBan.split("@")[0]} banido por ${tempoMin} minuto(s).`, [idBan]);

await client.groupParticipantsUpdate(from, [idBan], "remove");

setTimeout(async () => {
  try {
    await client.groupParticipantsUpdate(from, [idBan], "add");
    client.sendMessage(from, { text: `✅ @${idBan.split("@")[0]} foi readicionado após ${tempoMin} minuto(s).`, mentions: [idBan] });
  } catch (e) {
    console.log("Erro ao readicionar:", e);
    reply(`⚠️ Não consegui readicionar @${idBan.split("@")[0]}. Talvez o grupo esteja fechado ou o usuário bloqueou o bot.`, [idBan]);
  }
}, tempoMin * 60 * 1000);
break;

case 'b':
case 'ban': case 'banir': case 'kick': case 'avadakedavra':
if(!isGroupAdmins && !SoDono) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
try {
if(!menc_os2 || menc_jid2[1]) return reply("Marque a mensagem do usuário ou marque o @ dele.., lembre de só marcar um usuário...")
if(!JSON.stringify(groupMembers).includes(menc_os2)) return reply("Este usuário já foi removido do grupo ou saiu.")
if(botNumber.includes(menc_os2)) return reply('Não sou besta de remover eu mesmo né 🙁, mas estou decepcionado com você')
if(JSON.stringify(numerodono).indexOf(menc_os2) >= 0) return reply('Não posso remover meu dono 🤧')
await miwa.sendMessage(from, {text: `@${menc_os2.split("@")[0]} Foi [ REMOVIDO(A) COM SUCESSO ] - (Por motivos justos.) -`, mentions: [menc_os2]})
await miwa.groupParticipantsUpdate(from, [menc_os2], "remove")  
} catch(error) {
reply(mess.error())
}
break

case 'p':
case 'promover': {
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(!menc_os2 || menc_jid2[1]) return reply("Marque a mensagem do usuário ou marque o @ dele.., lembre de só marcar um usuário...")
if(!JSON.stringify(groupMembers).includes(menc_os2)) return reply("Este usuário foi removido do grupo ou saiu, não será possível promover..")
miwa.sendMessage(from, {text: `@${menc_os2.split("@")[0]} Foi promovido(a) para adm com sucesso.`, mentions: [menc_os2]})
miwa.groupParticipantsUpdate(from, [menc_os2], "promote"),
miwa.sendMessage(from, {audio: {url:'./database/audio/promover.mp3'}, mimetype: 'audio/mp3', ptt:true}, {quoted: info})
}
break


case 'r':
case 'rebaixar': 
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(!menc_os2 || menc_jid2[1]) return reply("Marque a mensagem do usuário ou marque o @ dele.., lembre de só marcar um usuário...")
if(!JSON.stringify(groupMembers).includes(menc_os2)) return reply("Este usuário foi removido do grupo ou saiu, não será possível rebaixar..")
miwa.sendMessage(from, {text: `@${menc_os2.split("@")[0]} Foi rebaixado para [ MEMBRO COMUM ] com sucesso.`, mentions: [menc_os2]})
miwa.groupParticipantsUpdate(from, [menc_os2], "demote")  
break

case 'sorteio':
if(!isGroup) return reply(mess.onlyGroup());
if(!isGroupAdmins) return reply(mess.onlyAdmins());
if(!q) return reply(`Coloque algo após o comando, por exemplo: *${prefix}sorteio* _de 100 R$_`);
try {
await mention(`🤖🎉 Parabéns *@${groupMembers[Math.floor(Math.random() * groupMetadata.participants.length)].id.split('@')[0]}*, você acaba de ser contemplado(a) como o(a) ganhador(a) do sorteio...\n–\n• Para mais informações entre em contato com o(a) adm responsável pelo sorteio: _“${q}”_.`);
} catch(error) {
reply('Deu erro, tente novamente :/')
}
break

case 'fotobot':
    // Verifica se o usuário tem permissão para alterar a foto
    if (!SoDono && !isnit && !issupre && !ischyt && !info.key.fromMe) {
        return enviar(mess.onlyOwner());
    }

    // Verifica se a mensagem contém uma imagem citada
    if (!isQuotedImage) {
        return enviar(`❌ Envie fotos com legendas ${prefix}fotobot ou tags de imagem que já foram enviadas.`);
    }

    try {
        // Obtém o buffer da imagem citada
        const buff = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.imageMessage, 'image');

        // Atualiza a foto de perfil do bot
        await miwa.updateProfilePicture(botNumber, buff);

        // Mensagem de confirmação
        reply('✅ Obrigado pelo novo perfil! 😗');
    } catch (error) {
        console.error('❌ Erro ao atualizar a foto de perfil:', error);
        reply('❌ Ocorreu um erro ao tentar atualizar a foto de perfil.');
    }
    break;

case 'sorteionumero':
case 'sorteionumeros':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!args.length > 1) return reply(`Coloque algo após o comando, por exemplo: *${prefix}sorteio* _de 100 R$_`);
try {
reply(`🤖🎉 Parabéns ao sortudo(a) do número *${Math.floor(Math.random() * groupMetadata.participants.length)}*, por ganhar o sorteio!\n–\n• Para mais informações entre em contato com o(a) adm responsável pelo sorteio: _“${q}”_.`)
} catch(error) {
reply('Deu erro, tente novamente :/')
}
break


case 'amador':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { amador } = require("./database/nsfw/AmadorVideo/Amador.js")
var totalnsfw = amador[Math.floor(Math.random() * amador.length)]
miwa.sendMessage(sender, {video: {url: totalnsfw}, caption: `*🔞Vídeo Amador🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
   
case 'onlyfans':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { onlyfans } = require("./database/nsfw/OnlyVideo/Onlyfans.js")
var totalnsfw = onlyfans[Math.floor(Math.random() * onlyfans.length)]
miwa.sendMessage(sender, {video: {url: totalnsfw}, caption: `*🔞Onlyfans Vídeo🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'porno':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { PornoVid } = require("./database/nsfw/PornoVideo/PornoVid.js")
var totalnsfw = PornoVid[Math.floor(Math.random()*PornoVid.length)]
miwa.sendMessage(sender, {video: {url: totalnsfw}, caption: `*🔞Pornô Vídeo🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
     
case 'egirlvideo':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { EgirlVid } = require("./database/nsfw/EgirlVideo/EgirlVid.js")
var totalnsfw = EgirlVid[Math.floor(Math.random()*EgirlVid.length)]
miwa.sendMessage(sender, {video: {url: totalnsfw}, caption: `*🔞Egirl Vídeo🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

// hentai 



case 'aline':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Aline } = require("./database/nsfw/AlineFaria/Aline.js")
var totalnsfw = Aline[Math.floor(Math.random()*Aline.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Aline Faria🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'alifox':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { AlineFx } = require("./database/nsfw/AlineFox/AlineFx.js")
var totalnsfw = AlineFx[Math.floor(Math.random()*AlineFx.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Aline Fox🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
    
case 'alycia':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Alycia } = require("./database/nsfw/AlyciaRibeiro/Alycia.js")
var totalnsfw = Alycia[Math.floor(Math.random()*Alycia.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Alycia Ribeiro🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'amichan':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Amiichan } = require("./database/nsfw/Amiichan/Amiichan.js")
var totalnsfw = Amiichan[Math.floor(Math.random()*Amiichan.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Amiichan🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'aninha':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Aninha } = require("./database/nsfw/AninhaLopes/Aninha.js")
var totalnsfw = Aninha[Math.floor(Math.random()*Aninha.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Aninha Lopes🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
  
case 'victoria':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Victoria } = require("./database/nsfw/VictoriaMatoso/Victoria.js")
var totalnsfw = Victoria[Math.floor(Math.random()*Victoria.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Victoria Matoso🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'blowjob':
if(!isVip) return reply(mess.onlypremiumUser())
setTimeout(() => {reagir(from, "😈")}, 300)
reply(`${isGroup ? "*Olha o PV amor...*" : "Enviando"} 😈`)
const { blowjob } = require("./database/nsfw/nsfw.js")
var totalnsfw = blowjob[Math.floor(Math.random()*blowjob.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*Aqui está* ${pushname} 😳🔥`}, {quoted: info})
break

case 'gangbang':
if(!isVip) return reply(mess.onlypremiumUser())
setTimeout(() => {reagir(from, "😈")}, 300)
reply(`${isGroup ? "*Olha o PV amor...*" : "Enviando"} 😈`)
const { gangbang } = require("./database/nsfw/nsfw.js")
var totalnsfw = gangbang[Math.floor(Math.random()*gangbang.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*Aqui está* ${pushname} 😳🔥`}, {quoted: info})
break

case 'masturbation': 
if(!isVip) return reply(mess.onlypremiumUser())
setTimeout(() => {reagir(from, "😈")}, 300)
reply(`${isGroup ? "*Olha o PV amor...*" : "Enviando"} 😈`)
const { masturbation } = require("./database/nsfw/nsfw.js")
var totalnsfw = masturbation[Math.floor(Math.random()*masturbation.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*Aqui está* ${pushname} 😳🔥`}, {quoted: info})
break


case 'boobs': 
if(!isVip) return reply(mess.onlypremiumUser()) 
setTimeout(() => {reagir(from, "😈")}, 300)
reply(`${isGroup ? "*Olha o PV amor...*" : "Enviando"} 😈`)
const { boobs } = require("./database/nsfw/nsfw.js")
var totalnsfw = boobs[Math.floor(Math.random()*boobs.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*Aqui está* ${pushname} 😳🔥`}, {quoted: info})
break

case 'miwa':
if(!isVip) return reply(mess.onlypremiumUser()) 
setTimeout(() => {reagir(from, "😈")}, 300)
reply(`${isGroup ? "*Olha o PV amor...*" : "Enviando"} 😈`)
const { yuri } = require("./database/nsfw/nsfw.js")
var totalnsfw = yuri[Math.floor(Math.random()*yuri.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*Aqui está* ${pushname} 😳🔥`}, {quoted: info})
break

case 'belle':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Belle } = require("./database/nsfw/BelleDelphine/Belle.js")
var totalnsfw = Belle[Math.floor(Math.random()*Belle.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Belle Delphine🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'brenda':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Brenda } = require("./database/nsfw/BrendaTrindade/Brenda.js")
var totalnsfw = Brenda[Math.floor(Math.random()*Brenda.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Brenda Trindade🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
  
case 'cami':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Cami } = require("./database/nsfw/CamiBrito/Cami.js")
var totalnsfw = Cami[Math.floor(Math.random()*Cami.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Cami Brito🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
   
case 'clowniac':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Clowniac } = require("./database/nsfw/Clowniac/Clowniac.js")
var totalnsfw = Clowniac[Math.floor(Math.random()*Clowniac.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Clowniac🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'feh':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Feh } = require("./database/nsfw/FehGalvao/Feh.js")
var totalnsfw = Feh[Math.floor(Math.random()*Feh.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Feh Galvão🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
  
case 'giovanna':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Giovanna } = require("./database/nsfw/GiovannaCampomar/Giovanna.js")
var totalnsfw = Giovanna[Math.floor(Math.random()*Giovanna.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Giovanna Campomar🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
        
case 'isadora':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Isadora } = require("./database/nsfw/IsadoraMartinez/Isadora.js")
var totalnsfw = Isadora[Math.floor(Math.random()*Isadora.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Isadora Martinez🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'isa':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Isa } = require("./database/nsfw/IsaWaifu/Isa.js")
var totalnsfw = Isa[Math.floor(Math.random()*Isa.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Isa Waifu🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'lay':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Lay } = require("./database/nsfw/LayMuniz/Lay.js")
var totalnsfw = Lay[Math.floor(Math.random()*Lay.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Lay Muniz🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'leticia':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Leticia } = require("./database/nsfw/LeticiaShirayuki/Leticia.js")
var totalnsfw = Leticia[Math.floor(Math.random()*Leticia.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Letícia Shirayuki🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'mamiwa':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Mamiwa } = require("./database/nsfw/MamiwaMui/Mamiwa.js")
var totalnsfw = Mamiwa[Math.floor(Math.random()*Mamiwa.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Mamiwa Mui🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
     
case 'maru':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Maru } = require("./database/nsfw/MaruKarv/Maru.js")
var totalnsfw = Maru[Math.floor(Math.random()*Maru.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Maru Karv🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
    
case 'princesa':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Princesa } = require("./database/nsfw/McPrincesa/Princesa.js")
var totalnsfw = Princesa[Math.floor(Math.random()*Princesa.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Mc Princesa🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break   
     
case 'meladinha':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Me1adinha } = require("./database/nsfw/Meladinha/Meladinha.js")
var totalnsfw = Me1adinha[Math.floor(Math.random()*Me1adinha.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Me1adinha🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'nath':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Nath } = require("./database/nsfw/NathBister/Nath.js")
var totalnsfw = Nath[Math.floor(Math.random()*Nath.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Nath🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

case 'nega':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Nega } = require("./database/nsfw/NegaBarbie/Nega.js")
var totalnsfw = Nega[Math.floor(Math.random()*Nega.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Nega Barbie🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
       
case 'polonesa':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Polonesa } = require("./database/nsfw/PolonesaDoHype/Polonesa.js")
var totalnsfw = Polonesa[Math.floor(Math.random()*Polonesa.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Polonesa Do Hype🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
        
case 'rute':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Rute } = require("./database/nsfw/RuteRocha/Rute.js")
var totalnsfw = Rute[Math.floor(Math.random()*Rute.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Rute Rocha🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
        
case 'celestine':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Celestine } = require("./database/nsfw/VitaCelestine/Celestine.js")
var totalnsfw = Celestine[Math.floor(Math.random()*Celestine.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Vita Celestine🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
     
case 'carnie':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { Carniello } = require("./database/nsfw/Carniello/Carniello.js")
var totalnsfw = Carniello[Math.floor(Math.random()*Carniello.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Carniello🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break
        
case 'gotica':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "😈")
reply(`${isGroup ? "*Olha o PV rsrs...*" : "Enviando"} 👀🔥`)
const { GoticaFT } = require("./database/nsfw/GoticaFoto/Gotica.js")
var totalnsfw = GoticaFT[Math.floor(Math.random()*GoticaFT.length)]
miwa.sendMessage(sender, {image: {url: totalnsfw}, caption: `*🔞Gótica Foto🔞*\n*By: ${NomeDoBot} And ${ownerName}*`}, {quoted: selokawa})
break

// fim dos hentai 

case 'serie1':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Arcane:* https://overflix.online/series/arcane/`)
break

case 'serie2':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Stranger Things:* https://overflix.online/series/stranger-things-gratis-hd/`)
break

case 'serie3':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Soldados ou Zumbis:* https://overflix.online/series/s-o-z-soldados-ou-zumbis/`)
break

case 'serie4':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Senhor dos Aneis:* https://overflix.online/series/o-senhor-dos-aneis-os-aneis-de-poder-online-hd-gratis/`)
break

case 'serie5':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Riverdale:* https://overflix.online/series/riverdale-online-gratis-hd-full/`)
break

case 'serie6':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *A casa do dragão:* https://overflix.online/series/a-casa-do-dragao-online-gratis-hd/`)
break

case 'serie7':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Sintonia:* https://overflix.online/series/sintonia-online-gratis/`)
break

case 'serie8':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Chucky:* https://overflix.online/series/chucky-a-serie/`)
break

case 'serie9':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Flash:* https://overflix.online/series/flash-hd-online-gratis/`)
break

case 'serie10':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Game of Thrones:* https://overflix.online/series/game-of-thrones-hd-online-gratis/`)
break

case 'serie11':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Legados:* https://overflix.online/series/legados-gratis-hd-online/`)
break

case 'serie12':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *The Good Doctor:* https://overflix.online/series/the-good-doctor-o-bom-doutor-hd-online/`)
break

case 'serie13':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *The Walking Dead:* https://overflix.online/series/the-walking-dead/`)
break

case 'serie14':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Peaky Blinders:* https://overflix.online/series/peaky-blinders-sangue-apostas-e-navalhas/`)
break

case 'serie15':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Diarios de um vampiro:* https://overflix.online/series/diarios-de-um-vampiro/`)
break

case 'serie16':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Gavião Arqueiro:* https://overflix.online/series/gaviao-arqueiro-full-online-gratis/`)
break 

case 'serie17':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Westworld:* https://overflix.online/series/westworld-hd-gratis-online/`)
break

case 'serie18':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Lúcifer:* https://overflix.online/series/lucifer-online-hd/`)
break

case 'serie19':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Lobo Adolecentes:* https://overflix.online/series/lobo-adolescente/`)
break

case 'serie20':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *La Casa de Papel:* https://overflix.online/series/la-casa-de-papel/`)
break

case 'serie21':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Cobra Kai:* https://overflix.online/series/cobra-kai-online-gratis-hd/`)
break

case 'serie22':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Love Victor:* https://overflix.online/series/love-victor-gratis-online-hd/`)
break

case 'serie23':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Vikings:* https://overflix.online/series/vikings-hd/`)
break

case 'serie24':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Cavaleiro da Lua:* https://overflix.online/series/cavaleiro-da-lua-online-gratis-hd-full/`) 
break

case 'serie25':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Fear The Walking Dead:* https://overflix.online/series/fear-the-walking-dead/`)
break

case 'serie26':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Rick Morty:* https://overflix.online/series/rick-morty/`)
break

case 'serie27':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Round 6:* https://overflix.online/series/round-6-online-gratis-hd-full/`)
break

case 'serie28':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Carnival Row:* https://overflix.online/series/carnival-row-online-hd/`)
break

case 'serie29':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Dark:* https://overflix.online/series/dark/`)
break

case 'serie30':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Arqueiro:* https://overflix.online/series/arqueiro/`)
break 

case 'serie31':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Eu Nunca:* https://overflix.online/series/eu-nunca/`) 
break

case 'serie32':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *The Last Kingdom:* https://overflix.online/series/the-last-kingdom/`) 
break

case 'serie33':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *O livro de Boba Fett:* https://overflix.online/series/o-livro-de-boba-fett-hd-online-gratis-full/`)
break

case 'serie34':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Ragnarok:* https://overflix.online/series/ragnarok/`)
break 

case 'serie35':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *OS 100:* https://overflix.online/series/os-100/`)
break

case 'serie36':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *FBI:* https://overflix.online/series/fbi/`)
break

case 'serie37':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Extracurricular:* https://overflix.online/series/extracurricular/`)
break

case 'serie38':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Halo:* https://overflix.online/series/halo-online-gratis/`)
break

case 'serie39':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Warrior Nun:* https://overflix.online/series/warrior-nun-online-completo/`)
break

case 'serie40':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Anne With:* https://overflix.online/series/anne-with-an-e/`)
break

case 'serie41':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Patrulha do destino:* https://overflix.online/series/patrulha-do-destino-online/`)
break

case 'serie42':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Dinastia:* https://overflix.online/series/dinastia/`)
break

case 'serie43':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Watchmen:* https://overflix.online/series/watchmen/`)
break

case 'serie44':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Lovecraft Country:* https://overflix.online/series/lovecraft-country-dublado-legendado-online-hd-gratis/`)
break





case 'filme1':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Brinquedos do terror:* https://overflix.online/filmes/brinquedos-do-terror/`)

break

case 'filme2':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Homem Aranha sem volta pra casa:* https://drive.google.com/file/d/1jNUcLsJqRNcrYD_pMkrUc066TIEWhFRf/view?usp=drivesdk`)

break

case 'filme3':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Cidade perdida:* https://overflix.online/filmes/cidade-perdida-online/`)

break

case 'filme4':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Thor amor e trovão:* https://overflix.online/filmes/thor-amor-e-trovao-hd-gratis-online/`)

break

case 'filme5':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Pinoquio 2:* https://overflix.online/filmes/pinoquio-2/`)

break

case 'filme6':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Rua do Medo - Parte 1:* https://overflix.online/filmes/rua-do-medo-1994-parte-1/`)

break

case 'filme7':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Na mente do demônio:* https://overflix.online/filmes/na-mente-do-demonio/`)

break

case 'filme8':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *O homem nas trevas:* https://overflix.online/filmes/o-homem-nas-trevas-2-online-hd/`)

break

case 'filme9':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

*Compilados de Terror:* https://overflix.online/?s=Terror`)

break

case 'filme10':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Halloween Kills: O terror continua:* https://overflix.online/filmes/halloween-kills-o-terror-continua/`)

break

case 'filme11':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}


O predador a caçada: https://overflix.online/filmes/o-predador-a-cacada/`)

break

case 'filme12':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Os primeiros passos de Groot:* https://overflix.online/filmes/os-primeiros-passos-de-groot/`)

break

case 'filme13':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Tá chovendo hambúrguer 2:* https://overflix.online/filmes/ta-chovendo-hamburguer-2/`)

break

case 'filme14':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Minions a origem do gru:* https://overflix.online/filmes/minions-2-a-origem-de-gru/`)

break

case 'filme15':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *The Sandman:* https://overflix.online/series/the-sandman-online-hd-gratis/`)

break

case 'filme16':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *The Batman:* https://photos.app.goo.gl/F6zsDNxipwYdxS9s9`)

break


case 'filme17':
reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *As branquelas:* https://drive.google.com/file/d/1avm4yXd2tg1lZKy00yZRknboNv2Dxqpi/view?usp=drivesdk`)

break

case 'filme18':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Interestelar:* https://drive.google.com/file/d/10nSkrlV_TwkqtyFJ_h-c3GlLx-E7nqz9/view?usp=drivesdk`)

break

case 'filme19':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Um olhar do paraíso:* https://drive.google.com/file/d/102IWrzkbMAYDxkPmwMuHDuKFK3HGVFWF/view?usp=drivesdk`)

break

case 'filme20':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Barbie:* https://drive.google.com/drive/folders/1-yFkZrcyph8b1l4yrPpD7oaF5DHD7wss`)

break

case 'filme21':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Maze Runner:* https://photos.app.goo.gl/D68AJD4SgQmvMyjY7`)

break

case 'filme22':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Mad Max:* https://photos.app.goo.gl/88nQZhtu7v3ZWbNe6`)

break

case 'filme23':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Homem Aranha:* https://photos.app.goo.gl/mLzQtYumEfMpYQ4p7`)

break

case 'filme24':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Sherlock Homes:* https://photos.app.goo.gl/Eg5dJLspQhcaznAv5`)

break

case 'filme25':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Cinquenta tons de cinza:* https://photos.app.goo.gl/3QoCnRNfwJ83KBau6`)

break

case 'filme26':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Crepúsculo:* https://photos.app.goo.gl/9etPkcZVG42Ngzm29`)

break

case 'filme27':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Bad Boys:* https://photos.app.goo.gl/sVdfEwLKzg4sghxx6`)

break

case 'filme28':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Vingadores:* https://photos.app.goo.gl/uQRWCRbrLc5yPgPi8`)

break

case 'filme29':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Velozes e Furiosos:* https://photos.app.goo.gl/dSJPea6tf5QEZMK77`)

break

case 'filme30':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Batman (1989 - 2016):* https://photos.app.goo.gl/x1ZywBqZFNoijUkA6`)

break

case 'filme31':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *As vantagens de ser invisível:* https://drive.google.com/file/d/12cnRyPwcXDTbbU26MF7wXhz9cnotdEoX/view?usp=drivesdk`)

break

case 'filme32':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Moana:* https://drive.google.com/file/d/1aHVoN-kWxIvdQBi9a6OMSqXws7q674Cr/view?usp=drivesdk`)

break

case 'filme33':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Programação para princesas:* https://drive.google.com/file/d/1aHVoN-kWxIvdQBi9a6OMSqXws7q674Cr/view?usp=drivesdk`)

break

case 'filme34':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *As crônicas de Nárnia:* https://drive.google.com/folderview?id=1QYz_a12LMrs0Trz2RyfcsrkoNYLsjpdg`)

break

case 'filme35':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Culpa é das estrelas:* https://drive.google.com/file/d/1ADMJxVpf0RLTJZBpjj_lb0KRGb_OQHs1/view`)

break

case 'filme36':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Garota infernal:* https://drive.google.com/file/d/1cGSEO0tEPg44Yt1AcVXpNgdzMOXXZ64F/view?usp=drivesdk`)

break

case 'filme37':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Verdade ou Desafio:* https://drive.google.com/file/d/1mzr_E-OmjQpwouBx2oOo3y4qZStxN-2Z/view?usp=drivesdk`)

break

case 'filme38':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Com amor, Simon:* https://drive.google.com/file/d/1mzr_E-OmjQpwouBx2oOo3y4qZStxN-2Z/view?usp=drivesdk`)

break

case 'filme39':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *After 1:* https://drive.google.com/file/d/1YX8pGsFAY1vrKu8rl96VdN8-vhpUQ2mY/view?usp=drivesdk`)

break

case 'filme40':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *A 5 passos de você:* https://drive.google.com/file/d/132_vwYz5zXMQORAhWmTwQHlLZ47Tpu7V/view?usp=drivesdk`)

break

case 'filme41':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Hannah Montana:* https://drive.google.com/file/d/1Fx1Dn-JV7LOsfiBYL8-ihdz4b2fVnNbg/view?usp=drivesdk`)

break

case 'filme42':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Ponte para Terabitia:* https://drive.google.com/file/d/1F0iFKt2xgglz7pldUuMaE5gxLs55Ta7T/view?usp=drivesdk`)

break

case 'filme43':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Sr. & Sra. Smith:* https://drive.google.com/file/d/1bJsB7wjvU7WWuFSJzwcz0VKQ6vz2UMlA/view?usp=drivesdk`)

break

case 'filme44':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Um laço de amor:* https://drive.google.com/file/d/17x2Um_DDg7Px2y1EINwpA8jLdgDx-AeM/view?usp=drivesdk`)

break

case 'filme45':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Transformers:* https://drive.google.com/folderview?id=10QVCb14pAWod2rQ67n1BlLocP71yF8Ez`)

break

case 'filme46':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Oito mulheres e um segredo:* https://drive.google.com/file/d/1jNUcLsJqRNcrYD_pMkrUc066TIEWhFRf/view?usp=drivesdk`)

break

case 'filme47':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *A garota do trem:* https://drive.google.com/file/d/10nc2orAOhI_fLHWLCJfffuFVuUlKo158/view?usp=drivesdk`)

break

case 'filme48':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Nerve:* https://drive.google.com/file/d/1kbS-l4Af_PR_wFmykYAE_pq6qwfORWjD/view?usp=drivesdk`)

break

case 'filme49':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Esquadrão 6:* https://drive.google.com/file/d/13voArwUsQMgC3o7Q0ZIf87MKjQb3laU6/view?usp=drivesdk`)

break

case 'filme50':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

*A chegada:* https://drive.google.com/file/d/17ZTQ4VaUwM_m7immHx4XDWvR_fc1K0Vt/view?usp=drivesdk`)

break

case 'filme51':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Jumanji: Bem vindo a Selva:* https://drive.google.com/file/d/1j5puYj2JzBgDcH0QKIR__UY1o1Zvs022/view?usp=drivesdk`)

break

case 'filme52':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Monte Carlo:* https://drive.google.com/file/d/1GmN34mKHGd5rp82cX3LVv4mAzz1XoVbB/view?usp=drivesdk`)

break

case 'filme53':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Nasce uma estrela:* https://drive.google.com/file/d/1t8ZLbRMDsUhnzGMbjDie-7jTKDNxy7xF/view?usp=drivesdk`)

break

case 'filme54':

await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Mistério no Mediterrâneo:* https://drive.google.com/file/d/1J4JMLzT6qSgYl1nX75RIEPc4DVc7G9FS/view?usp=drivesdk`)

break

case 'filme55':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎥 *Norbit:* https://drive.google.com/file/d/1UkgrI-fM6rOAHmFEaABtJQP_Lx6jantD/view?usp=drivesdk`)
break



case 'app1':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

 📂 *Youtube Premium Tema Dark:* http://www.mediafire.com/file/x98arvls146n5i5/YouTube+Premium+15.43.32.apk/file
`)
break

case 'app2':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *Youtube Premium Tema Black:* http://www.mediafire.com/file/ourocauwy1hc3v1/YouTube+Black.apk/file
`)
break
case 'app3':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *YouCut Pro:* https://www.mediafire.com/file/5y6rp0t6ffgvnpm/YouCut-Pro-1.452.1119-SK_BR_CANAL.apk/file
`)
break
case 'app4':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *PicsArt Premium:* https://www.mediafire.com/file/dd1ej4z78uvdui8/base.apk/file
`)
break
case 'app5':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *Snaptube Premium:* http://www.mediafire.com/file/lfdc3ptkhear0w0/Snaptube_Premium_BY_FlashStudio.apk/file
`)
break
case 'app6':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *KineMaster Pro:* https://www.mediafire.com/file/itxxeuct5efo075/Kinemaster_Premium_Download_2021.apk/file
`)
break
case 'app7':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *Netflix Pirata:* https://apkmstore.blogspot.com/2020/06/download-apk-mediaflix-plus.html?m=1
`)
break
case 'app8':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *PowerDirector PRO:* https://www.mediafire.com/file/1et7hx53dwgjk89/PowerDirector_Premium_v9.2.0_ATUALIZADO_2021_PRO.om.apk/file
`)
break

case 'app9':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *Spotify Premium:* https://www.mediafire.com/file/5ajeu8dysva0pso/SPOTIFY_PREMIUM_100%2525_M%25C3%259ASICA_OFFLINE.apk/file`)
break

case 'app10':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *Remini Pro:* https://techgara.com/download/mod/remini-pro-31633-1357/`)
break

case 'app11':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *Alight Motion:* https://www.mediafire.com/file/k0vgr9dx2dwkrvj/Alight+Motion+(4.0)+Carllos10k.apk/file`)
break

case 'app12':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

📂 *Instagram Pro:* https://www.mediafire.com/file/pyl152gv0wzt6l5/InstaPro_v9.35_Prim%25C3%25A1rio_By.SamMods_.apk/file`)
break

case 'jogo1':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Minecraft:* https://www.mediafire.com/file/w9sms627ql2np6i/Minecraft_1.16.221.01_ByHT.apk/file
`)
break
case 'jogo2':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *DragonBall Z - Dokkan:* https://www.mediafire.com/file/015ibjiljfkv7uo/Dokkan_v4_12_1_MOD.apk/file
`)
break
case 'jogo3':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *GTA SanAndreas:* https://www.mediafire.com/file/ln6r3kx0ie77r9t/GTA_San_Andreas_2021.zip/file
`)
break
case 'jogo4':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *GTA SA - Legendado em Português:* http://www.mediafire.com/file/7op13aup1ll7m9y/GTA_SA_COM_TRADU%25C3%2587%25C3%2583O_PT-BR.zip/file
`)
break
case 'jogo5':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *GTA SA com Mod Cleo:* http://www.mediafire.com/file/d8cfwzctx95x0dx/GTA_SA_v2.00_Mod_Cleo.zip/file
`)
break
case 'jogo6':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *GTA SA Online:* https://www.mediafire.com/file/0xccd5m0zwqstag/GTA_SA_ONLINE_SAMP_ByHT.zip/file
`)
break
case 'gpsamp':
await reply(`Olá ${pushname}, aqui está o seu o grupo, espero que você goste!
🔥 *Grupo Ofc:* https://chat.whatsapp.com/JDEH0eU70z2LLU4FywshzY
`)
break
case 'discord':
await reply(`Olá ${pushname}, aqui está o seu o nosso discord, espero que você goste!
🔥 *Discord Ofc:* https://discord.gg/wwUPDy89
`)
break
case 'jogo7':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *GTA SuperLite + Mod Cleo:* http://www.mediafire.com/file/wdkg8pmndtihil3/GTA_SA_super_lite_mod_cleo_ByHT.zip/file
`)
break
case 'jogo8':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *LastDay on Eart Survival:* https://www.mediafire.com/file/k4pr6awvr5eb1ak/Last%20Day%20on%20Earth%201.17.7-mod.apk/file 
`)
break
case 'jogo9':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Bomber Friends MOD:* https://www.mediafire.com/file/dir8pwrb1mpm57w/Bomber_Friends_v4.10_MOD.apk/file
`)
break
case 'jogo10':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Arcade Hunter:* https://www.mediafire.com/file/ugcdaclnpodtxxs/Arcade_Hunter-Sword%252CGun%252C_and_Magic_1.11.0-mod.apk/file
`)
break
case 'jogo11':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Defesa de Zombie Ocioso:* https://www.mediafire.com/file/8422sjofw1cdnka/Zombie+Idle+Defense+1.5.79.229MOD-t.apk/file
`)
break
case 'jogo12':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Pac-Man:* https://www.mediafire.com/file/gxwy01ni99pcur2/PAC-MAN+9.2.7.10150MOD-t.apk/file
`)
break
case 'jogo13':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Car Driving School Simulator - APK:* https://www.mediafire.com/file/r6aps8mn6wqoabj/Car+Driving+School+Simulator+3.1.0.283MOD-t.apk/file
🎳 _Obrigatório instalar o OBB:_
 https://www.mediafire.com/file/hcsb5tpr7byh8fg/com.boombitgames.DrivingSchoolParking.zip/file
`)
break
case 'jogo14':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Cyber Fighters Premium:* https://www.mediafire.com/file/4tmv2cdahvqamlx/Cyber+Fighters+Premium+1.11.35.68MOD-t.apk/file
`)
break
case 'jogo15':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳️ *Drag Racing:* https://www.mediafire.com/file/g88v399ks1fpnfq/drag-racing-mod_2.0.37.rar/file
`)
break
case 'jogo16':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Mr. Brow:* https://www.mediafire.com/file/i0ii099sejk9fnk/Mr+Bow+4.15.75MOD-t.apk/file
`)
break
case 'jogo17':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Airport City:* https://www.mediafire.com/file/vuupmpp3r03lso0/Airport+City+8.7.18.101418MOD-t.apk/file
`)
break
case 'jogo18':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Crash Bandicoot:* https://www.mediafire.com/file/nyx8rjqn5m51o3r/Crash+Bandicoot+Mobile+v0.7.6242+Mod.apk/file 
`)
break
case 'jogo19':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Real Steel World Robot Boxing (APK+OBB):* https://www.mediafire.com/file/zcnsxb55mldn51e/Real+Steel+World+Robot+Boxing+v54.54.126+Mod.apk/file
`)
break
case 'jogo20':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Anger of Sticker:* https://www.mediafire.com/file/zfmqmszkhbgoem2/anger-of-stick-5-mod_1.1.39.apk/file
`)
break
case 'jogo21':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Angry Birds 2 (APK+OBB)*
https://www.mediafire.com/file/uwnurszwrdbv5ge/angrybirds2-2481.apk/file
`)
break
case 'jogo22':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳️ *Especial Force Group 2 (CS):* https://www.mediafire.com/file/uwf5cq9u8tjg44x/specialforcesgroup2-421.apk/file
`)
break
case 'jogo23':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳️ *Roblox:* https://apkadmin.com/k05ck2q6ioo1/ROBLOX_v2.459.415955_MOD_MENU.apk.html
`)
break
case 'jogo24':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Critical Striker:* https://www.mediafire.com/file/7yqmk1gn4wrieri/CRITICAL_STRIKE.zip/file
`)
break
case 'jogo25':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Dream League Soccer:* http://www.mediafire.com/file/yuw9n5d4phzz5wg/Dream_League_Soccer_2019_v6.13-mod.apk/file
`)
break
case 'jogo26':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Clash of Clans:* http://www.mediafire.com/file/aoaem76tyg0hvfv/Clash_Of_Clans_v13.675.6_MOD.apk/file
`)
break
case 'jogo27':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Criminal Case Paris:* http://www.mediafire.com/fil...e/i5pbV7d7yjbbtly/Criminal%20Case%20Paris%20v2.36.1-mod.apk/file
`)
break

case 'jogo28':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Drift Max World:* https://www.mediafire.com/file/hqui6asekutsocq/DRIFT+MAX+WORLD+DINHEIRO+INFINITO.zip/file`)
break

case 'jogo29':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Downhill Masters:* https://www.mediafire.com/file/9cdgreyc8amkto9/Downhill_Masters_v1.0.59_MOD.apk/file`)
break
case 'jogosamp':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

☕ IP DO SERVIDOR DO MEU CRIADOR: 23.88.73.88:11627

🎳 *SA-MP:* https://play.google.com/store/apps/details?id=ru.unisamp_mobile.launcher`)
break

case 'jogo30':
await reply(`Olá ${pushname}, aqui está o seu pedido, espero que você goste!
🪀 *Número:* @${sender.split("@")[0]}

🎳 *Monopoly:* https://www.mediafire.com/file/q5jfi61xwbqiu2x/Monopoly-v1-7-11-mod.zip/file`)
break

// plaquinhas 

case 'plaq': 
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "🕒")
buffer = await getBuffer(`https://raptibef.sirv.com/images%20(3).jpeg?text.0.text=${q}&text.0.position.gravity=center&text.0.position.x=19%25&text.0.size=45&text.0.color=000000&text.0.opacity=55&text.0.font.family=Crimson%20Text&text.0.font.weight=300&text.0.font.style=italic&text.0.outline.opacity=21`)
sendMsg = miwa.sendMessage(sender, {image: buffer}, {quoted: selokawa}),
reply(`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`)
break

case 'plaq1':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "🕒")
buffer = await getBuffer(`https://raptibef.sirv.com/images%20(1).jpeg?profile=Zanga%202.0&text.0.text=${q}`)
sendMsg = miwa.sendMessage(sender, {image: buffer}, {quoted: selokawa}),
reply(`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`)
break

case 'plaq2':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "🕒")
buffer = await getBuffer(`https://raptibef.sirv.com/images.jpeg?profile=Zanga%203.0&text.0.text=${q}&text.0.outline.blur=63`)
sendMsg = miwa.sendMessage(sender, {image: buffer}, {quoted: selokawa}),
reply(`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`)
break

case 'plaq3':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "🕒")
buffer = await getBuffer(`https://umethroo.sirv.com/Torcedora-da-sele%C3%A7%C3%A3o-brasileira-nua-mostrando-a-bunda-236x300.jpg?text.0.text=${q}&text.0.position.x=-64%25&text.0.position.y=-39%25&text.0.size=25&text.0.color=1b1a1a&text.0.font.family=Architects%20Daughter`) //api
plaq = ` *Plaquinha feita ✓* `
sendMsg = miwa.sendMessage(sender, {image: buffer}, {quoted: selokawa}),
reply(`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`)
break

case 'plaq4':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "🕒")
buffer = await getBuffer(`https://umethroo.sirv.com/peito1.jpg?text.0.text=${q}&text.0.position.x=-4%25&text.0.position.y=-6%25&text.0.size=14&text.0.color=000000&text.0.font.family=Shadows%20Into%20Light&text.0.font.weight=700`)
sendMsg = miwa.sendMessage(sender, {image: buffer}, {quoted: selokawa}),
reply(`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`)
break

case 'plaq5':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "🕒")
buffer = await getBuffer(`https://lerrewor.sirv.com/Teste/images%20(1)%20(6).jpeg?text.0.text=${q}&text.0.position.x=-17%25&text.0.position.y=-20%25&text.0.size=41&text.0.color=000000&text.0.opacity=59&text.0.font.family=PT%20Mono&text.0.outline.blur=10" width="463" height="662" alt="" />`,`https://lerrewor.sirv.com/Teste/images%20(1)%20(12).jpeg?text.0.text=${q}&text.0.position.x=-20%25&text.0.position.y=-35%25&text.0.size=41&text.0.color=000000&text.0.font.family=Playball&text.0.background.opacity=16&text.0.outline.color=ff0000&text.0.outline.blur=24" width="225" height="225" alt="" />`)
sendMsg = miwa.sendMessage(sender, {image: buffer}, {quoted: selokawa}),
reply(`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`)
break

case 'plaq6':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "🕒")
buffer = await getBuffer(`https://lerrewor.sirv.com/Teste/images%20(1)%20(5).jpeg?text.0.text=${q}&text.0.position.x=-45%25&text.0.position.y=-29%25&text.0.size=36&text.0.color=000000&text.0.opacity=65&text.0.font.family=PT%20Sans%20Narrow" width="479" height="640" alt="" />`)
sendMsg = miwa.sendMessage(sender, {image: buffer}, {quoted: selokawa}),
reply(`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`)
break

case 'plaq7':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "🕒")
buffer = await getBuffer(`https://lerrewor.sirv.com/Teste/images%20(1)%20(10).jpeg?text.0.text=${q}&text.0.position.y=-25%25&text.0.size=41&text.0.color=000000&text.0.font.family=Vollkorn&text.0.background.opacity=100" width="193" height="261" alt="" />`)
sendMsg = miwa.sendMessage(sender, {image: buffer}, {quoted: selokawa}),
reply(`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`)
break

case 'plaq8':
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "🕒")
buffer = await getBuffer(`https://lerrewor.sirv.com/Teste/images%20(1)%20(9).jpeg?text.0.text=${q}&text.0.position.x=-49%25&text.0.position.y=-19%25&text.0.size=45&text.0.color=000000&text.0.opacity=97&text.0.font.family=Patrick%20Hand" width="250" height="333" alt="" />`)
sendMsg = miwa.sendMessage(sender, {image: buffer}, {quoted: selokawa}),
reply(`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`)
break

case 'plaq9': 
if(!isVip) return reply(mess.onlypremiumUser())
reagir(from, "🕒")
buffer = await getBuffer(`https://lerrewor.sirv.com/Teste/images%20(1)%20(8).jpeg?text.0.text=${q}&text.0.position.x=-28%25&text.0.position.y=-41%25&text.0.size=41&text.0.color=000000&text.0.opacity=99&text.0.font.family=Signika" width="225" height="225" alt="" />`)
sendMsg = miwa.sendMessage(sender, {image: buffer}, {quoted: selokawa}),
reply(`Eai, ${pushname}, preparado(a)? Enviando agora verifique seu pv... 😈🔥`)
break

// fim

case 'ttp':
if (!q) return reply(`Coloque o texto que você quiser!\n- *Por exemplo:* ${prefix + command} Eu me amo`)
reply(mess.wait())
string = args.join(' ') || 'Texto indefinido'
post = `https://miwa-api.online/api/canvas/ttp?texto=${string}&apikey=`+API_KEY_MIWA
sendStickerFromUrl(from, post, {quoted: selokawa}).catch(e => {
reply(mess.error())  
})
break

case 'attp':
if (!q) return reply(`Coloque o texto que você quiser após o comando, por exemplo: *${prefix + command}* _Eu me amo_`);
reply(mess.wait());
await miwa.sendMessage(from, {sticker: {url: `https://miwa-api.online/api/canvas/attp?texto=${q}&apikey=`+API_KEY_MIWA}}, {quoted: selokawa})
.catch(async(error) => {
return reply(mess.error());
})
break

case 'attp2':
try {
if(!q.trim()) return reply(`Coloque o texto que você quiser após o comando, por exemplo: *${prefix + command}* _Eu me amo_`);
reply(mess.wait());
var Fontes = command === "attp2" ? "Roboto" : "Noto Emoji, Noto Sans Mono"
miwa.sendMessage(from, {sticker: {url: `https://api.bronxyshost.com.br/api-bronxys/attp_edit?texto=${encodeURIComponent(q)}&fonte=${Fontes}&apikey=${API_KEY_BRONXYS}`}}, {quoted: selokawa}).catch(() => {
return reply("Erro..");
})
} catch (e) {
return reply("Erro..");
}
break;

case 'togif': 
if(!isQuotedSticker) return reply('Por favor, atribua uma figurinha animada à mensagem para realizar a conversão para vídeo/gif.');
try {
if((isMedia && !info.message.videoMessage || isQuotedSticker) && !q.length <= 1) {
const { FiguMp4OuGif } = require('./arquivos//funcoes/togif.js');
getBufferWebP = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, "sticker");
fs.writeFileSync("./database/data/media/sticker/convert.webp", getBufferWebP);
outputFile = "./database/data/media/sticker/convert.webp";
convertWebP = await FiguMp4OuGif(outputFile);
await miwa.sendMessage(from, {video: {url: convertWebP}, gifPlayback: true, fileName: 'sticker-sb.gif'}, {quoted: selokawa}).catch(async(error) => {
    await reply(mess.error()); // Notificar ao usuário que ocorreu um erro ao enviar o resultado da conversão do WebP para MP4.
    await DLT_FL(outputFile); // Apagar o arquivo, caso ocorrer um erro na conversão entre eles.
    console.log(error)
});
}
} catch(error) {
    await reply(mess.error()); // Notificar ao usuário que ocorreu um erro ao realizar a conversão do WebP para MP4.
    console.log(error)
};
break

case 'tiktokaudio2': 
if (!args.length) return reply(`${pushname}, adicione um link do TikTok.\n • Exemplo: *${prefix+command} https://vm.tiktok.com/ZMkL1NgUr/*`);
reagir(from, "🎧");
try {
const query = args.join(' ');
const clean = (data) => {
if (!data) return "";
return data.replace(/(<br?\s?\/>)/gi, "\n").replace(/(<([^>]+)>)/gi, "");
};
const tiktokScraper = async (query) => {
let response = await axios.post("https://lovetik.com/api/ajax/search", new URLSearchParams({ query }));
if (response.data.status !== 'ok') throw new Error(response.data.mess);
return {
audioUrl: response.data.links[1]?.a.replace("https", "http")
};
};
const data = await tiktokScraper(query);
await miku.sendMessage(from, {
audio: { url: data.audioUrl },
mimetype: "audio/mpeg",
ptt: false
});
} catch (error) {
console.error('Erro ao obter dados:', error);
reply('Erro ao buscar dados do TikTok: ' + error.message);
}
break

case 'cartao'://jp
    try {
        function getRandomElement(array) {
            return array[Math.floor(Math.random() * array.length)];
        }

        function gerarNumeroCartao() {
            return `${Math.floor(4000 + Math.random() * 1000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`;
        }

        function gerarValidade() {
            const mes = String(Math.floor(1 + Math.random() * 12)).padStart(2, '0');
            const ano = Math.floor(25 + Math.random() * 5); 
            return `${mes}/${ano}`;
        }

        function gerarCVV() {
            return Math.floor(100 + Math.random() * 900);
        }

        const nomes = [
            "Carlos Silva", "Mariana Oliveira", "Bruno Santos", "Ana Souza", "Ricardo Mendes", "Fernanda Costa",
            "Eduardo Lima", "Juliana Rocha", "Felipe Alves", "Camila Martins", "Thiago Pereira", "Vanessa Cardoso",
            "Gabriel Duarte", "Renata Fernandes", "Luciano Azevedo", "Patrícia Ramos", "Rafael Gomes", "Beatriz Monteiro",
            "Anderson Nogueira", "Tatiane Freitas", "Daniel Barbosa", "Larissa Teixeira", "Gustavo Moura", "Simone Cavalcante"
        ];

        const bandeiras = ["💳 Visa", "💳 MasterCard", "💳 American Express", "💳 Elo", "💳 Hipercard", "💳 Discover"];

        const cartaoAleatorio = {
            titular: getRandomElement(nomes),
            numero: gerarNumeroCartao(),
            validade: gerarValidade(),
            cvv: gerarCVV(),
            bandeira: getRandomElement(bandeiras)
        };

        const mensagem = `
💰 *DADOS DE CARTÃO GERADOS* 💰
━━━━━━━━━━━━━━━━━━━━━
👤 *Titular:* ${cartaoAleatorio.titular}
💳 *Número do Cartão:* ${cartaoAleatorio.numero}
📅 *Validade:* ${cartaoAleatorio.validade}
🔒 *CVV:* ${cartaoAleatorio.cvv}
🏦 *Bandeira:* ${cartaoAleatorio.bandeira}
━━━━━━━━━━━━━━━━━━━━━
⚠️ *Uso apenas para fins de teste e desenvolvimento!*
        `;

        reply(mensagem);
    } catch (error) {
        console.error(error);
        reply("❌ *Erro ao gerar os dados do cartão!* ❌");
    }
    break;

case 'senha':
var tamanho = parseInt(q) || 12;
if (tamanho < 6) return reply("A senha deve ter pelo menos 6 caracteres!");
var caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
var senha = Array(tamanho).fill(0).map(() => caracteres[Math.floor(Math.random() * caracteres.length)]).join("");
await reply(`🔐 Sua senha segura: *${senha}*`);
break

case 'cartao'://jp
    try {
        function getRandomElement(array) {
            return array[Math.floor(Math.random() * array.length)];
        }

        function gerarNumeroCartao() {
            return `${Math.floor(4000 + Math.random() * 1000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`;
        }

        function gerarValidade() {
            const mes = String(Math.floor(1 + Math.random() * 12)).padStart(2, '0');
            const ano = Math.floor(25 + Math.random() * 5); 
            return `${mes}/${ano}`;
        }

        function gerarCVV() {
            return Math.floor(100 + Math.random() * 900);
        }

        const nomes = [
            "Carlos Silva", "Mariana Oliveira", "Bruno Santos", "Ana Souza", "Ricardo Mendes", "Fernanda Costa",
            "Eduardo Lima", "Juliana Rocha", "Felipe Alves", "Camila Martins", "Thiago Pereira", "Vanessa Cardoso",
            "Gabriel Duarte", "Renata Fernandes", "Luciano Azevedo", "Patrícia Ramos", "Rafael Gomes", "Beatriz Monteiro",
            "Anderson Nogueira", "Tatiane Freitas", "Daniel Barbosa", "Larissa Teixeira", "Gustavo Moura", "Simone Cavalcante"
        ];

        const bandeiras = ["💳 Visa", "💳 MasterCard", "💳 American Express", "💳 Elo", "💳 Hipercard", "💳 Discover"];

        const cartaoAleatorio = {
            titular: getRandomElement(nomes),
            numero: gerarNumeroCartao(),
            validade: gerarValidade(),
            cvv: gerarCVV(),
            bandeira: getRandomElement(bandeiras)
        };

        const mensagem = `
💰 *DADOS DE CARTÃO GERADOS* 💰
━━━━━━━━━━━━━━━━━━━━━
👤 *Titular:* ${cartaoAleatorio.titular}
💳 *Número do Cartão:* ${cartaoAleatorio.numero}
📅 *Validade:* ${cartaoAleatorio.validade}
🔒 *CVV:* ${cartaoAleatorio.cvv}
🏦 *Bandeira:* ${cartaoAleatorio.bandeira}
━━━━━━━━━━━━━━━━━━━━━
⚠️ *Uso apenas para fins de teste e desenvolvimento!*
        `;

        reply(mensagem);
    } catch (error) {
        console.error(error);
        reply("❌ *Erro ao gerar os dados do cartão!* ❌");
    }
    break;

case 'nome':
case 'nome2':
case 'nome3':
case 'nome4':
case 'tel':
case 'tel2':
case 'telfixo':
case 'cpf':
case 'cpf2':
case 'cpf3':
case 'cpf4':
case 'cpf5':
case 'placa':
case 'placa2':
case 'bin':
case 'site':
case 'ip':
case 'cep':
case 'vizinhos':
case 'cnpj':
case 'score':
case 'titulo':
case 'email':
case 'vacina':
case 'parentes':
case 'rg':
case 'rg2':
case 'senha':
case 'mae':
case 'pai':
case 'chassi':
case 'motor':
case 'beneficios':
case 'impostos':
case 'nascimento':
case 'cns':
case 'cns2':
case 'correios':
case 'dominio': {
if(!isVip) return reply(enviar.msg.premium)
if(!q) return reply(`Retorne após o comando o dado que deseja pesquisar`)
let { key } = await miwa.sendMessage(from, {text: '[⚙️] consultando dados, aguarde um momento❗'}, {quoted: info})//primeira mensagem
await sleep(1000)
try {
consulta = encodeURI(rmLetras(q))
ABC = await fetchJson(`https://miwa-api.online/premium/consultas?tipo=${command}&query=${q}&apikey=${API_KEY_MIWA}`)
if(ABC.resultado == undefined) return await miwa.sendMessage(from, {text: `⚠️ *NÃO ENCONTRADO* ⚠️`, edit: key }, {quoted: info})
kawa = `
==============================
\t\t🔎 *CONSULTA DE ${command.toUpperCase()}* 🔍
==============================

${ABC.resultado}

👤 *for* ${pushname}
\t🤖 *by* ${NomeDoBot}`
await miwa.sendMessage(from, {text: kawa, edit: key }, {quoted: info})
} catch(e) {
console.log(e)
await miwa.sendMessage(from, {text: `📵 Comando usado de forma errada ou possível erro na busca de dados do sistema 🎲`, edit: key }, {quoted: info})
}
}
break

case 'restaurante':
if(!isGroup) return reply(`> `+enviar.msg.grupo)
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
let chanceRefeicao = Math.random();
let pratosPedidos = chanceRefeicao < 0.7 ? 0 : Math.floor(Math.random() * 4) + 2;
let bebidasPedidas = chanceRefeicao < 0.7 ? 0 : Math.floor(Math.random() * 3) + 1;
let sobremesasPedidas = chanceRefeicao < 0.7 ? 0 : Math.floor(Math.random() * 2) + 1;
let resultadoRestaurante = pratosPedidos * 15 + bebidasPedidas * 8 + sobremesasPedidas * 5;
reply(`Aguarde 9 segundos para ver os resultados do restaurante!`);
await delay(9000);
var logoRestaurante = "https://telegra.ph/file/02b276f2ce241b68288b7.jpg";
let mensagemRestaurante = `
  ┏━── *🍽️ Restaurante 🍽️* ─━┓
  │▢ Pratos pedidos: ${pratosPedidos}
  │▢ Bebidas pedidas: ${bebidasPedidas}
  │▢ Sobremesas pedidas: ${sobremesasPedidas}
  │▢ *Resultado do Restaurante: R$${resultadoRestaurante},00*
  ┗━── *🍽️ Restaurante 🍽️* ─━┛
  ${chanceRefeicao < 0.7 ? '[⚠️] Infelizmente, sua refeição não foi tão satisfatória para os miwa.s.' : `[㕚] Isso significa que foi adicionado em sua carteira R$${resultadoRestaurante},00 em coins!`}`;

miwa.sendMessage(from, { image: { url: `${logoRestaurante}` }, caption: mensagemRestaurante }, { quoted: info });
AdicionarSaldo(sender, resultadoRestaurante);
break;

case 'cinema':
if(!isGroup) return reply(`> `+enviar.msg.grupo)
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
let chanceFilme = Math.random();
let bilhetes = chanceFilme < 0.7 ? 0 : Math.floor(Math.random() * 8) + 3;
let pipoca = chanceFilme < 0.7 ? 0 : Math.floor(Math.random() * 5) + 2;
let bebida = chanceFilme < 0.7 ? 0 : Math.floor(Math.random() * 4) + 2;
let resultadoCinema = bilhetes * 10 + pipoca * 5 + bebida * 4;
reply(`Aguarde 9 segundos para ver os resultados do cinema!`);
await delay(9000);
var logoCinema = "https://telegra.ph/file/63b14cfa7078c3b328404.jpg";
let mensagemCinema = `
  ┏━── *🎬 Cinema 🎬* ─━┓
  │▢ Bilhetes adquiridos: ${bilhetes}
  │▢ Pipocas consumidas: ${pipoca}
  │▢ Bebidas consumidas: ${bebida}
  │▢ *Resultado do Cinema: R$${resultadoCinema},00*
  ┗━── *🎬 Cinema 🎬* ─━┛
  ${chanceFilme < 0.7 ? '[⚠️] Infelizmente, suas vendas de bilheteria não foram tão emocionantes.' : `[㕚] Isso significa que foi adicionado em sua carteira R$${resultadoCinema},00 em coins!`}`;
miwa.sendMessage(from, { image: { url: `${logoCinema}` }, caption: mensagemCinema }, { quoted: info });
AdicionarSaldo(sender, resultadoCinema);
break;
// Comando para Chamar Bombeiros
// Comando para Trabalhar como Bombeiro
case 'bombeiros': case 'bombeiro':
if(!isGroup) return reply(`> `+enviar.msg.grupo)
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
let salvamentos = Math.random() < 0.7 ? 0 : Math.floor(Math.random() * 3) + 1; // Máximo de 2 salvamentos
let equipamentosUsados = salvamentos === 0 ? 0 : Math.floor(Math.random() * salvamentos) + 1;
let sucessoSalvamentos = salvamentos > 0 && Math.random() < 0.8;
let acidentesPrevenidos = Math.random() < 0.5 ? 0 : Math.floor(Math.random() * 2) + 1; // Máximo de 1 acidente prevenido
let valorTrabalho = sucessoSalvamentos ? salvamentos * 300 + equipamentosUsados * 150 + acidentesPrevenidos * 200 : 0;
reply(`Aguarde 9 segundos para ver os resultados do trabalho como bombeiro!`);
await delay(9000);
var logoBombeiros = "https://telegra.ph/file/a80fe9a115c97be316f6a.jpg"; // Substitua pelo link da imagem
let mensagemBombeiros = `
  ┏━── *🚒 Trabalho como Bombeiro 🚒* ─━┓
  │▢ Salvamentos realizados: ${salvamentos}
  │▢ Equipamentos usados: ${equipamentosUsados}
  │▢ Acidentes prevenidos: ${acidentesPrevenidos}
  │▢ *Ganho pelo Trabalho: R$${valorTrabalho},00*
  ┗━── *🚒 Trabalho como Bombeiro 🚒* ─━┛
  ${sucessoSalvamentos ? `[㕚] Parabéns! Seu trabalho foi bem-sucedido, e você ganhou R$${valorTrabalho},00 em coins!` : '[⚠️] Infelizmente, você não teve salvamentos bem-sucedidos desta vez.'}`;

miwa.sendMessage(from, { image: { url: `${logoBombeiros}` }, caption: mensagemBombeiros }, { quoted: info });
AdicionarSaldo(sender, valorTrabalho); // Adiciona o ganho ao saldo
break;

case 'criarsite':
if(!isGroup) return reply(`> `+enviar.msg.grupo)
try {
reply(`Enviando...`);
await sleep(100)
miwa.sendMessage(from, { react: { text: `👨🏻‍💻`, key: info.key }})
await sleep(200)
await miwa.sendMessage(from, { react: { text: `💬`, key: info.key }})
await sleep(2150)
miwa.sendMessage(from, { react: { text: `✅`, key: info.key }})
await sleep(100)
let timestamp = speed()
let latensi = speed() - timestamp
uptime = process.uptime()
hora1 = moment.tz('America/Sao_Paulo').format('HH:mm:ss');
data1 = moment.tz("America/Sao_Paulo").format("DD/MM/YY");
menux = criarsite(prefix, pushname, tempo, data1, hora1, sender)
mimis = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'

let bxx = { 
video: {url: (imgdesban)},
caption: menux,
gifPlayback: true,
footer: '',
headerType: 4,
contextInfo: {
externalAdReply: {
title: `𖡜ꦽ̸ོ˚￫ ${tempo} ${pushname}\n𖡜ꦽ̸ོ˚￫ CLIQUE AQUI 🌷`,
body: ``,
mediaType: 1,
renderLargerThumbnail: false,
showAdAttribution: true,
thumbnail: await getBuffer(`${logocapa}`),
body: ``,
sourceUrl: (links) }}
}; 
miwa.sendMessage(from, bxx, [sender], [menc_os2], {quoted: info});
} catch (e) {
reply("ৡৢ͜͡𝔬⃝Ocorreu um Erro ao Executar a Função, Erro: =>"+e);
}
break
  
case 'nivelgado':

const chifre = ["🐄 ultra extreme gado 🐄",
    "🤴 Gado-Master 🤴",
    "👑 Gado-Rei 👑",
    "🐄 Gado 🐄",
    "🤡 Escravo-ceta 🤡",
    "🙇‍♂️ Escravo-ceta Maximo 🙇‍♂️",
    "🦄 Gacorno? 🦄",
    "🔥 Jogador De Forno Livre<3 🔥",
    "🔮 Mestre Do Frifai<3<3 🔮",
    "🐮 Gado-Manso 🐮",
    "🌾 Gado-Conformado 🌾",
    "🐂 Gado-Incubado 🐂",
    "🌟 Gado Deus 🌟",
    "🎩 Mestre dos Gados 🎩",
    "💔 Topa tudo por buceta 💔",
    "🐮 Gado Comum 🐮",
    "🐄 Mini Gadinho 🐄",
    "🌱 Gado Iniciante 🌱",
    "🔰 Gado Basico 🔰",
    "⚙️ Gado Intermediario ⚙️",
    "💎 Gado Avançado 💎",
    "🌈 Gado Profisional 🌈",
    "🔝 Gado Mestre 🔝",
    "🦌 Gado Chifrudo 🦌",
    "🤏 Corno Conformado 🤏",
    "🦌 Corno HiperChifrudo 🦌",
    "👑 Chifrudo Deus 👑",
    "👑 Mestre dos Chifrudos 👑",
    "🌾 Gado Livre 🌾",
    "💖 Gado Encantador 💖",
    "👑 Gado Supremo 👑",
    "🏡 Gado da Fazenda 🏡",
    "💘 Gado do Amor 💘",
    "💑 Gado Romântico 💑",
    "💗 Gado Apaixonado 💗",
    "🌙 Gado Sonhador 🌙",
    "💚 Gado Fiel 💚",
    "🔒 Gado Determinado 🔒",
    "📈 Gado em Ascensão 📈",
    "🧠 Gado Realista 🧠",
    "💓 Gado de Coração 💓",
    "💡 Gado Inspirador 💡",
    "💪 Gado Conquistador 💪",
    "🌟 Gado Confiante 🌟",
    "😄 Gado Irresistível 😄",
    "😍 Gado Encantador 😍",
    "🥰 Gado Carinhoso 🥰",
    "😎 Gado Charmoso 😎",
    "🤣 Gado Divertido 🤣",
    "😂 Gado Engraçado 😂"];
const gado = chifre[Math.floor(Math.random() * chifre.length)]
gadop = `${Math.floor(Math.random() * 100)}`
hisil = `EI CORNINHO MANSO, VC É ${gado} 😅`
reply(hisil)
break;


case 'morte':
case 'previsao':
  try {
    // Send reaction emoji
    await miwa.sendMessage(from, { react: { text: '☠️', key: body.key } });

    // Array of possible ages at death
    const idadesqmrr = [30, 76, 25, 32, 27, 90, 72, 83, 73, 74, 92, 100, 94, 48, 37, 53, 63];
    const idademorte = idadesqmrr[Math.floor(Math.random() * idadesqmrr.length)];

    // Array of possible causes of death
    const causasMorte = [
      "💀 Causa desconhecida",
      "💔 Doença cardíaca",
      "🚗 Acidente de carro",
      "🩸 Câncer",
      "☠️ Envenenamento",
      "🛩️ Queda de avião",
      "🌊 Afogamento",
      "🦈 Ataque de tubarão",
      "🔨 Acidente de trabalho",
      "🔪 Assassinato",
      "🔫 Suicídio",
      "💥 Explosão",
      "🌪️ Desastre natural",
      "💊 Overdose de drogas",
      "🔥 Ferimento fatal",
      "⛵ Acidente de barco",
      "🏍️ Acidente de motocicleta",
      "⚡ Eletrocussão",
      "🔥 Combustão espontânea",
      "🚲 Acidente de bicicleta"
    ];
    const causaMorte = causasMorte[Math.floor(Math.random() * causasMorte.length)];

    // Construct and send the message
    const morte = `Ei, amiguinho ${pushname || 'usuário'}! Segundo os cálculos feitos por Einstein, você vai morrer com ${idademorte} anos. 😱\n\n${causaMorte}!`;
    await reply(morte);
  } catch (error) {
    console.error('Erro ao processar previsão de morte:', error);
    await reply('Ops, algo deu errado ao prever sua morte! 😅 Tente novamente.');
  }
  break;

case 'milk': {

  if (args.length < 1) return reply(`Marque alguém para tomar leite. 🍼`);

  let rate = body.slice(6);
  templateMessage = {
    image: { url: "https://telegra.ph/file/2e327e7eb1415ebe056b1.jpg" },
    quoted: body,
    caption: `
╔━━━━━━🔱━━━━━━━━━━╗	
┃Olá, ${pushname}
┃LHE CONVIDA PRA TOMAR 
┃UM CAFÉ COM LEITE. 🥛💧
╚━━━━━━━━🔱━━━━━━━━╝
`
  };
  miwa.sendMessage(from, templateMessage);
}
break;

case 'gerarnick': case 'fazernick': case 'nick':
try {
 if (!q) return enviar(`Escreva um nome para eu enviar ele com letras modificadas, Exemplo: ${prefix + command} matheuzinho`);

    // Chamada da API para gerar nicks
    ABC = await fetchJson(`https://blacksystemofc.com.br/api/fazernick?nome=${q}&apikey=${API_KEY_BLACK}`);
    AB = `🎗𝐍𝐈𝐂𝐊𝐒 𝐆𝐄𝐑𝐀𝐃𝐎𝐒 𝐂𝐎𝐌 𝐒𝐔𝐂𝐄𝐒𝐒𝐎🎗`;
    caixa = [];

    for (i of ABC) {
        caixa.push({
            title: `⇒ ${i}`,
            description: `Clique para copiar`,
            id: `${i}` // ID para copiar o nick
        });
    }

    // Mensagem interativa com os nicks gerados
    miwa.relayMessage(
        from,
        {
            interactiveMessage: {
                headerType: `IMAGE`,
                body: { text: `Opa mn @${sender.split("@")[0]}! Aqui estão os nicks gerados:` },
                footer: { text: "miwa Domina" },
                contextInfo: { participant: sender, mentionedJid: [sender], quotedMessage: info.message },
                nativeFlowMessage: {
                    buttons: caixa.map(nick => ({
                        name: "cta_copy",
                        buttonParamsJson: JSON.stringify({
                            display_text: nick.title,
                            copy_code: nick.id
                        }),
                    })),
                    messageParamsJson: "",
                },
            },
        },
        {}
    );

} catch (e) {
    console.error(e); // Log do erro
    return reply("Erro ao gerar o nick. Verifique a chave da API ou o nome enviado.");
}
break

case 'gerarnick2':
try {
if(!q.trim()) return reply(`Escreva um texto para eu enviar ele com letras modificadas.\n• *Exemplo:* ${prefix+command} miwa`);
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/gerar_nick?nick=${encodeURI(q)}&apikey=${API_KEY_BRONXYS}`)
AB = `Lista com base no Nick informado, para encontrar melhor fonte para utilizar:\n\n`;
for ( i of ABC) {
AB += `${i}\n\n`;
}
reply(AB);
} catch (e) {
return reply("Erro..");
}
break;

case 'chance':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))  
if(args.length < 1) return reply(`Você precisa digitar da forma correta... Por exemplo: *${prefix}chance* _do jubileu ser gay_`)
await miwa.sendMessage(from, {text: `😵‍💫🤍 - A chance _“${q}”_ é de: *${Math.floor(Math.random() * 100)}%*. Eai, foi o que a probabilidade que esperava jovem?`, mentions: [sender]}, {quoted: selokawa});
break


case 'namorar': case 'namoracomigo':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))  
reagir(from, "❤")
if(!menc_os2) return reply(`Marque um usuário para pedir este em namoro, a mensagem ou o @`)
if(botNumber.includes(menc_os2)) return reply(`Não pode pedir o bot em namoro kkk 😂`)
if(sender.includes(menc_os2)) return reply(`Tu não pode pedir tu msm em namoro kkk 😂`)
if(userEstaNamorando(sender)) {
  mention(`💞 Você já está ${userEstaCasado(sender) ? "casado" : "em um relacionamento sério"} com o/a @${getDBFZuser(sender).usu2}.. 🥰`)
  await sleep(500)
  return miwa.sendMessage(identArroba(getDBFZuser(sender).usu2), {text: `🐂 Aí ${getname(getDBFZuser(sender).usu2)}, tua dupla @${sender.split("@")[0]} tá pedido outra pessoa em namoro ali...`, mentions: [sender]}, {quoted: info})
}
if(userEstaNamorando(menc_os2)) {
  mention(`Cê para lek, O/a @${menc_os2.split("@")[0]} ${userEstaCasado(sender) ? "é casado/a" : "está namorando"} com o/a @${getDBFZuser(menc_os2).usu2}`)
  await sleep(500)
  return miwa.sendMessage(identArroba(getDBFZuser(menc_os2).usu2), {text: `🐂 Aí ${getname(getDBFZuser(menc_os2).usu2)}, tão pedindo a tua dupla @${menc_os2.split("@")[0]} em namoro ali...`, mentions: [menc_os2]}, {quoted: info})
}
deletarAntigoPedidoDeNamoro(sender)
deletarAntigoPedidoDeNamoro(menc_os2)
gerarPedidoDeNamoro(sender, menc_os2, from)
txtnmr = `${tempo_emoji} *${tempo.toUpperCase()}*
⇒ @${menc_os2.split('@')[0]}
  
_${pushname} está te pedindo em namoro... Digite『 s 』caso queira aceitar, ou『 n 』caso queira recusar_ 🥰`
miwa.sendMessage(from, {video: {url: "https://telegra.ph/file/ebd792c1f49a37a9eece6.mp4"}, caption: txtnmr, gifPlayback: true, mentions: [menc_os2]}, {quoted: selokawapaulo})
break

case 'casar': case 'casacomigo':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))  
reagir(from, "💍")
if(!menc_os2) return reply(`Marque um usuário para pedir este em casamento, a mensagem ou o @`)
if(botNumber.includes(menc_os2)) return reply(`Não pode pedir o bot em casamento kkk 😂`)
if(sender.includes(menc_os2)) return reply(`Tu não pode pedir tu msm em casamento kkk 😂`)
if(!userEstaNamorando(sender)) return reply(`Para pedir alguém em casamento, você precisa primeiro estar namorando essa pessoa...`)
if(userEstaCasado(sender)) {
  mention(`💞 Você já está casado/a com o/a @${getDBFZuser(sender).usu2}.. 🥰`)
  await sleep(500)
  return miwa.sendMessage(identArroba(getDBFZuser(sender).usu2), {text: `🐂 Aí ${getname(getDBFZuser(sender).usu2)}, tua dupla @${sender.split("@")[0]} tá pedido outra pessoa em casamento ali...`, mentions: [sender]}, {quoted: info})
}
if(menc_os2 != identArroba(getDBFZuser(sender).usu2)) {
  mention(`Sua dupla é o/a @${getDBFZuser(sender).usu2}... Fica esperto em 🐂`)
  await sleep(500)
  return miwa.sendMessage(identArroba(getDBFZuser(sender).usu2), {text: `🐂 Aí ${getname(getDBFZuser(sender).usu2)}, tua dupla @${sender.split("@")[0]} tá pedido outra pessoa em casamento ali...`, mentions: [sender]}, {quoted: info})
}
if(isWaitUsuFZ_casamento(sender)) return mention(`👻 Você já pediu sua dupla @${getDBFZuser(sender).usu2} em casamento... Aguarde resposta ou use ${prefix}cancelar`)
gerarPedidoDeCasamento(sender, from)
txtcasa = `${tempo_emoji} *${tempo.toUpperCase()}*
⇒ @${menc_os2.split('@')[0]}
  
_${pushname} está te pedindo em casamento... Digite『 s 』caso queira aceitar, ou『 n 』caso queira recusar_ 🫴🏽💍`
miwa.sendMessage(from, {video: {url:" https://telegra.ph/file/0895136acc33944568a84.mp4"}, caption: txtcasa, gifPlayback: true, mentions: [menc_os2]}, {quoted: selokawapaulo})
break

case 'terminar': case 'termino': case 'divorciar': case 'divorcio':
if(Number(args[0]) !== 1) return reply(`Tem crtz disso ${pushname} ? Se estiver mesmo disposto a ${command.startsWith("termi") ? "terminar" : "divorciar"} com sua dupla, use ${prefix+command} 1`)
if(!userEstaNamorando(sender)) return reply(`Você não está se relacionando com ninguém para terminar ou se divorciar...`)
terminarOuDivorciar(sender)
reply(`${command.startsWith("termi") ? "Término" : "Divórcio"} efetuado com sucesso 💔`)
break

case 'cancelar':
if(userPediuAlguemEmNamoro(sender)) {
cancelarPedidoDeNamoro(sender)
} else if(userPediuAlguemEmCasamento(sender)) {
cancelarPedidoDeCasamento(sender)
} else return reply(`Não há pedidos de namoro nem casamento...`)
reply(`👻 O pedido a sua dupla foi cancelado com sucesso...`)
break

case 'minhadupla': case 'dupla':
reagir(from, "❤️‍🩹")
if(!userEstaNamorando(sender)) return reply(`Você não está casado (a) com ninguém... Sinto muito 😕`)
if(isWaitUsuFZ_namoro(sender)) return reply(`A pessoa quem você pediu em namoro não aceitou o pedido ainda... Portanto, não é possível consultar os dados da dupla 😶‍🌫️`)
i = getDBFZuser(sender)
n = i.namoro
c = i.casamento

//============contador de tempo================\\

data_pedido = `📆⃤ Namorando desde ${n.day}/${n.mm}/${n.year}`

if(!userEstaCasado(sender)) {
  tipodecasal = "Namoro"
  tempo_total = "_Namorando a "
  sub = contarDias(sendHours("DD/MM/YYYY")) - contarDias(`${n.day}/${n.mm}/${n.year}`)
  horas = (sub * 24) + (Number(sendHours("HH")) - n.hora)
  if(horas <= 0) {
    sec = "aproximadamente "
    if((Number(sendHours("mm")) - n.minuto) <= 0) {
      sec += Number(sendHours("ss")) - n.segundo
      sec += ` segundo${(Number(sendHours("ss")) - n.segundo) != 1 ? "s" : ""}`
    } else {
      sec += Number(sendHours("mm")) - n.minuto
      sec += ` minuto${(Number(sendHours("mm")) - n.minuto) != 1 ? "s" : ""}`
    }
    tempo_total += sec
  } else if(horas > 0 && horas <= 24) {
    tempo_total += `aproximadamente ${horas} hora${horas != 1 ? "s" : ""}`
  } else tempo_total += converterDias(sub)
  tempo_total += "_\n"
  if(Number(sendHours("DD")) === Number(n.day) && horas > 24) {
    if(Number(sendHours("MM")) === Number(n.mm) && Number(sendHours("YYYY")) !== Number(n.year)) {
      ano = Number(sendHours("YYYY")) - Number(n.year)
      tempo_total = `_Namorando a exatamente ${ano} ano${ano != 1 ? "s" : ""}_`
      tempo_total += "\n\t\t"
      tempo_total += "*_Parabéns_* 💗😍"
    } else {
      mês = ((Number(sendHours("YYYY")) - Number(n.year)) * 12) + (Number(sendHours("MM")) - Number(n.mm))
      tempo_total = `_Namorando a exatamente ${mês} m${mês != 1 ? "eses" : "ês"}_`
      tempo_total += "\n\t\t"
      tempo_total += "*_Parabéns_* 💖✨"
    }
  }
} else {
  tipodecasal = "Casamento"
  tempo_total = "_Casados a "
  sub = contarDias(sendHours("DD/MM/YYYY")) - contarDias(`${c.day}/${c.mm}/${c.year}`)
  horas = (sub * 24) + (Number(sendHours("HH")) - c.hora)
  if(horas <= 0) {
    sec = "aproximadamente "
    if((Number(sendHours("mm")) - c.minuto) <= 0) {
      sec += Number(sendHours("ss")) - c.segundo
      sec += ` segundo${(Number(sendHours("ss")) - c.segundo) != 1 ? "s" : ""}`
    } else {
      sec += Number(sendHours("mm")) - c.minuto
      sec += ` minuto${(Number(sendHours("mm")) - c.minuto) != 1 ? "s" : ""}`
    }
    tempo_total += sec
  } else if(horas > 0 && horas <= 24) {
    tempo_total += `aproximadamente ${horas} hora${horas != 1 ? "s" : ""}`
  } else tempo_total += converterDias(sub)
  tempo_total += "_\n"
  data_pedido += `\n💍⃤ Casados desde ${c.day}/${c.mm}/${c.year}`
  if(Number(sendHours("DD")) === Number(c.day) && horas > 24) {
    if(Number(sendHours("MM")) === Number(c.mm) && Number(sendHours("YYYY")) !== Number(c.year)) {
      ano = Number(sendHours("YYYY")) - Number(c.year)
      tempo_total = `_Casados a exatamente ${ano} ano${ano != 1 ? "s" : ""}_ 🎂`
      tempo_total += "\n\t\t\t\t"
      tempo_total += "*_Feliz aniversário_* 😍💍"
    } else {
      mês = ((Number(sendHours("YYYY")) - Number(c.year)) * 12) + (Number(sendHours("MM")) - Number(c.mm))
      tempo_total = `Casados a exatamente ${mês} m${mês != 1 ? "eses" : "ês"}_ 🎂`
      tempo_total += "\n\t\t\t\t"
      tempo_total += "*_Feliz aniversário_* 💘🛐"
    }
  }
}

//===================fotos=======================\\
db = getDBFZuser(sender)

try { foto1 = (await axios.get(`https://tinyurl.com/api-create.php?url=${(await miwa.profilePictureUrl(`${db.usu1.split("@")[0]}@c.us`, 'image'))}`)).data
} catch(e) { foto1 = semfoto }

try { foto2 = (await axios.get(`https://tinyurl.com/api-create.php?url=${(await miwa.profilePictureUrl(`${db.usu2}@c.us`, 'image'))}`)).data
} catch(e) { foto2 = semfoto }

logocasal = miwasite+`/api/canvas/ship?foto1=${foto1}&foto2=${foto2}&mat=100&fundo=https://telegra.ph/file/070ced9a362da470ae3f9.jpg`

//=========distribuição de informações===========\\

txtcasal = `
💕 ${tipodecasal} entre ↴
『😍』@${db.usu1.split('@')[0]}
ㅤ &
〘❤️‍🩹〙@${db.usu2}
⇒ ${tempo_total}
---------------------------------------------------------
${data_pedido}`
mencionarIMG(txtcasal, logocasal)
break

case 'nazista':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text: `Pesquisando a sua ficha de nazista: *@${sender_ou_n.split("@")[0]}* aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgnazista}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa nazista?\n• Porcentagem de chance de ser uma pessoa nazista: *${random}%.* `, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break 

case 'gay':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text: `Pesquisando a sua ficha de gay: @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
feio = random; boiola = random
if(boiola < 20 ) {var bo = 'hmm... você é hetero...'} else if(boiola == 21 ) {var bo = '+/- boiola'} else if(boiola == 23 ) {var bo = '+/- boiola'} else if(boiola == 24 ) {var bo = '+/- boiola'} else if(boiola == 25 ) {var bo = '+/- boiola'} else if(boiola == 26 ) {var bo = '+/- boiola'} else if(boiola == 27 ) {var bo = '+/- boiola'} else if(boiola == 2 ) {var bo = '+/- boiola'} else if(boiola == 29 ) {var bo = '+/- boiola'} else if(boiola == 30 ) {var bo = '+/- boiola'} else if(boiola == 31 ) {var bo = 'tenho minha desconfiança...'} else if(boiola == 32 ) {var bo = 'tenho minha desconfiança...'} else if(boiola == 33 ) {var bo = 'tenho minha desconfiança...'} else if(boiola == 34 ) {var bo = 'tenho minha desconfiança...'} else if(boiola == 35 ) {var bo = 'tenho minha desconfiança...'} else if(boiola == 36 ) {var bo = 'tenho minha desconfiança...'} else if(boiola == 37 ) {var bo = 'tenho minha desconfiança...'} else if(boiola == 3 ) {var bo = 'tenho minha desconfiança...'} else if(boiola == 39 ) {var bo = 'tenho minha desconfiança...'} else if(boiola == 40 ) {var bo = 'tenho minha desconfiança...'} else if(boiola == 41 ) {var bo = 'você é né?'} else if(boiola == 42 ) {var bo = 'você é né?'} else if(boiola == 43 ) {var bo = 'você é né?'} else if(boiola == 44 ) {var bo = 'você é né?'} else if(boiola == 45 ) {var bo = 'você é né?'} else if(boiola == 46 ) {var bo = 'você é né?'} else if(boiola == 47 ) {var bo = 'você é né?'} else if(boiola == 4 ) {var bo = 'você é né?'} else if(boiola == 49 ) {var bo = 'você é né?'} else if(boiola == 50 ) {var bo = 'você é ou não?'} else if(boiola > 51) {var bo = 'você é gay...'
}
await miwa.sendMessage(from, {image: {url: imggay}, caption: `Qual é a porcentagem de chance do(a) *@${sender_ou_n.split("@")[0]}* ser gay?\n• *${random}% homossexual*, ${bo}`, mentions: [sender_ou_n], thumbnail:null}, {quoted: selokawa})
}, 7000)
break

case 'feio':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text: `Pesquisando a sua ficha de feio: *@${sender_ou_n.split("@")[0]}* aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
feio = random
if(feio < 20 ) {var bo = 'É não é feio'} else if(feio == 21 ) {var bo = '+/- feio'} else if(feio == 23 ) {var bo = '+/- feio'} else if(feio == 24 ) {var bo = '+/- feio'} else if(feio == 25 ) {var bo = '+/- feio'} else if(feio == 26 ) {var bo = '+/- feio'} else if(feio == 27 ) {var bo = '+/- feio'} else if(feio == 2 ) {var bo = '+/- feio'} else if(feio == 29 ) {var bo = '+/- feio'} else if(feio == 30 ) {var bo = '+/- feio'} else if(feio == 31 ) {var bo = 'ainda tá na média'} else if(feio == 32 ) {var bo = 'dá pra pegar umas(ns) novinha(o) ainda'} else if(feio == 33 ) {var bo = 'Da pra pegar umas(ns) novinha(o) ainda'} else if(feio == 34 ) {var bo = 'é fein, mas tem baum coração'} else if(feio == 35 ) {var bo = 'tá na média, mas não deixa de ser feii'} else if(feio == 36 ) {var bo = 'bonitin mas é feio com orgulho'} else if(feio == 37 ) {var bo = 'feio e preguiçoso(a), vai se arrumar praga feia'} else if(feio == 3 ) {var bo = 'tenho '} else if(feio == 39 ) {var bo = 'feio, mas um banho e se arrumar, deve resolver'} else if(feio == 40 ) {var bo = 'fein,  mas não existe gente feia, existe gente que não conhece os produtos jequity'} else if(feio == 41 ) {var bo = 'você é Feio, mas é legal, continue assim'} else if(feio == 42 ) {var bo = 'Nada que uma maquiagem e se arrumar, que não resolva.'} else if(feio == 43 ) {var bo = 'Feio que dói de ver, compra uma máscara que melhora'} else if(feio == 44 ) {var bo = 'Feio mas nada que um saco na cabeça não resolva né!?'} else if(feio == 45 ) {var bo = 'você é feio, mas tem bom gosto'} else if(feio == 46 ) {var bo = 'feio mas tem muitos amigos'} else if(feio == 47 ) {var bo = 'é feio mas tem lábia pra pegar várias novinha'} else if(feio == 4 ) {var bo = 'feio e ainda não sabe se vestir, vixi'} else if(feio == 49 ) {var bo = 'feiooo dms vey.'} else if(feio == 50 ) {var bo = 'você é feio, mas não se encherga.'} else if(feio > 51) {var bo = 'você é feio demais bixo.'}
await miwa.sendMessage(from, {image: {url: imgfeio}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa feia?\n• A porcentagem de chance é *${random}%*, ${bo}`, mentions: [sender_ou_n], thumbnail:null}, {quoted: selokawa})
}, 7000)
break 

case 'corno':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a ficha de corno @${sender_ou_n.split("@")[0]}, aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgcorno}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa chifruda?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'vesgo':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a ficha de vesgo @${sender_ou_n.split("@")[0]}, aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgvesgo}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa vesga?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break 

case 'bebado':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a ficha de bebado(a) @${sender_ou_n.split("@")[0]}, aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgbebado}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa bêbada?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break 

case 'gado':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a ficha de gado @${sender_ou_n.split("@")[0]}, aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imggado}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser um gado?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break 

case 'gostoso':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de gostoso @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imggostoso}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa gostosa?\n• A porcentagem de chance é *${random}%*`, gifPlayback: true, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break 

case 'gostosa':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de gostosa @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imggostosa}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa gostosa?\n• A porcentagem de chance é *${random}%*`, gifPlayback: true, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break 

case 'sigma':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de sigma @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgsigma}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa sigma?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'beta':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de beta @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgbeta}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser um beta?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'hd':
  reagir(from, "✨");

  if ((isMedia && !info.message.videoMessage) || isQuotedImage) {
    const post = isQuotedImage 
      ? JSON.parse(JSON.stringify(info).replace('quotedM', 'm')).message.extendedTextMessage.contextInfo.message.imageMessage 
      : info.message.imageMessage;

    const imagem = await downloadContentFromMessage(post, 'image');
    let base64 = Buffer.from([]);

    // Concatenar os buffers da imagem
    for await (const send of imagem) {
      base64 = Buffer.concat([base64, send]);
    }

    reply(`Alterando a qualidade da foto para *HD*, aguarde um pouco!`);

    try {
      const data = await vyroEngine(base64, "enhance");
      await miwa.sendMessage(from, { image: data }, { quoted: selokawa });
    } catch (error) {
      console.error('Erro ao enviar a imagem:', error);
      return reply(mess.error());
    }
  } else {
    reply('Mencione uma imagem para atribuir o efeito à foto.');
  }
  break;


case 'baiano':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de baiano @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgbaiano}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa baiana?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'ping':
try {
    ppimg2 = (await axios.get(`https://tinyurl.com/api-create.php?url=${(await miwa.profilePictureUrl(`${sender.split('@')[0]}@c.us`, 'image'))}`)).data
} catch (e) {
    ppimg2 = semfoto2
}

    function formatUptime(seconds) {
        const dias = Math.floor(seconds / 86400)
        seconds %= 86400
        const horas = Math.floor(seconds / 3600)
        seconds %= 3600
        const minutos = Math.floor(seconds / 60)
        const segs = Math.floor(seconds % 60)

        let txt = []
        if (dias) txt.push(`${dias}d`)
        if (horas) txt.push(`${horas}h`)
        if (minutos) txt.push(`${minutos}m`)
        if (segs) txt.push(`${segs}s`)
        return txt.join(" ")
    }

    const uptime = formatUptime(process.uptime())

    const os = require("os")
    const totalMem = (os.totalmem() / 1024 / 1024).toFixed(2)
    const freeMem = (os.freemem() / 1024 / 1024).toFixed(2)
    const usedMem = (totalMem - freeMem).toFixed(2)
    const hostInfo = []
    const isTermux = (process.env.HOME && process.env.HOME.includes('com.termux')) || process.env.TERMUX_VERSION
    if (isTermux) {
        hostInfo.push('𝚃𝚎𝚛𝚖𝚞𝚡')
    }
    if (process.env.HEROKU_APP_NAME) {
        hostInfo.push(`https://${process.env.HEROKU_APP_NAME}.herokuapp.com`)
    }
    if (process.env.VERCEL_URL) {
        hostInfo.push(`https://${process.env.VERCEL_URL}`)
    }
    if (process.env.REPLIT_URL) {
        hostInfo.push(`${process.env.REPLIT_URL}`)
    }
    if (!hostInfo.length) {
        hostInfo.push('Local/Servidor')
    }

const host2 = `private`
const hexop = `00eaff`
try {
    await miwa.sendMessage(from, { react: { text: `⚡`, key: info.key } })
r = (Date.now() / 1000) - info.messageTimestamp
ping = r.toFixed(3)
if(ping < 0) stts = `𝚕𝚎𝚗𝚝𝚘`; if(ping >= 0) stts = `𝚜𝚝𝚊𝚟𝚎𝚕`; if(ping >= 1) stts = `𝚋𝚘𝚖`; if(ping >= 3) stts = `𝚛𝚞𝚒𝚖`; if(ping >= 10) stts = `𝚎𝚡𝚝𝚛𝚎𝚖𝚊𝚖𝚎𝚗𝚝𝚎 𝚛𝚞𝚒𝚖`
    const speedConverted2 = (Date.now() / 1000) - info.messageTimestamp;
    let responseTime2 =  (Date.now() / 1000) - info.messageTimestamp
    let uptime2 = process.uptime();
    let currentTime2 = moment.tz('America/Sao_Paulo').format('HH:mm:ss');
    let currentDate2 = moment.tz('America/Sao_Paulo').format('DD/MM/YYYY');
    let systemInfo2 = {
        osType: infoSystem.type(),
        osRelease: infoSystem.release(),
        totalMemory: (infoSystem.totalmem() / Math.pow(1024, 3)).toFixed(2),
        freeMemory: (infoSystem.freemem() / Math.pow(1024, 3)).toFixed(2),
    };

d7s = `*${tempo} ${pushname}💕*

   𝐏𝐈𝐍𝐆 𝐃𝐀 𝐁𝐎𝐓𝐙𝐈𝐍𝐇𝐀
╭━°❄️°✮•| ⪧❄️⊰ |•✮°❄️°━╮
┃╭━━━─────━━━╮
┃┝⋆⃟ۜ❄️ • 𝚍𝚊𝚝𝚊: *${date}*
┃┝⋆⃟ۜ❄️ • 𝚑𝚘𝚛𝚊: *${hora2}*  
┃┝⋆⃟ۜ❄️ • 𝚙𝚛𝚎𝚏𝚒𝚡𝚘:[ ${prefix} ]
┃╰━━━─────━━━╯
╰━°❄️°✮•| ⪧❄️⊰ |•✮°❄️°━╯
╭━°❄️°✮•| ⪧❄️⊰ |•✮°❄️°━╮
┃╭━━━─────━━━╮
┃┝⋆⃟ۜ❄️ • 𝚟𝚎𝚕𝚘𝚌𝚒𝚍𝚊𝚍𝚎: *${responseTime2.toFixed(3)}msl*
┃┝⋆⃟ۜ❄️ • 𝚜𝚝𝚊𝚝𝚞𝚜: *${stts}*
┃┝⋆⃟ۜ❄️ • 𝚑𝚘𝚜𝚙𝚎𝚍𝚊𝚍𝚘: *${hostInfo.map(h => `${h}`).join('\n')}*
┃┝⋆⃟ۜ❄️ • 𝚝𝚎𝚖𝚙𝚘 𝚊𝚝𝚒𝚟𝚘: *${uptime}*
┃╰━━━─────━━━╯
╰━°❄️°✮•| ⪧❄️⊰ |•✮°❄️°━╯
╭━°❄️°✮•| ⪧❄️⊰ |•✮°❄️°━╮
┃╭━━━─────━━━╮
┃┝⋆⃟ۜ❄️ • 𝚃𝚘𝚝𝚊𝚕: *${totalMem}𝙼𝙱*
┃┝⋆⃟ۜ❄️ • 𝚄𝚜𝚊𝚍𝚊: *${usedMem}𝙼𝙱*
┃┝⋆⃟ۜ❄️ • 𝙻𝚒𝚟𝚛𝚎: *${freeMem}𝙼𝙱*
┃╰━━━─────━━━╯
╰━°❄️°✮•| ⪧❄️⊰ |•✮°❄️°━╯`
    await miwa.sendMessage(from, {
        image: { url: `https://Okarun-api.com.br/api/canvas/welcomify/welcome?title=${encodeURI(`MIWA BETA`)}&nome=${encodeURI(`»${responseTime2.toFixed(3)}«`)}&hex=${hexop}&perfil=${ppimg2}&message=${encodeURI(`PING MIWA BETA`)}&fundo=${ftlogo.ftping2}` },
        caption: d7s,
        footer: `> © ${NomeDoBot}`,
        mentions: [sender],
        buttons: [
            { buttonId: `${prefix}criador`, buttonText: { displayText: `「 💧 」𝙲𝚁𝙸𝙰𝙳𝙾𝚁「 💧 」` }, type: 1 },
            { buttonId: `${prefix}reiniciar`, buttonText: { displayText: `「 💧 𝚁𝙴𝙸𝙽𝙸𝙲𝙸𝙰𝚁「 💧 」` }, type: 1 },
            { buttonId: `${prefix}menu`, buttonText: { displayText: `「 💧 」𝙼𝙴𝙽𝚄 𝙻𝙸𝚂𝚃𝙰「 💧 」` }, type: 1 }            
        ],
        viewOnce: true,
        headerType: 6
    }, { quoted: info })
} catch (e) {
    console.log("Erro no ping:", e)
    await miwa.sendMessage(from, { text: "Erro ao enviar o ping: " + e.message })
}
break

case 'ping3': {
  try {
    const timestamp = Date.now();
    const speedConverted = (timestamp - (info.messageTimestamp * 1000)) / 1000;

    const uptimeBot = formatUptime(process.uptime(), true);
    const ramTotal = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);
    const ramFree = (os.freemem() / 1024 / 1024 / 1024).toFixed(2);
    const ramUsed = (ramTotal - ramFree).toFixed(2);
    const ramPercent = ((ramUsed / ramTotal) * 100).toFixed(0);
    const ramBar = '🌸'.repeat(Math.round(ramPercent / 10)).padEnd(10, '🌷');

    let statusEmoji = '💖', statusTexto = 'Fofo Demais~';
    if (speedConverted > 2) statusEmoji = '💗', statusTexto = 'Ainda Cutie';
    if (speedConverted > 5) statusEmoji = '💦', statusTexto = 'Fofura Cansada';
    if (speedConverted > 8) statusEmoji = '😿', statusTexto = 'Botzinho triste...';

    const pingImage = "https://raw.githubusercontent.com/nazuninha/uploads/main/outros/1753509162558_agtwxx.bin";

    const mensagem = `
┏彡💌 𝓟𝓲𝓷𝓰  ~彡┓

💫 𝓢𝓽𝓪𝓽𝓾𝓼: *${statusEmoji} ${statusTexto}*
🌈 𝓟𝓲𝓷𝓰: *${speedConverted.toFixed(2)}s*
⏰ 𝓣𝓮𝓶𝓹𝓸 𝓞𝓷: *${uptimeBot}*
🧁 𝓜𝓮𝓶ó𝓻𝓲𝓪: *${ramUsed}/${ramTotal} GB* (${ramPercent}%)
🎀 RAMzinha: *${ramBar}*

🌸 𝓑𝓸𝓽: ${NomeDoBot}
┗彡ﾟ✿ﾟ〰️〰️〰️ﾟ✿ﾟ彡┛
`.trim();

    await miwa.sendMessage(from, { image: { url: ftlogo.ftping2 }, caption: mensagem }, { quoted: info });

  } catch (e) {
    console.error("Erro no comando ping:", e);
    await reply("❌ Owwnn... algo deu errado com o ping 😿");
  };
  break
  }

case 'baiana':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de baiana @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgbaiana}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa baiana?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break


case 'carioca':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de carioca @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgcarioca}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa carioca?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'louco':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de louco @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imglouco}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa louca?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'louca':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de louca @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imglouca}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa louca?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'safada':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de safada @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgsafada}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa safada?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'safado':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de safado @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgsafado}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma pessoa safada?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'macaco':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de macaco @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgmacaco}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser um macaco?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'macaca':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de macaca @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgmacaca}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma macaca?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'puta':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await miwa.sendMessage(from, {text:`Pesquisando a sua ficha de puta @${sender_ou_n.split("@")[0]} aguarde...`, mentions: [sender_ou_n]}, {quoted: selokawa})
 setTimeout(async() => {
random = `${Math.floor(Math.random() * 110)}`
await miwa.sendMessage(from, {image: {url: imgputa}, caption: `O quanto *@${sender_ou_n.split("@")[0]}* pode ser uma puta?\n• A porcentagem de chance é *${random}%*`, mentions: [sender_ou_n]}, {quoted: selokawa})
}, 7000)
break

case 'morte': case 'death':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
if (args.length == 0) return reply(`Está faltando o nome da pessoa! Por exemplo: ${prefix+command} Victor`)
predea = await axios.get(`https://api.agify.io/?name=${encodeURIComponent(args[0])}`);
if (predea.data.age == null) return reply(`Você inseriu um nome invalido, certifique-se de inserir um sem acentos, emojis, números e outros.`);
await miwa.sendMessage(from, {video: {url: deathcmd}, gifPlayback: true, caption: `Pessoas com este nome citado “${predea.data.name}” tendem a morrer aos ${predea.data.age} anos.`, mentions: [sender]}, {quoted: selokawa});
break				
				
case 'matar': case 'mata':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
if(!menc_os2 || menc_jid2[1]) return reply('marque o alvo que você quer matar, a mensagem ou o @')
miwa.sendMessage(from, {video: {url: matarcmd}, gifPlayback: true, caption: `Você acabou de matar o(a) *@${menc_os2.split('@')[0]}*, seu... 😵‍💫💅🏻`, mentions: [menc_os2]}, {quoted: selokawa})
break 

case 'beijo':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
if(!menc_os2 || menc_jid2[1]) return reply('Marque a pessoa que você quer beijar, a mensagem ou o @');
await miwa.sendMessage(from, {video: {url: beijocmd}, gifPlayback: true, caption: `Você acabou de mandar um beijo gostoso para o(a) *@${menc_os2.split('@')[0]}*!` , mentions: [menc_os2]}, {quoted: selokawa})
break

case 'sexo':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
if(!menc_os2 || menc_jid2[1]) return reply('Marque a pessoa que você quer transar, a mensagem ou o @');
await miwa.sendMessage(from, {video: {url: `https://blackstorage.store/midia/1754972151386.mp4`}, gifPlayback: true, caption: `Você acabou de transar gostoso com *@${menc_os2.split('@')[0]}*!` , mentions: [menc_os2]}, {quoted: selokawa})
break


case 'tapa':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
if(!menc_os2 || menc_jid2[1]) return reply('Marque o alvo que você quer da um tapa, a mensagem ou o @.')
await miwa.sendMessage(from, {video: {url: tapacmd}, gifPlayback: true, caption: `Você acabou de da um tapa na raba da *@${menc_os2.split('@')[0]}*. 😼`, mentions: [menc_os2]}, {quoted: selokawa})
break

case 'chute':
case 'chutar':  
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix));
if(!menc_os2 || menc_jid2[1]) return reply('Marque o alvo que você quer da um chute, a mensagem ou o @')
await miwa.sendMessage(from, {video: {url: chutecmd}, gifPlayback: true, caption: `Você acabou de dar um chute em *@${menc_os2.split('@')[0]}*.`, mentions: [menc_os2]}, {quoted: selokawa})
break 

case 'dogolpe':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
if(!menc_os2 || menc_jid2[1]) return reply('Marque a mensagem com o comando ou marque o @ do usuário..')
randomF = ["em iludir pessoas", "em ferir os sentimentos", "em dar chifre"]
await miwa.sendMessage(from, {text: `🤍☠️ *@${menc_os2.split("@")[0]}* é especialista *${randomF[Math.floor(Math.random() * randomF.length)]}*.`, mentions: [menc_os2]}, {quoted: selokawa})
break

case 'shipo':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModobn) return reply(mess.onlyGroupFun(prefix));
if(!menc_os2) return reply('Marque uma pessoa do grupo para encontrar o par dela.');
await mention(`🤍 Eu shipo *@${groupMembers[Math.floor(Math.random() * groupMembers.length)].id.split('@')[0]} & @${menc_os2.split("@")[0]}* com uma porcentagem de *${Math.floor(Math.random() * 100)+"%"}*.`);
break

case 'casal':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
await reagir(from, "💘");
var m1= groupMembers[Math.floor(Math.random() * groupMembers.length)].id
var m2= groupMembers[Math.floor(Math.random() * groupMembers.length)].id
try {ppimg = await miwa.profilePictureUrl(m1)} catch(erro) {ppimg = 'https://telegra.ph/file/2fbfa46b4ea3baed434d1.jpg'}
try {ppimg2 = await miwa.profilePictureUrl(m2)} catch(erro) {ppimg2 = 'https://telegra.ph/file/2fbfa46b4ea3baed434d1.jpg'}
p1 = await axios.get(`https://tinyurl.com/api-create.php?url=${ppimg}`)
p2 = await axios.get(`https://tinyurl.com/api-create.php?url=${ppimg2}`)
random = Math.floor(Math.random() * 100)
await miwa.sendMessage(from, {image: {url: `https://miwa-api.online/api/canvas/ship?foto1=${p1.data}&foto2=${p2.data}&mat=${random}&fundo=https://telegra.ph/file/b41f8e7f2ca966c8a6667.jpg`}, caption: `❪👩🏼‍❤️‍💋‍👨🏻ꦿฺ - Sinto que esses dois formariam um par perfeito juntos:\n*•〔@${m1.split("@")[0]}〕&〔@${m2.split("@")[0]}〕*\n*•*  Com uma expectativa de sucesso de:*『${random+"%"}』*`, mentions: [m1, m2]}, {quoted: selokawa}).catch((error) => {reply(mess.error())})
break

case 'rankativos': 
case 'rankativo':   
if(!isGroup) return reply(mess.onlyGroup())
var i3 = countMessage.map(i => i.groupId).indexOf(from)
var blue = countMessage[i3].numbers.map(i => i)
blue.sort((a, b) => ((a.figus == undefined ? a.figus = 0 : a.figus + a.messages + a.cmd_messages) < (b.figus == undefined ? b.figus = 0 : b.figus + b.cmd_messages + b.messages)) ? 0 : -1)
menc = [] 
blad = `*🏆 Rank dos mais ativos no grupo:* ${groupName}\n`
for ( i = 0; i < (blue.length < 5 ? blue.length : 5); i++) {
if (i != null) blad += `\n*🏅 ${i + 1}º Lugar:* @${blue[i].id.split('@')[0]}\n• Quantidade de mensagens encaminhadas: *${blue[i].messages}*\n• Quantidade de comandos executados pelo usuário(a): *${blue[i].cmd_messages}*\n• Usuário está conectado em um dispositivo: *${blue[i].aparelho}*\n• Figurinhas encaminhadas pelo usuário(a) no grupo: *${blue[i].figus}*\n`
menc.push(blue[i].id)
}
await mentions(blad, menc, true)
break

case 'rankinativo':
case 'rankinativos':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
await ClearMembersInactive()
bule = []; bule2 = []; mentioned_jid = []
for(cag of countMessage[ind].numbers){
bule2.push(cag.id)
if(cag.messages <= 1){bule.push(cag)}}
bule.sort((a, b) => ((a.messages + a.cmd_messages) < (b.cmd_messages + b.messages)) ? 0 : -1)
boardi = `🗑 *Rank dos mais inativos do grupo:* ${groupName}\n-\n`
if(bule.length == 0) boardi += '❌ Nenhum usuário inativo foi encontrado neste grupo.️'
for ( i = 0; i < (bule.length < 5 ? bule.length : 5); i++) {
if (i != null) boardi += `*🏅 ${i + 1}º Lugar:* @${bule[i].id.split('@')[0]}\n• Quantidade de mensagens enviadas pelo usuário(a): *${bule[i].messages}*\n• Quantidade de comandos executados pelo usuário(a): *${bule[i].cmd_messages}*\n• Figurinhas encaminhadas pelo usuário(a) no grupo: *${bule[i].aparelho}*\n\n`
mentioned_jid.push(bule[i].id)
} 
await mentions(boardi, mentioned_jid, true);
break

case 'checkativo':
if(!isGroup) return reply(mess.onlyGroup())
if(groupIdscount.indexOf(from) < 0) return reply('O bot não tem ainda dados sobre o grupo')
var ind = groupIdscount.indexOf(from)
if(!menc_os2 || menc_jid2[1]) return reply('Marque o @ de quem deseja puxar a atividade / Só pode um por vez..')
if(numbersIds.indexOf(menc_os2) >= 0) {
var indnum = numbersIds.indexOf(menc_os2)
var RSM_CN = countMessage[ind].numbers[indnum]
await mentions(`Consulta individual da atividade do usuário @${menc_os2.split('@')[0]}\n–\n• Quantidade de mensagens enviadas pelo usuário(a): *${RSM_CN.messages}*\n• Quantidade de comandos executados pelo usuário(a): *${RSM_CN.cmd_messages}*\n• Usuário está conectado em um dispositivo: *${RSM_CN.aparelho}*\n• Figurinhas encaminhadas pelo usuário(a) no grupo: *${RSM_CN.figus}*\n–\n〘 *${groupName}* 〙`, [menc_os2], true)
} else {
await mentions(`Não tenho nenhuma informação no grupo sobre o *@${menc_os2.split('@')[0]}*.`, [menc_os2], true)
}
break

case 'vab': case 'vcprefere': case 'voceprefere':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModobn) return reply(mess.onlyGroupFun(prefix));
await reagir(from, '😸'); 
await psycatgames().then(async(array) => {
const { nsfw, questions } = array[Math.floor(Math.random() * array.length)];
const { pergunta1, pergunta2 } = questions[Math.floor(Math.random() * questions.length)];
await sendPoll(miwa, from, "Você prefere...", [pergunta1, pergunta2]);
}).catch(async(error) => {
await replyWithReaction(mess.error(), {react: {text: '😿', key: info.key}});
});
break

case 'eununca':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModobn) return reply(mess.onlyGroupFun(prefix));
await reagir(from, '🤔');
await sendPoll(miwa, from, tools.iNever[Math.floor(Math.random() * tools.iNever.length)], ["Eu nunca", "Eu já"]).catch(async(error) => {
await replyWithReaction(mess.error(), {react: {text: '😭', key: info.key}});
});
break

case 'conselhos': case 'conselho':
await replyWithReaction(advices.commonAdvices[Math.floor(Math.random() * advices.commonAdvices.length)], {react: {text: '😌', key: info.key}}).catch(async(error) => {
await replyWithReaction(mess.error(), {react: {text: '😿', key: info.key}});
});
break
 
case 'cantadas': case 'cantada':
await replyWithReaction(tools.Cantadas[Math.floor(Math.random() * tools.Cantadas.length)], {react: {text: '😼', key: info.key}}).catch(async(error) => {
await replyWithReaction(mess.error(), {react: {text: '😿', key: info.key}});
});
break

case 'fatos': case 'curiosidades':
await replyWithReaction(tools.curiousFacts[Math.floor(Math.random() * tools.curiousFacts.length)], {react: {text: '🙀', key: info.key}}).catch(async(error) => {
 await replyWithReaction(mess.error(), {react: {text: '😿', key: info.key}});
});
break

case 'rankgay': case 'rankgays':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `🏳️‍🌈 *RANK DOS 5 MAIS GAYS DO GRUPO!*\n—\n`
TMGAYS = ["Esse aí gosta de cheirar banana até umas horas kakak", "Gosta de ser dominado e chicoteado.", "Viadinho gente boa, nada contra os veados.","Esse aí roda mais que roda de caminhão.", "Mapoa é você meu amor?", "Esse aí ainda tá no armário, a franga tá presa!", "Profissional na garganta profunda!", "Essa bicha é finíssima!", "Essa aí precisa sair do closet ainda!", "Vixi esse aí e vitaminado!", "Vixi um gay vulgo irene!", "Poc fechosa, amo tu mona!"]
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]} -> ( ${TMGAYS[Math.floor(Math.random() * TMGAYS.length)]} )\n`
}
await mencionarIMG(ABC, rnkgay);
break

case 'rankgado': case 'rankgados':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `🐂 *RANK DOS 5 MAIS GADO DO GRUPO:*\n—\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnkgado);
break

case 'rankcorno': case 'rankcornos':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModobn) return reply(mess.onlyGroupFun(prefix));
ABC = `🐂 *RANK DOS 5 MAIS CORNOS DO GRUPO!*\n—\n`
TMCRN = ["Familiar, leva até chifre com os parentes!", "Masoquista, leva chifre mas não larga a mulher!", "Atéu, leva chifre e não acredita!", "Político, só faz promessa e não cumpre o que fala!", "Esse é que leva chifres, vai embora e volta por causa das crianças.", "Xuxa, o que não larga a mulher por causa dos baixinhos.", "Famoso, aquele que por onde passa é reconhecido como tal.", "Inflação, a cada dia que passa o chifre aumenta."]
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]} -> ( ${TMCRN[Math.floor(Math.random() * TMCRN.length)]} )\n`
}
await mencionarIMG(ABC, rnkcorno);
break

case 'surubao': case 'suruba':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
if (!q) return reply(`Eita, coloque o número de pessoas após o comando.`)
if (Number(q) > 5) return reply("Coloque um número menor, ou seja, abaixo de *5*.")
emojiskk = ["🥵", "😈", "🫣", "😏"];
emojis = emojiskk[Math.floor(Math.random() * emojiskk.length)];
frasekk = [`tá querendo relações sexuais a ${q}, topa?`, `quer que *${q}* pessoas venham de *chicote, algema e corda de alpinista*.`, `quer que ${q} pessoas der tapa na cara, lhe chame de cachorra e fud3r bem gostosinho...`]
context = frasekk[Math.floor(Math.random() * frasekk.length)]  
ABC = `${emojis} @${sender.split('@')[0]} ${context}\n\n`
for (var i = 0; i < q; i++) {
ABC += `@${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mention(ABC);
break

case 'rankgostosos': case 'rankgostoso':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `*RANK DOS 5 MAIS GOSTOSOS DO GRUPO* 😏🔥\n—\n`
TMGSTS = ["Você tá olhando para um semi Deus!", "Mds, me apaixonei! Passa o insta gatinho?", "Ei ei gatinhas, o gostosão do grupo chegou!", "Gostoso? É, pena que é homem galinha!", "Não sei se comparo esse gostoso com o Ares Ridalgo!", "Cruz credo, porque tu tá aqui? Tu é feio desgraça!"]
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]} -> ( ${TMGSTS[Math.floor(Math.random() * TMGSTS.length)]} )\n`
}
await mencionarIMG(ABC, rnkgostoso);
break

case 'rankgostosas': case 'rankgostosa':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `*RANK DAS 5 MAIS GOSTOSAS DO GRUPO* 😏🔥\n—\n`
TMGSTS = ["Calma novinha, assim eu não resisto!!","Mds, me apaixonei no sorriso dessa gata!!","Eita gatinha, Passa o insta quando? rs","Credo, sai daqui dragão!","Ui gata, que rabão ein!!"]
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]} -> ( ${TMGSTS[Math.floor(Math.random() * TMGSTS.length)]} )\n`
}
await mencionarIMG(ABC, rnkgostosa);
break

case 'ranknazista': case 'ranknazistas':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `*💂‍♂RANK DOS 5 MAIS NAZISTAS DO GRUPO 卐🤡*\n—\n`
TMNZTS = ["Soldado nazista, marcha com estilo.‍", "Comandante implacável, lidera com rigor.️", "Nazista estrategista, conquista territórios.️", "Mestre da ordem, disciplina em primeiro lugar.", "Soldado de elite, Nazista hardcore.", "General invencível, domina as batalhas.", "Nazista disciplinado, fiel à causa.", "Líder autoritário, impõe respeito.️", "Soldado feroz, nazismo no coração.", "Mestre da propaganda, convence com palavras.️", "Nazista moderno, tecnologia na guerra.", "Máquina de guerra, implacável e eficiente.️","Comandante supremo, nazismo eterno.", "Soldado leal, marcha em nome da ideologia.", "Nazista clássico, revive o passado.", "General poderoso, Nazista do século XXI.", "Comandante inabalável, Nazista de honra.", "Soldado devoto, nazismo no sangue.", "Mestre da retórica nazista, convence a todos.", "Nazista visionário, futuro sob a suástica."];
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]} -> ( ${TMNZTS[Math.floor(Math.random() * TMNZTS.length)]} )\n`
}
await mencionarIMG(ABC, rnknazista);
break

case 'rankotaku': case 'rankotakus':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModobn) return reply(mess.onlyGroupFun(prefix));
ABC = `*㊙ RANK DOS 5 MAIS OTAKU DO GRUPO ( ˶•̀ _•́ ˶)*\n—\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnkotaku);
break

case 'ranksigma': case 'ranksigmas':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DOS 5 MAIS SIGMAS DO GRUPO 🗿🍷\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnksigma);
break;

case 'rankbeta': case 'rankbetas':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DOS 5 MAIS BETAS DO GRUPO 🫵🏽😂\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnkbeta);
break;

case 'rankbaiano': case 'rankbaianos':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DOS 5 MAIS BAIANOS DO GRUPO 😴💤\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnkbaiano);
break;

case 'rankbaiana': case 'rankbaianas':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DAS 5 MAIS BAIANAS DO GRUPO 😴💤\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnkbaiana);
break;

case 'rankcarioca': case 'rankcariocas':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DOS 5 MAIS CARIOCAS DO GRUPO 🔫🔥\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnkcarioca);
break;

case 'ranklouco': case 'rankloucos':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DOS 5 MAIS LOUCOS DO GRUPO 💀\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnklouco);
break;

case 'ranklouca': case 'rankloucas':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DAS 5 MAIS LOUCAS DO GRUPO 💀\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnklouca);
break;

case 'ranksafada': case 'ranksafadas':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DAS 5 MAIS SAFADAS DO GRUPO 😏🔥\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnksafada);
break;

case 'ranksafado': case 'ranksafados':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DOS 5 MAIS SAFADOS DO GRUPO 🥵🔥\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnksafado);
break;

case 'rankmacaco': case 'rankmacacos':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DOS 5 MAIS MACACOS DO GRUPO 🐒\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnkmacaco);
break;

case 'rankmacaca': case 'rankmacacas':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DAS 5 MAIS MACACAS DO GRUPO 🐒\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnkmacaca);
break;

case 'rankputa': case 'rankputas':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `RANK DAS 5 MAIS PUTAS DO GRUPO 😈🔥\n\n`
for (var i = 0; i < 5; i++) {
ABC += `• ${i+1}° *[${Math.floor(Math.random() * 100)}%]* - @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]}\n`
}
await mencionarIMG(ABC, rnkputa);
break;

case 'rankpau':
if(!isGroup) return reply(mess.onlyGroup())
if(!isModobn) return reply(mess.onlyGroupFun(prefix))
ABC = `*RANK DOS 5 PAU MAIOR DO GRUPO 📏*\n—\n`
TMPAU = ["Pequeno pra cact, se mata maluco", `Pequenininho chega ser até fofo`, `Menor que meu dedo mindinho pequeno demais`, `Até que dá sentir, tá na média`, `Até que é grandinho`, `Grande até!`, `Gigantesco igual meu braço`, `Enorme quase chega no útero`, `Grandão demais em, e uii`, `Vara de pegar manga, grande demais, como sai na rua assim??`, "Que grandão em, nasceu metade animal"]
for (var i = 0; i < 5; i++) {
ABC += `• *${i+1}°* @${somembros[Math.floor(Math.random() * somembros.length)].split("@")[0]} -> ( ${TMPAU[Math.floor(Math.random() * TMPAU.length)]} )\n`
}
await mencionarIMG(ABC, rnkpau);
break

case 'mencionar':
if (!q) return reply(`Você usou o comando de forma incorreta, use a correta: ${prefix}mencionar corno`);
if (!isGroup) return reply(`Esta brincadeira só funciona em grupos.`);
if(!isModobn) return reply(mess.onlyGroupFun(prefix));
await mention(`Estou mencionando o *${q}* do grupo: *@${groupMembers[Math.floor(Math.random() * groupMetadata.participants.length)].id.split('@')[0]}*`);
break

case 'jogodavelha':
if(!isGroup) return reply(mess.onlyGroup());
if(!menc_jid2) return reply("Marque junto com o comando, o @ do usuário que deseja desafiar..");
joguinhodavelhajs.push(sender)
fs.writeFileSync('./database/usuarios/joguinhodavelha.json', JSON.stringify(joguinhodavelhajs))
joguinhodavelhajs2.push(from)
fs.writeFileSync('./database/usuarios/joguinhodavelha2.json', JSON.stringify(joguinhodavelhajs2))
if(fs.existsSync(`./arquivos//tictactoe/db/${from}.json`)) {
const boardnow = setGame(`${from}`);
const matrix = boardnow._matrix;
await mention( `『 *🎮 Ꮐ̸Ꭺ̸Ꮇ̸Ꭼ̸ Ꭰ̸Ꭺ̸ Ꮩ̸Ꭼ̸Ꮮ̸Ꮋ̸Ꭺ̸ 🕹️* 』\n—\n💢 Alguém está jogando o *jogo da velha* no momento! Por favor, aguarde o término da partida para iniciar a próxima.\n—\n• Atualmente está ocorrendo uma disputa entre os jogadores: ''@${boardnow.X} VS @${boardnow.O}'. Quem será que ganha? Tire seus palpites!`)
}
if(argss.length === 1) return reply(`Jogue com alguém, para inicar a partida : ${prefix + command} @membro.`);
const boardnow = setGame(`${from}`);
console.log(colors.cyan(time, "red"), colors.magenta("[ JOGO DA VELHA ]"), colors.white(`Iniciado - Sessão: ${boardnow.session}`));
boardnow.status = false;
boardnow.X = sender.replace("@s.whatsapp.net", "");
boardnow.O = argss[1].replace("@", "");
var blabord = [`${boardnow.X}`, `${boardnow.O}`]
fs.writeFileSync(`./arquivos//tictactoe/db/${from}.json`,
JSON.stringify(boardnow, null, 2)
);
await mentions( `『 *📌 ᎬՏᏢᎬᎡᎪΝᎠϴ ϴ ϴᏢϴΝᎬΝͲᎬ ⚔️* 』\n—\n@${sender.replace("@s.whatsapp.net", "")} está te desafiando para uma partida de jogo da velha...\n[${argss[1]}], use *'S'* para aceitar ou *'N'* para não aceitar...\n—\n• Em caso de problemas, marque algum administrador para resetar o jogo com o comando ${prefix}rv`, [sender, menc_jid], true);
break

case 'resetarvelha':
case 'resetavelha':  
case 'resetarv':
case 'resetav': 
case 'resetvelha':
case 'rv': 
if(!isJoguin && !isGroupAdmins) return reply(`Fale com quem iniciou o jogo, só ele pode resetar, ou então algum admin.`)
if(fs.existsSync("./arquivos//tictactoe/db/" + from + ".json")) {
DLT_FL("./arquivos//tictactoe/db/" + from + ".json");
reply(`Jogo da velha resetado com sucesso nesse grupo!`);
joguinhodavelhajs.splice([])
fs.writeFileSync('./database/usuarios/joguinhodavelha.json', JSON.stringify(joguinhodavelhajs))
joguinhodavelhajs2.splice([])
fs.writeFileSync('./database/usuarios/joguinhodavelha2.json', JSON.stringify(joguinhodavelhajs2))
} else {
reply(`Não a nenhuma sessão em andamento...`);
}
break

case "ppt":
if(args.length < 1) return reply(`Você deve digitar ${prefix}ppt pedra, ${prefix}ppt papel ou ${prefix}ppt tesoura`);
ppt = ["pedra", "papel", "tesoura"];
ppy = ppt[Math.floor(Math.random() * ppt.length)];
ppg = Math.floor(Math.random() * 1) + 10
pptb = ppy
if((pptb == "pedra" && args == "papel") ||
(pptb == "papel" && args == "tesoura") ||
(pptb == "tesoura" && args == "pedra")) {
var vit = "vitoria"
} else if((pptb == "pedra" && args == "tesoura") ||
(pptb == "papel" && args == "pedra") ||
(pptb == "tesoura" && args == "papel")) {
var vit = "derrota"
} else if((pptb == "pedra" && args == "pedra") ||
(pptb == "papel" && args == "papel") ||
(pptb == "tesoura" && args == "tesoura")) {
var vit = "empate"
} else if(vit = "undefined") {
return reply(`Você deve digitar ${prefix}ppt pedra, ${prefix}ppt papel ou ${prefix}ppt tesoura`)
}
if(vit == "vitoria") {var tes = "Vitória do jogador"}
if(vit == "derrota") {var tes = "A vitória é do BOT"} 
if(vit == "empate") {var tes = "O jogo terminou em empate"}
reply(`*${NomeDoBot}* jogou ${pptb}, o jogador jogou: ${args} -> *${tes}*`);
break

case 'icms':
txt = q.replace(" |", "|").replace("| ", "|").replace(" | ", "|");
var [result1, result2] = txt.split("|");
if(!q.includes("|")) return reply(mess.syntaxIcms(prefix));
data = await fetchJson(`https://miwa-api.online/api/outros/icms?valor=${encodeURIComponent(result1)}&ddd=${encodeURIComponent(result2)}&apikey=`+API_KEY_MIWA);
await miwa.sendMessage(from, {text: mess.icmsResult(data)}, {quoted: selokawa}).catch(async(error) => {
return reply(mess.error())
})
break

case 'bot':
soundft = await fetch(qviado).then(v => v.buffer());
await miwa.sendMessage(from, {audio: soundft, mimetype: 'audio/mpeg', ptt: true}, {quoted: selokawa});
break

case 'videocontrario':
case 'reversevid':
if((isMedia && info.message.videoMessage || !isQuotedImage) && !q.length <= 1) { 
reply(mess.wait())
encmedia = isQuotedVideo ? info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage : info.message.videoMessage
rane = getRandom('.'+await getExtension(encmedia.mimetype))
buffimg = await getFileBuffer(encmedia, 'video')
fs.writeFileSync(rane, buffimg)
media = rane
ran = getRandom('.mp4')
exec(`ffmpeg -i ${media} -vf reverse -af areverse ${ran}`, async(err) => {
await DLT_FL(media)
if(err) return reply(`Err: ${err}`)
buffer453 = fs.readFileSync(ran)
await miwa.sendMessage(from, {video: buffer453, mimetype: 'video/mp4'}, {quoted: selokawa})
DLT_FL(ran)
})
} else {
reply("Marque um vídeo..")
}
break 

case 'videolento':
case 'slowvid':  
if((isMedia && info.message.videoMessage || !isQuotedImage) && !q.length <= 1) {
reply(mess.wait()) 
encmedia = isQuotedVideo ? info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage : info.message.videoMessage
rane = getRandom('.'+await getExtension(encmedia.mimetype))
buffimg = await getFileBuffer(encmedia, 'video')
fs.writeFileSync(rane, buffimg)
media = rane
ran = getRandom('.mp4')
exec(`ffmpeg -i ${media} -filter_complex "[0:v]setpts=2*PTS[v];[0:a]atempo=0.5[a]" -map "[v]" -map "[a]" ${ran}`, async(err) => {
await DLT_FL(media)
if(err) return reply(`Error: ${err}`)
buffer453 = fs.readFileSync(ran)
await miwa.sendMessage(from, {video: buffer453, mimetype: 'video/mp4'}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque um vídeo..")
}
break

case 'videorapido':
case 'fastvid':  
if((isMedia && info.message.videoMessage || !isQuotedImage) && !q.length <= 1) {
reply(mess.wait())
encmedia = isQuotedVideo ? info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage : info.message.videoMessage
rane = getRandom('.'+await getExtension(encmedia.mimetype))
buffimg = await getFileBuffer(encmedia, 'video')
fs.writeFileSync(rane, buffimg)
media = rane
ran = getRandom('.mp4')
exec(`ffmpeg -i ${media} -filter_complex "[0:v]setpts=0.5*PTS[v];[0:a]atempo=2[a]" -map "[v]" -map "[a]" ${ran}`, async(err) => {
await DLT_FL(media)
if(err) return reply(`Err: ${err}`)
buffer453 = fs.readFileSync(ran)
await miwa.sendMessage(from, {video: buffer453, mimetype: 'video/mp4'}, {quoted: selokawa })
await DLT_FL(ran)
})	
} else {
reply("Marque o vídeo..")
}
break

case 'grave2':
if((isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)) {
reply(mess.wait())
muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage
rane = getRandom('.'+await getExtension(muk.mimetype))
buffimg = await getFileBuffer(muk, 'audio')
fs.writeFileSync(rane, buffimg)
gem = rane
ran = getRandom('.mp3')
exec(`ffmpeg -i ${gem} -filter:a "atempo=1.6,asetrate=22100" ${ran}`, async(err, stderr, stdout) => {
await DLT_FL(gem)
if(err) return reply('Ocorreu um erro ao adicionar o *efeito sonoro* no áudio.')
hah = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: hah, mimetype: 'audio/mpeg', ptt:true}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o áudio..")
}
break

case 'grave':
if((isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)) {
reply(mess.wait())
muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage
rane = getRandom('.'+await getExtension(muk.mimetype))
buffimg = await getFileBuffer(muk, 'audio')
fs.writeFileSync(rane, buffimg)
gem = rane
ran = getRandom('.mp3')
exec(`ffmpeg -i ${gem} -filter:a "atempo=0.9,asetrate=44100" ${ran}`, async(err, stderr, stdout) => {
await DLT_FL(gem)
if(err) return reply('Ocorreu um erro ao adicionar o *efeito sonoro* no áudio.')
hah = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: hah, mimetype: 'audio/mpeg', ptt:true}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o áudio..");
}
break

case 'adolesc':
case 'vozmenino':  
if((isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)) {
reply(mess.wait())
muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage
rane = getRandom('.'+await getExtension(muk.mimetype))
buffimg = await getFileBuffer(muk, 'audio')
fs.writeFileSync(rane, buffimg)
gem = rane
ran = getRandom('.mp3')
exec(`ffmpeg -i ${gem} -filter:a atempo=1.06,asetrate=44100*1.25 ${ran}`, async(err, stderr, stdout) => {
await DLT_FL(gem)
if(err) return reply('Ocorreu um erro ao adicionar o *efeito sonoro* no áudio.');
hah = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: hah, mimetype: 'audio/mpeg', ptt:true}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o áudio..")
}
break  

case 'tomp3':
if((isMedia && !info.message.imageMessage || isQuotedVideo)) {
post = isQuotedImage ? JSON.parse(JSON.stringify(info).replace('quotedM','m')).message.extendedTextMessage.contextInfo.message.imageMessage : info.message.videoMessage
reply(mess.wait())
encmedia = isQuotedVideo ? info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage : info.message.videoMessage
rane = getRandom('.'+await getExtension(encmedia.mimetype))
buffimg = await getFileBuffer(encmedia, 'video')
fs.writeFileSync(rane, buffimg)
media = rane 
ran = getRandom('.mp4')
exec(`ffmpeg -i ${media} ${ran}`, async(err) => { 
await DLT_FL(media)
if(err) return reply('Ocorreu uma falha ao fazer a conversão do vídeo para mp3.')
buffer = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: buffer, mimetype: 'audio/mpeg'}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o vídeo para transformar em áudio por favor...")
}
break

case 'bass3':
if((isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)) {
reply(mess.wait())
muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage
rane = getRandom('.'+await getExtension(muk.mimetype))
buffimg = await getFileBuffer(muk, 'audio')
fs.writeFileSync(rane, buffimg)
gem = rane
ran = getRandom('.mp3')
exec(`ffmpeg -i ${gem} -af equalizer=f=20:width_type=o:width=2:g=15 ${ran}`, async(err, stderr, stdout) => {
await DLT_FL(gem)
if(err) return reply('Ocorreu um erro ao adicionar o *efeito sonoro* no áudio.')
hah = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: hah, mimetype: 'audio/mpeg', ptt:true}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o áudio..")
}
break

case 'bass': 
if((isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)) {
reply(mess.wait())
muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage
rane = getRandom('.'+await getExtension(muk.mimetype))
buffimg = await getFileBuffer(muk, 'audio')
fs.writeFileSync(rane, buffimg)
gem = rane
ran = getRandom('.mp3')
exec(`ffmpeg -i ${gem} -af equalizer=f=20:width_type=o:width=2:g=15 ${ran}`, async(err, stderr, stdout) => {
await DLT_FL(gem)
if(err) return reply('Ocorreu um erro ao adicionar o *efeito sonoro* no áudio.')
hah = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: hah, mimetype: 'audio/mpeg', ptt:true}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o áudio...")
}
break

case 'bass2': 
if((isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)) {
reply(mess.wait())
muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage
rane = getRandom('.'+await getExtension(muk.mimetype))
buffimg = await getFileBuffer(muk, 'audio')
fs.writeFileSync(rane, buffimg)
gem = rane
ran = getRandom('.mp3')
exec(`ffmpeg -i ${gem} -af equalizer=f=94:width_type=o:width=2:g=30 ${ran}`, async(err, stderr, stdout) => {
await DLT_FL(gem)
if(err) return reply('Ocorreu um erro ao adicionar o *efeito sonoro* no áudio.')
hah = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: hah, mimetype: 'audio/mpeg', ptt:true}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o áudio..")
}
break

case 'estourar': 
if((isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)) {
reply(mess.wait());
muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage
rane = getRandom('.'+await getExtension(muk.mimetype))
buffimg = await getFileBuffer(muk, 'audio')
fs.writeFileSync(rane, buffimg)
gem = rane
ran = getRandom('.mp3')
exec(`ffmpeg -i ${gem} -af equalizer=f=90:width_type=o:width=2:g=30 ${ran}`, async(err, stderr, stdout) => {
await DLT_FL(gem)
if(err) return reply('Ocorreu um erro ao adicionar o *efeito sonoro* no áudio.')
hah = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: hah, mimetype: 'audio/mpeg', ptt:true}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o áudio..")
}
break

case 'fast':
case 'audiorapido':  
if((isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)) {
reply(mess.wait())
muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage
rane = getRandom('.'+await getExtension(muk.mimetype))
buffimg = await getFileBuffer(muk, 'audio')
fs.writeFileSync(rane, buffimg)
gem = rane
ran = getRandom('.mp3')
exec(`ffmpeg -i ${gem} -filter:a "atempo=0.9,asetrate=95100" ${ran}`, async(err, stderr, stdout) => {
await DLT_FL(gem)
if(err) return reply('Ocorreu um erro ao adicionar o *efeito sonoro* no áudio.')
hah = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: hah, mimetype: 'audio/mpeg', ptt:true}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o áudio...");
}
break

case 'esquilo':
if((isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)) {
reply(mess.wait())
muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage
rane = getRandom('.'+await getExtension(muk.mimetype))
buffimg = await getFileBuffer(muk, 'audio')
fs.writeFileSync(rane, buffimg)
gem = rane
ran = getRandom('.mp3')
exec(`ffmpeg -i ${gem} -filter:a "atempo=0.7,asetrate=65100" ${ran}`, async(err, stderr, stdout) => {
DLT_FL(gem)
if(err) return reply('Ocorreu um erro ao adicionar o *efeito sonoro* no áudio.')
hah = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: hah, mimetype: 'audio/mpeg', ptt:true}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o áudio...");
}
break

case 'donate':
case 'doar':
case 'apoiar':
if(!q || isNaN(q) || Number(q) <= 0) return reply(`Quer doar e ajudar meu dono? 😍
Retorne após o comando o valor que você deseja doar para o meu dono, ex: ${prefix+command} ${(alerandom(9) + 1) * 5}`)
nmr = Number(q)
if(isGroup) reply(`Vem PV 🥰`)
await sleep(1000)
criarPagamentoPix(sender, {text: `Equipe miwa.system agradece 💞`, footer: `miwa.sYSTEM OFC`, pix: nmr, chave: `Apolloturbo42@gmail.com`, type: `email`}, miwa)
break

case 'pix2':
setTimeout(() => {reagir(from, "🥹")}, 300)
sendButton(from, {image: {url: `${ftlogo.ftmenu2}`}, caption: `*Caso queira ajudar meu mestre com qualquer quantia... Aqui está o pix dele:* 🙇🏻‍♂️

*Chave ↴*`}, miwa, sender, [{type: `copy_text`, text: `CHAVE ALEATÓRIO`, url: `6ff13aa7-0ee8-4151-95a4-00a24f513b88`}], selo)
break

case 'audiolento': 
case 'slow':
if((isMedia && !info.message.imageMessage && !info.message.videoMessage || isQuotedAudio)) {
reply(mess.wait());
muk = isQuotedAudio ? info.message.extendedTextMessage.contextInfo.quotedMessage.audioMessage : info.message.audioMessage
rane = getRandom('.'+await getExtension(muk.mimetype))
buffimg = await getFileBuffer(muk, 'audio')
fs.writeFileSync(rane, buffimg)
gem = rane
ran = getRandom('.mp3')
exec(`ffmpeg -i ${gem} -filter:a "atempo=0.9,asetrate=44100" ${ran}`, async(err, stderr, stdout) => {
DLT_FL(gem)
if(err) return reply('Ocorreu um erro ao adicionar o *efeito sonoro* no áudio.');
hah = fs.readFileSync(ran)
await miwa.sendMessage(from, {audio: hah, mimetype: 'audio/mpeg', ptt:true}, {quoted: selokawa})
await DLT_FL(ran)
})
} else {
reply("Marque o áudio..")
}
break

/// LOGOS EPHOTO:
case 'angelwing':  case 'hackneon': case 'fpsmascote': 
case 'equipemascote': case 'txtquadrinhos': case 'ffavatar':
case 'mascotegame': case 'angelglx': case 'gizquadro': 
case 'wingeffect': case 'blackpink': case 'metalgold':
case 'girlmascote': case 'logogame':
try {
if(!q.trim()) return reply(`Digite algo, Exemplo: ${prefix+command} Yuri`);  
reply("▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─");
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/logos_EPH?texto=${q}&category=${command}&apikey=${API_KEY_BRONXYS}`);
miwa.sendMessage(from, {image: {url: ABC.resultado}}, {quoted: info}).catch(() => {
return reply("Erro..")
})
} catch (e) {
return reply("Erro...");
}
break;

case 'shadow': case 'metalgold': case 'cup': case 'txtborboleta':
case 'cemiterio': case 'efeitoneon': case 'harryp':
case 'lobometal': case 'neon2': case 'madeira': case 'lovemsg3':
case 'coffecup': case 'coffecup2': case 'florwooden':
case 'narutologo': case 'fire': case 'romantic': case 'smoke':  
case 'papel': case 'lovemsg': case 'lovemsg2':
try {
if(!q.trim()) return reply(`Digite algo, Exemplo: ${prefix+command} Yuri`);  
reply("▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─");
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/logos_PHT?texto=${q}&category=${command}&apikey=${API_KEY_BRONXYS}`);
miwa.sendMessage(from, {image: {url: ABC.resultado.imageUrl}}, {quoted: info}).catch(() => {
return reply("Erro..")
})
} catch (e) {
return reply("Erro...");
}
break;

case 'fiction': case '3dstone': case 'areia': case 'style': 
case 'blood': case 'pink': case 'cattxt': case 'neondevil':
case 'carbon': case 'metalfire': case 'thunder': case 'vidro': 
case 'jokerlogo': case 'transformer': case 'demonfire':
case 'jeans': case 'metalblue': case 'natal': case 'ossos':
case 'asfalto': case 'break': case 'glitch2': case 'colaq':
case 'neon3': case 'nuvem': case 'horror': case 'matrix':
case 'berry': case 'luxury': case 'lava': case 'thunderv2':
case 'neongreen': case 'neve': case 'neon': case 'neon1':  
case 'neon3d': case 'gelo': case 'neon3': case '3dgold':
case 'lapis': case 'toxic': case 'demongreen': case 'rainbow':
case 'halloween':
try {
if(!q.trim()) return reply(`Digite algo, Exemplo: ${prefix+command} Yuri`);  
reply("▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─");
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/logos?texto=${q}&category=${command}&apikey=${API_KEY_BRONXYS}`);
bufferImg(ABC.resultado);
} catch (e) {
return reply("Erro...");
}
break;

case 'marvel': case 'pornhub': case 'space': case 'stone': case 'steel': case 'grafity': case 'glitch3': case 'america':
try {
var [DG, DG2] = q.split("|")
if(!q.includes("|")) return reply(`Exemplo: ${prefix+command} Yuri|Modz`)
reply("▧⃯⃟𝙶𝚎𝚛𝚊𝚗𝚍𝚘 𝚂𝚞𝚊 𝙻𝚘𝚐𝚘ฺ͘.•🛸 ݈݇─");
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/logos_2?texto=${DG}&texto2=${DG2}&category=${command}&apikey=${API_KEY_BRONXYS}`);
bufferImg(ABC.resultado);
} catch (e) {
return reply("Erro...");
}
break;

    ////////////////FIGURINHAS///////////////////////////////////
//------------------------------------------------------------------------------------------------------
case 'st':
case 'stk':
case 's':
setTimeout(() => {reagir(from, "✅")}, 300)
//By: 𖧄 KAWAKI MOD DOMINA 𖧄
var RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
var boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage
var boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage
if(boij2){
var pack = permuteFigPackName(`❪👤𝚄𝚜𝚞á𝚛𝚒𝚘 (𝚊)ฺ࣭࣪͘ꕸ▸
❪🤖𝙱𝚘𝚝ฺ࣭࣪͘ꕸ▸
❪👑𝙳𝚘𝚗𝚘ฺ࣭࣪͘ꕸ▸
❪🌐𝚂𝚒𝚝𝚎ฺ࣭࣪͘ꕸ▸`)
var author2 = permuteFigAuthorName(`${pushname}
${NomeDoBot}
${ownerName}
${miwasite}`)
reply(`❪∘̥⃟⸽⃟𝙲𝚘𝚗𝚟𝚎𝚛𝚝𝚎𝚗𝚍𝚘 𝙴𝚖 𝙵𝚒𝚐𝚞𝚛𝚒𝚗𝚑𝚊∘̥⃟৴▸`)
owgi = await getFileBuffer(boij2, 'image')
let encmediaa = await sendImageAsSticker2(miwa, from, owgi, info, { packname:pack, author:author2})
await DLT_FL(encmediaa)
} else if(boij && boij.seconds < 11){
var pack = permuteFigPackName(`❪👤𝚄𝚜𝚞á𝚛𝚒𝚘 (𝚊)ฺ࣭࣪͘ꕸ▸
❪🤖𝙱𝚘𝚝ฺ࣭࣪͘ꕸ▸
❪👑𝙳𝚘𝚗𝚘ฺ࣭࣪͘ꕸ▸
❪🌐𝚂𝚒𝚝𝚎ฺ࣭࣪͘ꕸ▸`)
var author2 = permuteFigAuthorName(`${pushname}
${NomeDoBot}
${ownerName}
${miwasite}`)
reply(`❪∘̥⃟⸽⃟𝙲𝚘𝚗𝚟𝚎𝚛𝚝𝚎𝚗𝚍𝚘 𝙴𝚖 𝙵𝚒𝚐𝚞𝚛𝚒𝚗𝚑𝚊∘̥⃟৴▸`)
owgi = await getFileBuffer(boij, 'video')
let encmedia = await sendVideoAsSticker2(miwa, from, owgi, info, { packname:pack, author:author2})
await DLT_FL(encmedia)
} else {
return reply(`Marque uma imagem ou vídeo de até 10 segundos com o comando ${prefix+command}`)
}
break
    
case 'perfil':
await reagir(from, "👑");
try {
ppimg = await miwa.profilePictureUrl(`${sender.split('@')[0]}@c.us`, 'image');
 } catch {
ppimg = 'https://i0.wp.com/www.gambarunik.id/wp-content/uploads/2019/06/Top-Gambar-Foto-Profil-Kosong-Lucu-Tergokil-.jpg';
 }
const randomPercentage = () => `${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}`;
 const randomProgramPrice = () => Math.ceil(Math.random() * 10000);
const bio = await miwa.fetchStatus(sender);
const bioo = bio.status || "Sem bio disponível";
const programa2 = randomProgramPrice();
const dptr = `
*💫SEU PERFIL💫* 
╭──────────
│• *👤NOME* 💬: ${pushname}
│• *📝BIO* 📄: ${bioo}
╰───────────

╭──────────
│• *😏GADISSE*: ${randomPercentage()}%
│• *😈PUTARIA*: ${randomPercentage()}%
│• *😋GOSTOSURA* : ${randomPercentage()}%
│• *🧠INTELIGÊNCIA* : ${randomPercentage()}%
│• *👾ESTRANHO (A)* : ${randomPercentage()}%
│• *💄GAYZIN(A)* : ${randomPercentage()}%
│• *💪FORÇA* : ${randomPercentage()}%
│• *🔋BROXA* : ${randomPercentage()}%
│• *💫AMIZADE* : ${randomPercentage()}%
│• *😼TRANSARINO(A)* : ${randomPercentage()}%
│• *🤡OTARIO(A)* : ${randomPercentage()}%
│• *🤵👰CASAR* : ${randomPercentage()}%
│• *💰PROGRAMA* : R$${programa2}
╰───────────
${!isGroup ? `*👤Privado:* ${pushname}` : `*👥Grupo:* ${groupName}`}
📅 *DATA*: ${date} ⏰ *HORA*: ${hora}`;
const daftarimg = await getBuffer(ppimg);
await miwa.sendMessage(from, { image: daftarimg, caption: dptr }, { quoted: info });
miwa.sendMessage(from, {audio: {url:'./database/audio/criatura.mp3'}, mimetype: 'audio/mp3', ptt:true}, {quoted: info})
break;

case 'convite':
if(!budy.includes("chat.whatsapp.com")) return reply("Cadê o link do grupo que você deseja que eu entre?")  
cnvt = args.join(" ")
reply(`O convite para o bot entrar em seu grupo, foi enviado, espere o dono aceitar..`)
await miwa.sendMessage(nmrdn, {text: mess.groupInvitation(sender, cnvt, prefix)}, {quoted: selokawa})
break

case 'recusar':
if(!SoDono) return reply(mess.onlyOwner());
await miwa.sendMessage(`${q}@s.whatsapp.net`, {text: `Olá amigo(a), sinto muito dizer, mas seu convite foi recusado.`}, {quoted: selokawa});
break

case 'join': case 'entrar':
if(!SoDono) return reply(mess.onlyOwner())
string = args.join(' ')
if(!string) return reply('Insira um link de convite ao lado do comando.')
if(string.includes('chat.whatsapp.com/') || reply('Ops, verifique o link que você inseriu.') ) {
link = string.split('app.com/')[1]
try {
miwa.groupAcceptInvite(`${link}`)
} catch(erro) {
if(String(erro).includes('resource-limit') ) {
reply('O grupo já está com o alcance de 257 membros.')
}
if(String(erro).includes('not-authorized') ) {
reply('Não foi possível entrar no grupo.\nMotivo: Banimento.')
}
}
}
break

case 'sip': case 'ip': 
if (!q) return reply(`Informe o ip que você deseja! *Exemplo:* ${prefix+command} 8.8.8.8`)
try {
ip = await axios.get(`https://ipwhois.app/json/${encodeURIComponent(q)}`);
await miwa.sendMessage(from, {image: {url: `https://maps.googleapis.com/maps/api/streetview?size=1400x1400&location=${ip.data.latitude},%20${ip.data.longitude}&sensor=false&key=AIzaSyB41DRUbKWJHPxaFjMAwdrzWzbVKartNGg`}, caption: mess.searchIpAdress(ip)}, {quoted: selokawa});
await miwa.sendMessage(from, {location: {degreesLatitude: ip.data.latitude,degreesLongitude: ip.data.longitude, addrees: ''}}, {quoted: selokawa});
} catch(error) {
reply(mess.error())
}
break

case 'cep': case 'scep': 
if (!q) return reply(`Cadê o cep?`)
try {
res = await fetchJson(`https://miwa-api.online/api/outros/cep?code=${q}&apikey=`+API_KEY_MIWA)
await reply(mess.searchCep(res))
} catch(error) {
await reply(mess.error())
}
break

case 'cassino': case 'slot':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`)
if(RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS].chances.cassino > 4) return reply(`Volte amanhã! Você consumiu todas suas 5 chances do dia no cassino.`);
if(RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS].coins < 29) return reply('Saldo insuficiente! Para usar os comandos de Coins, você deve ter pelo menos 30 N-Coins em sua carteira.');
!RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS] ? RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS].chances.cassino = 1 : RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS].chances.cassino += 1;
CoinsUpdate(RG_SCOINS);
var getResultSlot = ["🍓", "🍒", "🍎", "🍉"];
V_ = [0, 1, 2];
V_.forEach(function(one, two, three) {
    V_[two] = getResultSlot[Math.floor(Math.random() * getResultSlot.length)]
})
async function slot_(text) {
reply(`${text}\n[${V_[0]} | ${V_[1]} | ${V_[2]}] - Você possuí *${RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS].chances.cassino}/5* chances no cassino por hoje.`);
}
if (V_[0] === V_[1] && V_[1] === V_[2] && V_[0] === V_[2]) {
await SYSTEM_COIN.AdicionarCoins(sender, 65);
slotMess = ['Parece que a sorte estava esperando por você! Você acaba de levantar 65 N-Coins, aproveite você é digno de ganhar. 💰🤍', 'Que reviravolta! Você saiu do cassino com 65 N-Coins no bolso! Quem disse que os jogos de azar não valem a pena? 🤍💰', 'Surpreendente! A sorte sorriu para você esta noite no cassino, você ganhou 65 N-Coins como recompensa! 🎰✨'];
slot_(slotMess[Math.floor(Math.random() * slotMess.length)]);
} else {
await SYSTEM_COIN.RemoverCoins(sender, 5);
slotLoss = ['Que pena! Você perdeu, o que resultará na perda de 5 N-Coins. Mas não fique triste, na próxima você ganha! 🙏🏼🤍', 'Você perdeu, o que resultará a perda de 5 N-Coins! Com o tempo você recuperará e ultrapassará o valor perdido. 😇🤍', 'Hoje a sorte não estava de bom humor com sua pessoa, você perdeu, o que vai resultar a perda de 5 N-Coins. 🥱☠️'];
slot_(slotLoss[Math.floor(Math.random() * slotLoss.length)])
}
break

case 'menu10':
case 'menucoins':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
await reagir(from, "🪙");
mention(`💰 Seja bem vindo(a) @${sender.split("@")[0]} ao *'Menu N-Coins | MIWA V9 ':
—
👑 Donos & Administrador(es):
*01.* ${prefix}Sorteiocoins | ${prefix}Sortcoins
• Este comando tem a função de sortear coins para os participantes do grupo, mas somente meu/minha proprietário(a) tem o poder de executar este comando.
${"– ".repeat(14)}
*02.* ${prefix}Whatmusic | ${prefix}Gartic | ${prefix}Enigma | ${prefix}Quizanimais | ${prefix}Anagrama | ${prefix}Quizfutebol
• Vamos aumentar a quantidade de mensagens neste grupo? Temos 6 jogos ultra divertidos para interagir com seus participantes.
—
🤍 Comandos de Membros:
*01.* ${prefix}Coins | ${prefix}Estatisticas
• Este comando tem a função de mostrar a quantidade de coins e chances que você possuí atualmente no seu registro.
${"– ".repeat(14)}
*02.* ${prefix}Dadoapostado
• Ei, você aí! Tá afim de tentar sua sorte e vidência? Jogue este jogo e seja considerado um cigano do oriente hein!
${"– ".repeat(14)}
*03.* ${prefix}Minerar | ${prefix}Minerarcoins
• Comece a explorar o minas de diamantes e ouros, é ainda ganhe recompensas! Mas lembre-se você só tem 6 chances diárias hein, não vai ultrapassar o limite ok?
${"– ".repeat(14)}
*04.* ${prefix}Cassino | ${prefix}Slot
• Ei, você aí! Tá afim de deixar eu sugar todo seu dinheiro na N-Coins? Vem comigo! Aqui você tem 5 chances diárias, será que alguma você vai ter sorte de ganhar?`)
break

case 'coins': case 'estatisticas':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
await mention(`${tempo}, usuário(a): @${sender.split("@")[0]}, aqui está suas estatísticas na N-Coins:\n—\n• Saldo atual: '${RG_SCOINS[ID_G_COINS]?.usus[ID_USU_COINS]?.coins || 0} N-Coins'.\n—\n💰🤍 Chances:\n\t• Quantidade de chances restantes para usar na mineração: ${RG_SCOINS[ID_G_COINS]?.usus[ID_USU_COINS]?.chances.minerar || 0}/6\n\t• Quantidade de chances restantes no cassino: ${RG_SCOINS[ID_G_COINS]?.usus[ID_USU_COINS]?.chances.cassino || 0}/5`);
break

case 'sorteiocoins': case 'sortcoins':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
if(!SoDono) return reply(mess.onlyOwner());
if(q.match(/[a-z]/i)) return reply("️️😭🤍 Ô chefe(a), assim você me quebra colocando letras invés de ser somente números. Por favor, um valor numérico justo para sortear...");
var LuckyUser = RG_SCOINS[ID_G_COINS].usus[Math.floor(Math.random() * RG_SCOINS[ID_G_COINS].usus.length)].id;
await mention(`🎉🤍 Parabéns @${LuckyUser.split("@")[0]}, você acaba de ganhar: ${q.trim()} N-Coins. *Gaste com moderação!*`);
SYSTEM_COIN.AdicionarCoins(LuckyUser, Math.floor(q.trim()));
break

case 'dadoapostado':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
var [numberDado, amountBet] = q.split('/');
if(!numberDado) return await reply(`Você esqueceu de escolher o número que você quer tirar, escolha um número de 1 à 6. Após escolher o número, você irá colocar uma (/) entre o número e o valor apostado. Caso disperte dúvidas, veja o exemplo abaixo:\n\t• *${prefix+command} número/aposta*`);
if(!amountBet) return reply(`Você esqueceu de colocar o valor que você deseja apostar...`);
if(SYSTEM_COIN.VerificarCampo(sender, "coins") < parseInt(amountBet)) return reply(`Ops, você não tem essa quantidade de Coins para apostar. Verifique seu saldo usando:  '${prefix}saldo' e depois volte para apostar!`);
if(!Number(numberDado)) return reply(`${numberDado} não é número!`);
if(!Number(amountBet)) return reply(`${amountBet} não é número!`);
if(Number(amountBet) > 500) return reply(`Não é possível apostar mais de 500 N-Coins.`);
if(Number(numberDado) < 1 || Number(numberDado) > 6) return reply(`O número está inválido, pois não existe um dado com a quantidade de '${numberDado}'. Por favor, informe um número de 1 à 6!`);
await reagir(from, "🎲");
await reply(`Sorteando dado(s)! 🤍⏳️`);
drawQuantity = Math.floor(Math.random() * 5) + 1;
await sendSticker(from, `./database/data/media/sticker/data/${drawQuantity}.webp`, info);
if(Number(drawQuantity) === Number(numberDado)) {
setTimeout(async() => {
WINN = [`🎲🤍 Parabéns @${sender.split('@')[0]}, você acaba de ganhar ${parseInt(amountBet)} N-Coins, por ter acertado a previsão do dado.`, `🎉💰 Parabéns @${sender.split('@')[0]}, você ganhou ${parseInt(amountBet)} N-Coins, por acertar a previsão do dado.`];
await mention(WINN[Math.floor(Math.random() * WINN.length)]);
await SYSTEM_COIN.AdicionarCoins(sender, parseInt(amountBet));
}, 5000)
} else {
setTimeout(async() => {
PERDA = [`🤧 Dessa vez *@${sender.split("@")[0]}*, você não conseguiu acertar a previsão! Foi descontado de sua carteira: *${parseInt(amountBet)} N-Coins!`, `😿😨 Infelizmente *@${sender.split("@")[0]}*, você perdeu ${parseInt(amountBet)} por errar a previsão do dado.`];
await mention(PERDA[Math.floor(Math.random() * PERDA.length)]);
await SYSTEM_COIN.RemoverCoins(sender, parseInt(amountBet));
}, 5000);
}
break

case 'minerar': case 'minerarcoins':
if(!isGroup) return reply(mess.onlyGroup());
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
if(RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS].chances.minerar > 5) return reply(`Sinto muito, você não tem mais chance para minerar hoje, porque você completou: 6/6.`);
!RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS] ? RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS].chances.minerar = 1 : RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS].chances.minerar += 1;
CoinsUpdate(RG_SCOINS); 
aleatValor = Math.floor(Math.random() * 2);
rndg = Math.floor(Math.random() * 300);
if(aleatValor == 0) {
randomMining = [
  `Você estava minerando nas ilhas savitas e encontrou em seu caminho ${Number(rndg)} N-Coins em minerais preciosos! 💰`, 
  `🗣💰 Você invadiu uma mina proibida e quando estava fazendo a mineração achou ${Number(rndg)} N-Coins em troca de ouro!`, 
  `💎👷🏻‍♀️ Você invadiu uma mina de diamantes proibida, enquanto você estava fazendo a mineração, encontrou 2 diamantes equivalentes à ${Number(rndg)} N-Coins.`, 
  `⛏️👷🏻‍♀️ Você escavou uma mina de ouro subterrânea em Minas Gerais e encontrou ${Number(rndg)} N-Coins!`, 
  `🛫 Em uma de suas viagens para o interior da Flórida, você embarcou uma busca ao tesouro perdido e encontrou em seu caminho um cordão de ouro perdido avaliado em ${Number(rndg)} N-Coins.`, 
  `😱🤍 Você invadiu a casa do vizinho e encontrou ${Number(rndg)} N-Coins escavando o quintal dele.`, 
  `⛏️👷🏻‍♀️✨️ Você acaba de invadir em uma mina de esmeraldas desconhecida e encontrou ${Number(rndg)} N-Coins`, 
  `🛥️💰 Você encontrou nas profundezas do oceanos, um tesouro em um navio antigo equivalente à ${Number(rndg)} N-Coins.`, 
  `🤍 Você foi chamado para trabalhar na mina e encontrou milhares de resíduos! Como recompensa, você acaba de ganhar ${Number(rndg)} N-Coins. 😸`, 
  `Você foi chamado para trabalhar na mina e encontrou muitos tesouros perdidos!👷🏼🤍 Como recompensa, você acaba de ganhar ${Number(rndg)} N-Coins.`
];
await reply(randomMining[Math.floor(Math.random() * randomMining.length)]);
(sender, rndg)
} else if(aleatValor != 0) {
miningFailureRX = [
  "😥 Em sua tentativa de mineração, não foi possível evidenciar nenhum mineral valioso!",
   "😿 Em sua tentativa de mineração, não foi possível evidenciar nenhuma joia valiosa em sua caçada misteriosa! 🤍", 
   "⛏️💎 Em sua tentativa de mineração em Minas Gerais no Brasil, um estado particularmente rico em diamantes, mas você não deu sorte em sua escavação.", 
   "😿🤍 Em sua tentativa de mineração, não foi possível evidenciar nenhum minério validoso.", 
   "Particularmente, dessa vez você não deu sorte em sua mineração! Mas não desista, você pode ter muitas chances de sucssso ainda hoje. Ouça meus conselhos! 🤍",
   "A sorte virou sua inimiga por hoje! Você não conseguiu obter nenhum minério em sua caçada! Mas não desista! 😁"
];
miningFailure = miningFailureRX[Math.floor(Math.random() * miningFailureRX.length)];
miningFailure += RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS].chances.minerar >= 5 ? "\n> Infelizmente você não tem mais chances para minerar hoje, volte amanhã..." : `\n> Ainda lhe resta ${RG_SCOINS[ID_G_COINS].usus[ID_USU_COINS].chances.minerar}/6 para obter Coins por hoje, você pode minerar 6 vezes ao dia.`;
await reply(miningFailure);
}
break

case 'modocoins':
if(!isGroup) return reply(mess.onlyGroup())
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(args.length < 1) return reply(`Use 1 pra ativar ou 0 pra desativar. Caso deseja ativar, use essa forma: ${prefix+command} 1, caso seja desativar e só trocar o 1 pelo 0.`)
if(Number(args[0]) === 1) {
if(isModoCoins) return await mention(`'@${sender.split("@")[0]}' o sistema de Moedas já está ativado neste grupo atualmente, para desativar troque o 1 por 0.`);
dataGp[0].isModoCoins = true
setGp(dataGp)
await mention(`O sistema de Moedas neste grupo foi ativado com sucesso pelo administrador(a): '@${sender.split("@")[0]}'.`);
} else if(Number(args[0]) === 0) {
if(!isModoCoins) return await mention(`'@${sender.split("@")[0]}' o sistema de Moedas já está desativado neste grupo atualmente, para desativar troque o 0 por 1.`);
dataGp[0].isModoCoins = false
setGp(dataGp)
await mention(`O sistema de Moedas neste grupo foi desativado com êxito pelo administrador(a): '@${sender.split("@")[0]}'.`);
} else {
await reply('Use 0 para desativar a função e 1 para ativar a função em seu grupo.');
}
break

case 'revelargartic':  
if (!isGroupAdmins) return reply('Somente adms podem ver a(s) resposta(s) do jogos!')
if(fs.existsSync(`./database/grupos/games/gartic/${from}.json`)) return reply("Não existe nenhuma partida atual do jogo neste grupo.")
let dataAnagramaa = JSON.parse(fs.readFileSync(`./database/grupos/games/gartic/${from}.json`))
reply(`• Olá *${pushname}*, a resposta correta da afirmação era: ${II}${dataAnagramaa.resposta}${II}\n• Envie a resposta apresentada acima para passar a próxima..`)
break

case 'revelarenigma':
if (!isGroupAdmins) return reply('Somente adms podem ver a(s) resposta(s) do jogos!');
if(fs.existsSync(`./database/grupos/games/enigma/${from}.json`)) return reply("Não existe nenhuma partida atual do jogo neste grupo.");
let eni1 = JSON.parse(fs.readFileSync(`./database/grupos/games/enigma/${from}.json`))
reply(`• Olá *${pushname}*, a resposta correta do enigma era: ${II}${eni1.respostaEne}${II}\n• Envie a resposta apresentada acima para passar a próxima..`)
break

case 'anagrama':
if (!isGroup) return reply(mess.onlyGroup()) 
if (!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
const anaaleatorio = Math.floor(Math.random() * palavrasANA.length)
if(args.length == 0) return reply('Use 1 para ativar o jogo do anagrama, ou seja, para desativar utilize o valor numérico 0')
if (args.join(' ') === '1') {
if(fs.existsSync(`./database/grupos/games/anagrama/${from}.json`)) {
an = JSON.parse(fs.readFileSync(`./database/grupos/games/anagrama/${from}.json`))
reply(`• Já existe um registro da ativação do anagrama aqui no grupo, resolva abaixo, caso desejar resetar ou desativar, use: *${prefix}anagrama 1/0*\n—\n⭐️ Qual é a ordem correta da palavra? Resolva: *${an.embaralhada}*\n• Dica: ${an.dica}`)
} else {
fs.writeFileSync(`./database/grupos/games/anagrama/${from}.json`, `${JSON.stringify(palavrasANA[anaaleatorio])}`)
await miwa.sendMessage(from, {text: `🤍😲 Decifre a palavra embaralhada abaixo, qual será a ordem correta das letras?\n—\n• Palavra: *${shuffle(palavrasANA[anaaleatorio].palavraOriginal)}*\n• Dica: ${palavrasANA[anaaleatorio].dica}`}, {quoted: selokawa})
}
} else if (args.join(' ') ==='0') {
if(!fs.existsSync(`./database/grupos/games/anagrama/${from}.json`)) return reply('Não tem como desativar o jogo do anagrama pôs ele não foi ativado...')
fs.unlinkSync(`./database/grupos/games/anagrama/${from}.json`)
reply("Desativado com sucesso.")
}
break

case 'quizanimais':
if (!isGroup) return reply(mess.onlyGroup());
if (!isGroupAdmins) return reply(mess.onlyAdmins());
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
const animaisquiz = Math.floor(Math.random() * quizanimais.length)
if(args.length == 0) return reply('Use 1 para ativar o quiz animais, ou seja, para desativar utilize o valor numérico 0')
if (args.join(' ') === '1') {
if(fs.existsSync(`./database/grupos/games/quiz-animais/${from}.json`)) {
superrttrr = JSON.parse(fs.readFileSync(`./database/grupos/games/quiz-animais/${from}.json`))
imagemtexto = `• Existe um jogo existente, aqui no grupo! Resolva a pergunta abaixo:\n—\n🤔 Pergunta: ${superrttrr.question}`
wew = await getBuffer(`${superrttrr.foto}`)   
await miwa.sendMessage(from, {image: wew, caption: imagemtexto}, {quoted: selokawa})
} else {
fs.writeFileSync(`./database/grupos/games/quiz-animais/${from}.json`, `${JSON.stringify(quizanimais[animaisquiz])}`)
wew = await getBuffer(`${quizanimais[animaisquiz].foto}`)  
await miwa.sendMessage(from, {image: wew, caption: `🤔 Pergunta: ${quizanimais[animaisquiz].question}`}, {quoted: selokawa})
}
} else if (args.join(' ') ==='0') {
if(!fs.existsSync(`./database/grupos/games/quiz-animais/${from}.json`)) return reply('Não tem como desativar o jogo pôs ele não foi ativado')
fs.unlinkSync(`./database/grupos/games/quiz-animais/${from}.json`)
reply("Desativado com sucesso.")
}
break

case 'whatmusic':
if (!isGroup) return reply(mess.onlyGroup()) 
if (!isGroupAdmins) return reply(mess.onlyAdmins());
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
const whatMAle = Math.floor(Math.random() * whatMusicAr.length)
if(args.length == 0) return reply('Use 1 para ativar o jogo, ou seja, para desativar utilize o valor numérico 0')
if (args.join(' ') === '1') {
if(fs.existsSync(`./database/grupos/games/wmusic/${from}.json`)) {
dataW = JSON.parse(fs.readFileSync(`./database/grupos/games/wmusic/${from}.json`))
reply(`Já existe uma partida iniciada aqui no grupo, confira:\n–\n${dataW.trechoMusic}\n–\n🤔😱 Qual música pertence o trecho apresentado acima?\n• ${II}Dica:${II} ${dataW.dica}`)} else {
fs.writeFileSync(`./database/grupos/games/wmusic/${from}.json`, `${JSON.stringify(whatMusicAr[whatMAle])}`)
await miwa.sendMessage(from, {text: `🎶🎧 𝐖𝐇𝐀𝐓 𝐌𝐔𝐒𝐈𝐂? 😱💡\n–\n${whatMusicAr[whatMAle].trechoMusic}\n–\n🤔😱 Qual música pertence o trecho apresentado acima?\n• ${II}Dica:${II} ${whatMusicAr[whatMAle].dica}`}, {quoted: selokawa})
}
} else if (args.join(' ') ==='0') {
if(!fs.existsSync(`./database/grupos/games/wmusic/${from}.json`)) return reply('Não tem como desativar o jogo, pois ele não foi ativado')
fs.unlinkSync(`./database/grupos/games/wmusic/${from}.json`)
reply("Desativado com sucesso.");
}
break

case 'gartic':
if (!isGroup) return reply(mess.onlyGroup()) 
if (!isGroupAdmins) return reply(mess.onlyAdmins());
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
const garticquiz = Math.floor(Math.random() * garticArchives.length)
if(args.length == 0) return reply('Use 1 para ativar o gartic, ou seja, para desativar utilize o valor numérico 0')
if (args.join(' ') === '1') {
if(fs.existsSync(`./database/grupos/games/gartic/${from}.json`)) {
dataGartic2 = JSON.parse(fs.readFileSync(`./database/grupos/games/gartic/${from}.json`))
await miwa.sendMessage(from, {image: {url: `${dataGartic2.imagem}`}, caption: `👩🏼‍🏫 - A resposta é representada por um(a): ${dataGartic2.pergunta}\n📜 - A resposta supostamente começa com a(s) letra(s): "${dataGartic2.letra_inicial}"\n🤔 - Hmmm, contém traços? ${dataGartic2.contem_traços}\n–\n❓️ - *Não sabe a resposta?* _Peça ao adm do grupo para usar o comando *${prefix}revelargartic* para revelar a resposta correta da afirmação._`}, {quoted: selokawa});
} else {
fs.writeFileSync(`./database/grupos/games/gartic/${from}.json`, `${JSON.stringify(garticArchives[garticquiz])}`)
await miwa.sendMessage(from, {image: {url: `${garticArchives[garticquiz].imagem}`}, caption: `👩🏼‍🏫 - A resposta é representada por um(a): ${garticArchives[garticquiz].pergunta}\n📜 - A resposta supostamente começa com a(s) letra(s): "${garticArchives[garticquiz].letra_inicial}"\n🤔 - Hmmm, contém traços? ${garticArchives[garticquiz].contem_traços}\n–\n❓️ - *Não sabe a resposta?* _Peça ao adm do grupo para usar o comando *${prefix}revelargartic* para revelar a resposta correta da afirmação._`}, {quoted: selokawa});
}
} else if (args.join(' ') ==='0') {
if(!fs.existsSync(`./database/grupos/games/gartic/${from}.json`)) return reply('Não tem como desativar o gartic pôs ele não foi ativado.');
fs.unlinkSync(`./database/grupos/games/gartic/${from}.json`)
reply("Desativado com sucesso.")
}
break

case 'enigma':
if (!isGroup) return reply(mess.onlyGroup()) 
if (!isGroupAdmins) return reply('Somente adms!')
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
const engimaSolu = Math.floor(Math.random() * enigmaArchive.length)
if(args.length == 0) return reply('Use 1 para ativar o enigma, ou seja, para desativar utilize o valor numérico 0')
if (args.join(' ') === '1') {
if(fs.existsSync(`./database/grupos/games/enigma/${from}.json`)) {
NAGA_NAGA_ENI = JSON.parse(fs.readFileSync(`./database/grupos/games/enigma/${from}.json`))
await miwa.sendMessage(from, {image: {url: `https://telegra.ph/file/15be608763684b3e3af38.jpg`}, caption: `📜 - Resolva o seguinte enigma abaixo:\n–\n${NAGA_NAGA_ENI.charada}\n–\n❓️ - *Não sabe a resposta?* _Peça ao adm do grupo para usar o comando *${prefix}revelarenigma* para revelar a resposta correta da enigma._`, thumbnail: wew}, {quoted: selokawa});
} else {
fs.writeFileSync(`./database/grupos/games/enigma/${from}.json`, `${JSON.stringify(enigmaArchive[engimaSolu])}`)
await miwa.sendMessage(from, {image: {url: `https://telegra.ph/file/15be608763684b3e3af38.jpg`}, caption: `📜 - Resolva o seguinte enigma abaixo:\n–\n${enigmaArchive[engimaSolu].charada}\n–\n❓️ - *Não sabe a resposta?* _Peça ao adm do grupo para usar o comando *${prefix}revelarenigma* para revelar a resposta correta da enigma._`, thumbnail: wew}, {quoted: selokawa});
}
} else if (args.join(' ') ==='0') {
if(!fs.existsSync(`./database/grupos/games/enigma/${from}.json`)) return reply('Não tem como desativar o enigma pôs ele não foi ativado.');
fs.unlinkSync(`./database/grupos/games/enigma/${from}.json`)
reply("Desativado com sucesso.");
}
break

case 'quizfutebol': case 'quizfut':
if (!isGroup) return reply(mess.onlyGroup());
if (!isGroupAdmins) return reply(mess.onlyAdmins());
if(!isModoCoins) return reply(`Este comando só pode ser utilizado quando o sistema ${prefix}modocoins está ativado no grupo.`);
const futebolquiz = Math.floor(Math.random() * quizFutebol.length)
if(args.length == 0) return reply('Use 1 para ativar o quiz futebol, ou seja, para desativar utilize o valor numérico 0')
if (args.join(' ') === '1') {
if(fs.existsSync(`./database/grupos/games/quiz-futebol/${from}.json`)) {
superrttrr = JSON.parse(fs.readFileSync(`./database/grupos/games/quiz-futebol/${from}.json`))
texto = `• Já existe uma partida iniciada aqui no grupo! Resolva a pergunta abaixo:\n—\n💫⚽ 𝐐𝐔𝐈𝐙 𝐅𝐔𝐓𝐄𝐁𝐎𝐋 ⚽💫\n–\n*🗣️| Responda a pergunta mostrada abaixo:*\n• _${superrttrr.pergunta}_`
await miwa.sendMessage(from, {text: texto}, {quoted: selokawa})
} else {
fs.writeFileSync(`./database/grupos/games/quiz-futebol/${from}.json`, `${JSON.stringify(quizFutebol[futebolquiz])}`)
await miwa.sendMessage(from, {text: `💫⚽ 𝐐𝐔𝐈𝐙 𝐅𝐔𝐓𝐄𝐁𝐎𝐋 ⚽💫\n–\n*🗣️| Responda a pergunta mostrada abaixo:*\n• _${quizFutebol[futebolquiz].pergunta}_`}, {quoted: selokawa})
}
} else if (args.join(' ') ==='0') {
if(!fs.existsSync(`./database/grupos/games/quiz-futebol/${from}.json`)) return reply('Não tem como desativar o jogo pôs ele não foi ativado')
fs.unlinkSync(`./database/grupos/games/quiz-futebol/${from}.json`)
reply("Desativado com sucesso.")
}
break

default:

if(isGroup && isBotGroupAdmins && !isGroupAdmins) {
if(isAntiCtt || Antiloc || isAnticatalogo) {
if(type === 'contactMessage' || type === 'contactsArrayMessage' || type === 'locationMessage' || type === 'productMessage') {
if(isGroupAdmins) return await miwa.sendMessage(from, {text: mess.antisRandomMessage()}, {quoted: selokawa})
if(IS_DELETE) {
setTimeout(async() => {
await miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}})
}, 500)
}
if(!JSON.stringify(groupMembers).includes(sender)) return
await miwa.groupParticipantsUpdate(from, [sender], 'remove')
await miwa.sendMessage(from, {text: `🗑${"\n".repeat(255)}🗑️\n✅️ A limpeza de chat foi concluída com sucesso.`, contextInfo: {forwardingScore: 500, isForwarded:true}});
await miwa.sendMessage(from, {text: 'Por favor, reporte aos adminstradores do grupo sobre o ocorrido.', mentions: groupAdmins})
}
}
}

if(isGroup && isAntiFlood && !SoDono && !isVip && !isnit && isBotGroupAdmins && !isGroupAdmins && !isBot) { 
if(isLimitec == null){var limitefl = limitefll.limitefl} else {var limitefl = isLimitec};
if(budy.length >= limitefl){
setTimeout(async() => {
  reply(mess.charactersAnti());
      console.log(colors.cyan(`[SPAM DETECTED IN THE GROUP]`), 'Grupo:', colors.cyan(`${groupName}`), colors.white(`Ocorrência: ${hourofc} ${dattofc}`));
    }, 100);
setTimeout(async() => {
 if(IS_DELETE) {
    setTimeout(async() => {
        miwa.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}})
      }, 500);
    }
 if(!JSON.stringify(groupMembers).includes(sender)) return  
 await miwa.groupParticipantsUpdate(from, [sender], 'remove')
 }, 1000)
}
}



if(budy2 === `abrir grupo` && isGroup && isGroupAdmins && isBotGroupAdmins && groupMetadata.announce == true) {
setTimeout(() => {reagir(from, "✅")}, 300)
miwa.groupSettingUpdate(from, 'not_announcement')
reply(`✅ *${tempo} à todos... O grupo foi aberto novamente*`)
}

if(budy2 === `fechar grupo` && isGroup && isGroupAdmins && isBotGroupAdmins && groupMetadata.announce == false) {
setTimeout(() => {reagir(from, "🚫")}, 300)
miwa.groupSettingUpdate(from, 'announcement')
reply(`🚫 *Grupo fechado... As suas ordens vossa senhoria*`)
}

if (budy2.toLowerCase().startsWith('miwa') && args.length > 0 && isGroup) {
    setTimeout(() => { reagir(from, "😍") }, 300);

    const prompt = q.trim();

    // Respostas para saudações
    const greetings = ['oiee', 'olá', 'como é'];
    const response = greetings.find(greeting => prompt.includes(greeting));

    if (response) {
        return reply(`Olá! Como posso ajudar você hoje?`);
    }

    try {
        reply("Aguarde, estou pesquisando sobre o que está perguntando ou pedindo.");
        const ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/PERGUNTE_E_EU_RESPONDO?q=${prompt}&apikey=${API_KEY_BRONXYS}`);
        reply(`( ${ABC.msg} )`);
    } catch (error) {
        return reply("Erro ao obter resposta.");
    }
}

if(budy2.toLowerCase() === "preto") {
setTimeout(() => {reagir(from, "🖤")}, 300)
reply(`Picolé de asfalto, lata de macumba, o preconceito começa quando a bolsa de lixo do supermercado é preta e a bolsa de entrega pra os clientes é branca, zobim dos palmares, capa do batman, cosplei da noite, avatar defumado, tapioca de luto, preta de neve e o 7 carvões, pretoshina negrosaki, batizado na fogueira de São João, zegotinha da Petrobras, papai noel da angola, pessonagem não desbloqueado, adaptação da Netflix, quando vc vai tomar banho vc só lava a palma da mão e a sola do pé, parachoque da rotam, fita de sequestro, ausente no arco-íris, prêmio de PM, guardanapo de mecânico, sazon de petróleo,contonete de escape, preto de barro e o 7 carvões, luto eterno, mascote do flamengo, albino defumado, testículo de Áfricano, corretivo de petróleo, frozen do avesso, mussum, Cirilo, Pelé, unha de mendigo, olaf de barro, Tietê, patolino sem bico, fumaça de protesto, judeu cremado, oreo sem recheio, gasparzinho do candomble, batizado no petróleo, fúria da meia noite, Zezé russão, 50 tons de preto, munição de churrasqueira, materia escura,`)
}

if(budy2.toLowerCase() === "bot ruim") {
setTimeout(() => {reagir(from, "🤬")}, 300)
reply(`FILHO DA PUTA, VOU COMER SEU CU. ARROMBADO DO CARALHO, SUA MÃE ALUGA A BUCETA PRA COMPRAR FIXADOR DE DENTADURA PRO SEU PAI, AQUELE CORNO BROXA. CHIFRUDO, VOU ENFIAR MEU BRAÇO NO SEU ÂNUS E ARRANCAR SEU INTESTINO. LOGO DEPOIS VOU ENFORCAR SUA AVÓ COM ELE, AQUELA VELHA BISCATE QUE FAZ CROCHÊ PRA FORA EM TROCA DE PICA.\n\nSUAS TIAS TÊM PÊLO NO DENTE E SUA IRMÃ TEM POLENGUINHO NA VIRILHA, SEU GRANDE FILHO DA PRÊULA. SUA MÃE DAVA LEITE DA CABEÇA DO PAU DO SEU PAI PRA VOCÊ BEBER, FILHO DA PUTA. ISSO MESMO, VOCÊ TOMAVA MAMADEIRA DE PORRA DESDE CRIANÇA. POR ISSO É O RETARDADO MENTAL QUE É HOJE, SEU ZÉ BEBEDOR DE SUCO DE CARALHO.\n\nO PADRE TE BENZEU COM ÁGUA PARADA, HOJE VOCÊ SOFRE OS EFEITOS RETARdata DO AEDES AEGYPT QUE SE ALOJA DENTRO DO SEU OUVIDO, SEU MONTE DE ESTERCO. SEU AVÔ ARROMBADO USA FRALDA E TE OBRIGA A LIMPAR OS CAGÕES DELE COM UMA COLHER DE DANONINHO, SEU CAPACHO DO CARALHO.\n\nSUA MÃE TE FAZ DORMIR COM O REX, AQUELE CHIUAUA FILHO DA PUTA E CHEIO DE SARNA. E DURANTE A MADRUGADA O REX ABUSA SEXUALMENTE DE VOCÊ, ATÓLA A PATINHA DENTRO DESSE SEU CU PELÚDO, SEU FRACASSADO. LEMBRA DA JANDIRA, AQUELA SUA PRIMA MONOTETA ? POIS É, ENFIEI UM TACO DE BASEBALL NO CU DELA. A MÃE DELA DEU O FLAGRANTE NA GENTE E AO INVÉS DE FICAR BRAVA, PEDIU O TACO EMPRESTADO. VADIA DO CARALHO ESSA SUA TIA, SÓ PODE TER APRENDIDO COM SUA MÃE, AQUELA BISCATE.\n\nQUE ALIÁS, CONTINUA CHUPANDO O CARALHO DO ZÉ DO PACOTE, O TRAFICANTE QUE MORA AÍ DO LADO DA SUA CASA DE BARRO, SEU FILHO DUMA MACONHEIRA VAGABUNDA. O CABELO DA SUA MÃE É TÃO RUIM QUE ELA FAZ CHAPINHA NOS PÊLOS DO SOVACO E USA UM DESODORANTE COM CONDICIONADOR CAPILAR, AQUELA VELHA CARCOMIDA DESGRAÇADA.\n\nVOCÊ FOI ENCONTRADO NO LIXO, SEU MERDA. E ATÉ HOJE SUA MÃE PEDE DESCULPAS PRA DEUS PELO PEDAÇO DE MERDA QUE PARIU. ATÉ TE EMBALOU NUM SACO PRETO ANTES DE JOGAR NO LIXO, MAS VOCÊ É TÃO HORRÍVEL QUE UM MENDIGO TE ENCONTROU E QUASE TE COMEU ACHANDO QUE TU ERA UMA LAZANHA, SEU ESCROTO FILHO DA PUTA. SEU PAI VENDE CARTA DE MAGIC ROUBADA PRA JOGAR UMA HORA NA LAN HOUSE E ENTRAR EM SITE PORNÔ. DEPOIS ELE SE MASTURBA E GOZA DENTRO DO SEU TRAVESSEIRO. ISSO MESMO, AQUELA MANCHA BRANCA QUE INSISTE EM APARECER TODA VEZ QUE VOCÊ ACORDA NÃO É SUA SALíVA, SEU FILHO DA PUTA.\n\nVOCÊ SEMPRE FOI O MAIS ALOPRADO DA CLASSE. LEMBRA QUANDO ENFIARAM UM GIZ NO SEU CU ? VOCÊ FICOU UMA SEMANA CAGANDO BRANCO, PARECIA GESSO. E QUANDO VOCÊ IA RECLAMAR COM A PROFESSORA, ELA TE MANDAVA CALAR A BOCA. AQUELA VELHA SEMPRE SOUBE QUE VOCÊ TEM PROBLEMAS MENTAIS, SEU RETARDADO. AÍ VOCÊ TINHA QUE CALAR ESSA SUA BOCA ENQUANTO O GIZ DERRETIA DENTRO DO SEU INTESTINO, HAHA.\n\nFRACASSADO, VÊ SE PASSA UMA GILLETTE NESSE SEU BIGODINHO RIDÍCULO. TU PARECE O MANO BROWN, PORRA. E DÁ UM JEITO NESSAS SUAS TETINHAS DE BRIGADEIRO, ELAS ESTÃO COMEÇANDO A FEDER. TODA VEZ QUE EU PASSO DO SEU LADO, SINTO CHEIRO DE CACHORRO MORTO. QUE ALIÁS, SE ASSEMELHA AO CHEIRO DA XAVASCA DA SUA MÃE, AQUELA LEITOA MALDITA. DIZ PRA ELA CONGELAR O FEIJÃO QUE HOJE EU VOU CHEGAR TARDE, SEU PUTO. SEU FILHO DUMA PUTA DO CARALHO SE ENXERGA PORRA...\n\nVAI TOMAR NO MEIO DA ÍRIS DO OLHO DO TEU CÚ SEU FILHO DUMA VENDEDORA DE PIROCÓPTERO! SEU PAI VENDE BILHETE DE LOTERIA ESPORTIVA NA FRENTE DA SAPATARIA SEU FILHO DUMA PUTA DO CARALHO.! TOMARA Q SUA VÓ ESCORREGUE NO BOX ENQTO TIVER TOMANDO BANHO E CAIA DE TESTA NA SABONETEIRA SEU CORNO DO CARALHO.! QUERO MAIS EH QUE VC SE FODA JUNTO COM TODA A SUA FAMÍLIA AKELE BANDO DE CATADOR DE GARRAFA DO CENTRO COMUNITÁRIO.!\n\nSUA MÃE DA AULA DE MAMULENGO PROS PRESIDIÁRIOS DO CARANDIRÚ SEU FILHO DA PUTA.! SEU PAI ANDA PUXANDO UMA CARROÇA PELA CIDADE CATANDO PAPELÃO PRA DEPOIS FAZER UM PACOTÃO E VENDER TUDO POR 1 REAL! SUA MÃE ENCAPA SEUS LIVROS E CADERNOS COM SACO DE ARROZ TIO JOÃO SEU FILHO DUMA LAVADERA DO CARALHO.! SEU PAI VENDE REDE NO FAROL SEU FILHO DA PUTA.! SEU AVÔ CONSERTA PANELA DE PRESSÃO E AMOLA FACA DE PORTA EM PORTA SEU FILHU DUM PÉ DE AIPIM.! SEU PAI FAZ CARRETO DE KOMBI PORRA... CARALHO.! VAI TOMA NO CÚ SEU FILHO DA PUTA EH ESSA PORRA DESSE CARALHO ESPACIAL VUANU ATRÁS DE VOCÊ PORRA VAI TOMA NO CÚ CARALHO.!\n\nQUERO MAIS EH Q VC SE FODA E QUE A TOWNER Q SEU PAI USA PRA TRABALHAR (PERUEIRO FILHO DA PUTA) PEGUE FOGO COM VC, SUA MÃE, SUA IRMÃ, SUA VÓ E MAIS 3 CLIENTES... SEM CONTAR TBM Q QUERO Q TENHA INFILTRAÇÃO NO SEU BARRACO TODO.! QUERO Q SUA FAMÍLIA TODA SEJA VÍTIMA DUMA EPIDEMIA DE MALÁRIA E FEBRE AMARELA.! E DIGO MAIS! DESEJO QUE VOCÊ TENHA CANCER NO CÉREBRO E QUE SUA MÃE CAIA COM O CÚ NA QUINA DA MESA DA SALA.!\n\nSUA MÃE GUARDA PÉ DE MOLEQUE E SUSPIRO QUE ELA FAZ PRA VENDE EM PACOTE DE MANTEIGA CAMPESINA SEU FILHO DUMA BISCATE RAMPEIRA E SEM DONO DO CARALHO QUERO MAIS EH Q VC MORRA JUNTO COM TODA SUA FAMÍLIA PORRA CARALHO VAI TOMA NO CÚ MERDA VAI SE FUDER... FILHO DUM SACO DE ADUBO MANAH...! SEU PAI FAZ GLOBO DA MORTE DE BARRAFORTE COM SUA MÃE NA GARUPA FILHO DA PUTA.!\n\nSUA MÃE AGUENTA A TORCIDA TODA DO CORINTHIANS E DO FLAMENGO SOZINHA E AINDA PEDE BIS SEU CORNO DO CARALHO, FILHO DA PUTA! SEU PAI É FEIRANTE AQUELE CORNO VENDEDOR DE ALFACE! SUA MÃE PEDE ESMOLA JUNTO COM TEUS TIOS NA FAROL AQUELA MULAMBA DO CARALHO!...SEU MÃE VENDE AMENDOIM SEM CAMISA NO ESTADIO DE FUTEBOL SEU FILHO DUMA VAGABUNDA VADIA! SEU PAI É GAY IGUAL A VOCE SEU FILHO DUMA CADELA SARNENTA, PEGUEI ELE NA GRAVAÇÃO DO PROGRAMA DO LEÃO LOBO PARTICIPANDO DE UMA SURUBA JUNTO COM O CLODOVIL SUA BICHA ENRUSTIDA DO CARALHO!...\n\nSUA MÃE É UMA PISTOLEIRA, (E DAS BOAS) FEZ SERVIÇO COMPLETO PRA MIM E PRA MINHA GALERA, SEU FILHO DE UMA VERDADEIRA PUTA MALDITA!...SEU PAI AQUELE CORNO DO CACETE É GARI, E SUA MÃE É VARREDORA DE RUA SEU FILHO DO CAPETA!...\n\nESPERO QUE VOCE SE FODA, MAS QUE SE FODA MESMO, E QUE VOCE SEJA ATROPELADO POR UM TREM, E QUANDO SEUS PEDAÇOS CHEGAREM NO IML, O LEGISTA AINDA COMA SEU CU HAHAHAHA, ATÉ MORTO SE TA DANDO O RABO RAPAZ... SE FODE FILHO DE UMA RAPARIGA DO MATO...SUA MÃE DIRIGI CAMINHÃO COM AS TETAS DE FORA, AQUELA VACA GORDA FILHA DA PUTA! ...SEU PAI TEM CARTEIRINHA premium NO GALA GAY AQUELE TRANSFORMISTA DO CARALHO...PORRA! VAI SE FUDE SEU NERD DO CARALHO!...VOCE NÃO NASCEU, VOCE FOI CAGADO SEU MONTE DE MERDA DE CAVALO!`)
}

if (budy2.includes("o miwa")) {
    reagir(from, "👀")

    // Mensagem com imagem + botões
    await miwa.sendMessage(from, {
        image: { url: "https://blackstorage.store/midia/1756653905112.jpg" },
        caption: `𝚘𝚕𝚊 ${isCargo} 👋\n𝚌𝚘𝚖𝚘 𝚙𝚘𝚜𝚜𝚘 𝚝𝚎 𝚊𝚓𝚞𝚍𝚊𝚛?`,
        footer: NomeDoBot,
        buttons: [
            {
                buttonId: prefix + "menu",
                buttonText: { displayText: "📜 MENU" }
            },
            {
                buttonId: prefix + "rr",
                buttonText: { displayText: "🔄 REINICIAR" }
            }
        ],
        viewOnce: true,
        headerType: 4, // imagem = 4
    }, { quoted: info })

    // Envia áudio junto
    await miwa.sendMessage(from, {
        audio: { url: './database/audio/oi.mp3' }, // <<< caminho do áudio
        mimetype: 'audio/mp3',
        ptt: true
    }, { quoted: info })
}

if (budy2.includes(`prefixo`)) {
    reagir(from, "👀")

    miwa.sendMessage(from, {
        image: { url: "https://blackstorage.store/midia/1756653891634.jpg" },
        caption: `ᴍᴇᴜ ᴘʀᴇғɪxᴏ ᴇ ⪩ ${prefix} ⪨`,
        footer: NomeDoBot,
        buttons: [
            {
                buttonId: prefix + "menu",
                buttonText: {
                    displayText: "MENU",
                }
            },
            {
                buttonId: prefix + "ping",
                buttonText: {
                    displayText: "PING",
                }
            }
        ],
        viewOnce: true,
        headerType: 4, // quando usar imagem, o headerType recomendado é 4
    }, { quoted: info })
}

if (budy2 === "aceitar" || budy2 === "✅") {
if(!isGroupAdmins) return reply(enviar.msg.adm)
if(!isBotGroupAdmins) return reply(enviar.msg.Badmin)
const verificarUsuario = async () => {
var listaParticipantes = await miwa.groupRequestParticipantsList(from)
var listaNegra = dataGp[0].listanegra
var tempJid = []
if (listaParticipantes.length >= 1) {
for (var {jid: numero} of listaParticipantes) {
await delay(1000)
codigoPais = numero.split("@")[0].split("+")[1]
isForeignNumber = codigoPais !== "55"
if (listaNegra.includes(numero)) {
await miwa.groupRequestParticipantsUpdate(from, [numero], "reject")
mention(`@${numero.split('@')[0]}: recusado por estar na lista negra.`)
} else if (isForeignNumber && isAntifake && codigoPais !== "55" && !numero.startsWith("55")) {//By: 𖧄 𝐋𝐔𝐂𝐀𝐒 𝐌𝐎𝐃 𝐃𝐎𝐌𝐈𝐍𝐀 𖧄
await miwa.groupRequestParticipantsUpdate(from, [numero], "reject")
mention(`@${numero.split('@')[0]}: recusado por utilizar número estrangeiro.`)
} else {
await miwa.groupRequestParticipantsUpdate(from, [numero], "approve")
tempJid.push(numero)
}
}
if (tempJid.length > 0) {
const mentionsText = tempJid.map(jid => `@${jid.split('@')[0]}`).join(', ')
//mentions(`Bem-vindo ${mentionsText}`, tempJid)
}
} else {
reply("Não há nenhum usuário na lista de aprovação.")
}
}
verificarUsuario()
}


if(budy2 === "recusar" || budy2 === "🚫"){
if(!isGroupAdmins) return reply("error você não possui cargo suficiente para utilizar essa função, apenas dono...")
if(!isBotGroupAdmins) return reply(Res_BotADM);
const verificarUsuario = async () => {
var listaParticipantes= await miwa.groupRequestParticipantsList(from);
var listaNegra = dataGp[0].listanegra;
if(listaParticipantes.length >= 1){
for(var {jid: numero} of listaParticipantes){
await delay(1000);
codigoPais = numero.split("@")[0].split("+")[1];
isForeignNumber = codigoPais !== "55";
if(listaNegra.includes(numero)) {
await miwa.groupRequestParticipantsUpdate(from, [numero], "reject");
mention(`@${numero.split('@')[0]}: recusado por estar na lista negra.`);
} else if (isForeignNumber && isAntifake && codigoPais !== "55" && !numero.startsWith("55")){
await miwa.groupRequestParticipantsUpdate(from, [numero], "reject");
mention(`@${numero.split('@')[0]}: recusado por utilizar número estrangeiro.`);
} else {
await miwa.groupRequestParticipantsUpdate(from, [numero], "reject");
}
}
} else reply("Não há nenhum usuário na lista de aprovação para que eu possa recusar.");
};
verificarUsuario();
}

if (budy2.includes("kawa")) {
    usu = sender_ou_n
    try {
        const profilePicUrl = await miwa.profilePictureUrl(`${usu.split('@')[0]}@c.us`, 'image')
        const response = await axios.get(profilePicUrl, {
            responseType: 'arraybuffer',
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3'
            }
        })
        if (response.status === 200) {
            const buffer = Buffer.from(response.data, 'binary')
            luquinhas = await upload(buffer)
        } else {
            throw new Error(`Erro ao obter a imagem: ${response.status}`)
        }
    } catch (e) {
        console.log("Erro ao obter a imagem de perfil:", e.message)
        miwazinha = semFoto
    }

    linkgcp = await miwa.groupInviteCode(from)
    
    // Lista de respostas possíveis
    miwatxt = [
        `Tá falando do meu programador ? 🫵🏽🤨`, 
        `O que você quer com meu dono ? 🔪`, 
        `O que você quer com meu programador ? 😡`, 
        `Vou falar pro meu dono que você anda falando dele por aí 😐👍🏽`, 
        `Ta querendo encher o saco dele por que? Mete o pé🤬`
    ]

    // Sorteia uma resposta da lista
    let resposta = miwatxt[Math.floor(Math.random() * miwatxt.length)]

    // Reage no chat
    reagir(from, `💢`)

    // Envia a resposta para quem falou "kawa"
    await miwa.sendMessage(from, { text: resposta }, { quoted: info })

    // Notifica o dono
    await miwa.sendMessage(nmrdn, {
        text: `${pushname} tava falando de tu ${isGroup ? `no grupo ${groupName} 😐👍🏽` : `no meu PV...`}`,
        contextInfo: { forwardingScore: 999, isForwarded: true }
    }, { quoted: info })
}


if(budy2.includes("🥷")){
renameContextSticker(permuteFigPackName(pushname), permuteFigAuthorName(NomeDoBot), `ROUBADA COM SUCESSO 😎👍🏽`, info)
.catch((err) => {
reply(`❌ Erro, tenta mais tarde`); 
})
}

// sistema do play de botões
{
if( !isCmd && isInteractiveResponseMessage ) {
if(body.split(' ')[0] === `playaudio`) {
try {
linka = body.split(' ')[1]
reagir(from, "✅")
miwa.sendMessage(from, {audio: {url: `https://miwa-api.online/api/youtube/mp3?url=${linka}`}, mimetype: 'audio/mp3', ptt: true}, {contextInfo: {participant: sender, remoteJid: from}}, {quoted: selokawa}).catch(e => {
reagir(from, "❌️")
reply('Erro..')
})
} catch (e) {
reagir(from, "❌️")
reply('Erro..')
}
}
if(body.split(' ')[0] === `playvideo`) {
try {
linka = body.split(' ')[1]
reagir(from, "✅")
miwa.sendMessage(from, {video: {url: `https://api.bronxyshost.com.br/api-bronxys/play_video?nome_url=${linka}&apikey=`+API_KEY_BRONXYS2}}, {contextInfo: {participant: sender, remoteJid: from}}, {quoted: selokawa}).catch(e => {
reagir(from, "❌️")
reply('Erro..')
})
} catch (e) {
reagir(from, "❌️")
reply('Erro..')
}
}
if(body.split(' ')[0] === `playdocaudio`) {
try {
linka = body.split(' ')[1]
reagir(from, "✅")
miwa.sendMessage(from, {
document: {url: `https://api.bronxyshost.com.br/api-bronxys/play?nome_url=${linka}&apikey=`+API_KEY_BRONXYS2},
mimetype: "audio/mpeg",
fileName: "play.mp3",
headerType: 4
},
{quoted: selokawa}).catch(e => {
return reply("Erro..")
})
} catch (e) {
reagir(from, "❌️")
reply('Erro..')
}
}
if(body.split(' ')[0] === `playdocvideo`) {
try {
linka = body.split(' ')[1]
reagir(from, "✅")
miwa.sendMessage(from, {
document: {url: `https:///zero-two-apis.com.br/api/dl/multidl2?url=${linka}&apikey=Miwa-System2025`},
mimetype: "video/mp4",
fileName: "play.mp4",
headerType: 4
},
{quoted: selokawa}).catch(e => {
return reply("Erro..")
})
} catch (e) {
reagir(from, "❌️")
reply('Erro..')
}
}
}
}

if (budy2.toLowerCase() === 'ban') {
reagir(from, "✅")
if(!isGroup) return reply(enviar.msg.grupo)
if(!isGroupAdmins) return reply(enviar.msg.adm)
if(!isBotGroupAdmins) return reply(enviar.msg.Badmin)
//a pessoa não está no grupo
if(!isGroupAdmins && !SoDono) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
try {
if(!menc_os2 || menc_jid2[1]) return reply("Marque a mensagem do usuário ou marque o @ dele.., lembre de só marcar um usuário...")
if(!JSON.stringify(groupMembers).includes(menc_os2)) return reply("Este usuário já foi removido do grupo ou saiu.")
if(botNumber.includes(menc_os2)) return reply('Não sou besta de remover eu mesmo né 🙁, mas estou decepcionado com você')
if(JSON.stringify(numerodono).indexOf(menc_os2) >= 0) return reply('Não posso remover meu dono 🤧')
await miwa.sendMessage(from, {text: `@${menc_os2.split("@")[0]} Foi [ REMOVIDO(A) COM SUCESSO ] - (Por motivos justos.) -`, mentions: [menc_os2]})
await miwa.groupParticipantsUpdate(from, [menc_os2], "remove")  
} catch(error) {
reply(mess.error())
}
}

if(budy2.includes('rbx')) {
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(!menc_os2 || menc_jid2[1]) return reply("Marque a mensagem do usuário ou marque o @ dele.., lembre de só marcar um usuário...")
if(!JSON.stringify(groupMembers).includes(menc_os2)) return reply("Este usuário foi removido do grupo ou saiu, não será possível rebaixar..")
miwa.sendMessage(from, {text: `@${menc_os2.split("@")[0]} Foi rebaixado para [ MEMBRO COMUM ] com sucesso.`, mentions: [menc_os2]})
miwa.groupParticipantsUpdate(from, [menc_os2], "demote")  
}

if(budy2.includes('prmv')) {
if(!isGroupAdmins) return reply(mess.onlyAdmins())
if(!isBotGroupAdmins) return reply(mess.onlyBotAdmin())
if(!menc_os2 || menc_jid2[1]) return reply("Marque a mensagem do usuário ou marque o @ dele.., lembre de só marcar um usuário...")
if(!JSON.stringify(groupMembers).includes(menc_os2)) return reply("Este usuário foi removido do grupo ou saiu, não será possível promover..")
miwa.sendMessage(from, {text: `@${menc_os2.split("@")[0]} Foi promovido(a) para adm com sucesso.`, mentions: [menc_os2]})
miwa.groupParticipantsUpdate(from, [menc_os2], "promote"),
miwa.sendMessage(from, {audio: {url:'./database/audio/promover.mp3'}, mimetype: 'audio/mp3', ptt:true}, {quoted: info})
}

if(isAutorepo) {
if(budy2 === "bot") {
reply(mess.chamandoBot(pushname, tempo))  
miwa.sendMessage(from, {audio: {url:'./database/audio/oi.mp3'}, mimetype: 'audio/mp3', ptt:true}, {quoted: info})
}
 
if(budy2.includes("bot corno")){
if(info.key.fromMe) return 
reply("Corno é você, seu animal!")
}

if(budy2.includes("adivinha meu celular") || budy2.includes("bot qual meu celular")){
miwa.sendMessage(from, {text: adivinha}, {quoted: selokawa})
}

async function identificarUrlInstagram(mensagem) {
  const regex = /(https?:\/\/(?:www\.)?instagram\.com\/(?:p|reel|tv)\/[^\s]+)/g;
  const match = mensagem.match(regex);
  if (match) {
    const url = match[0];
    const apikeyinsta = "Key";
    baixarVideoInstagram(url, apikeyinsta);
  }
}



if(budy2.includes("bom dia")) {
hora2 = Number(moment.tz('America/Sao_Paulo').format('HH'))
if(hora2 >= 6 && hora2 < 12){
setTimeout(() => {reagir(from, "☀️")}, 300)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/bomdia.m4a'}, mimetype: 'audio/mp3', ptt:true}, {quoted: info})
}; if(hora2 >= 12 && hora2 <= 18){
setTimeout(() => {reagir(from, "🍃")}, 300)
reply(`Está de tarde... 🍃`)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/boatarde.m4a'}, mimetype: 'audio/mp3', ptt:true})
}; if(hora2 >= 18 && hora2 <= 23){
setTimeout(() => {reagir(from, "🌙")}, 300)
reply(`Está de noite... 🌙`)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/boanoite.m4a'}, mimetype: 'audio/mp3', ptt:true})
}; if(hora2 >= 0 && hora2 < 6){
setTimeout(() => {reagir(from, "🌑")}, 300)
reply(`Está de madrugada... 🌑`)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/boanoite.m4a'}, mimetype: 'audio/mp3', ptt:true})
}
}

if(budy2.includes("boa tarde")) {
hora2 = Number(moment.tz('America/Sao_Paulo').format('HH'))
if(hora2 >= 12 && hora2 < 18){
setTimeout(() => {reagir(from, "🍃")}, 300)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/boatarde.m4a'}, mimetype: 'audio/mp3', ptt:true}, {quoted: info})
}; if(hora2 >= 18 && hora2 <= 23){
setTimeout(() => {reagir(from, "🌙")}, 300)
reply(`Está de noite... 🌙`)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/boanoite.m4a'}, mimetype: 'audio/mp3', ptt:true})
}; if(hora2 >= 0 && hora2 < 6){
setTimeout(() => {reagir(from, "🌑")}, 300)
reply(`Está de madrugada 🌑`)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/boanoite.m4a'}, mimetype: 'audio/mp3', ptt:true})
}; if(hora2 >= 6 && hora2 < 12){
setTimeout(() => {reagir(from, "☀️")}, 300)
reply(`Está de dia ☀️`)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/bomdia.m4a'}, mimetype: 'audio/mp3', ptt:true})
}
}

if(budy2.includes("boa noite")) {
hora2 = Number(moment.tz('America/Sao_Paulo').format('HH'))
if(hora2 >= 18 && hora2 <= 23){
setTimeout(() => {reagir(from, "🌙")}, 300)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/boanoite.m4a'}, mimetype: 'audio/mp3', ptt:true}, {quoted: info})
}; if(hora2 >= 0 && hora2 < 6){
setTimeout(() => {reagir(from, "🌑")}, 300)
}; if(hora2 >= 6 && hora2 < 12){
setTimeout(() => {reagir(from, "☀️")}, 300)
reply(`Está de dia... ☀️`)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/bomdia.m4a'}, mimetype: 'audio/mp3', ptt:true})
}; if(hora2 >= 12 && hora2 < 18){
setTimeout(() => {reagir(from, "🍃")}, 300)
reply(`Está de tarde... 🍃`)
miwa.sendMessage(from, {audio: {url:'./database/data/media/audios/boatarde.m4a'}, mimetype: 'audio/mp3', ptt:true})
}
}
}

if(isGroup && isPalavrao && isBotGroupAdmins && !SoDono && !isGroupAdmins) {
if(dataGp[0].antipalavrao.palavras.some(i => budy2.includes(i.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "")))) {
setTimeout(() => {
if(!JSON.stringify(groupMembers).includes(sender)) return 
miwa.groupParticipantsUpdate(from, [sender], 'remove');
setTimeout(() => {miwa.sendMessage(from, {delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender}})}, 500)
}, 2000);
miwa.sendMessage(from, {text: mess.permissionDenied_rUser()}, {quoted: selokawa});
}
}

if (isGroup && isSimi && budy != undefined) {
if(type == 'imageMessage') return 
if(type == 'audioMessage') return 
if(type == 'stickerMessage') return   
if(info.key.fromMe) return 
emojisList = ['🤠', '💅🏻', '🦸‍♀️', '👮‍♀️', '😹', '😸'];
await reagir(from, emojisList[Math.floor(Math.random() * emojisList.length)]);
muehe = await simih(budy);
await miwa.sendMessage(from, {text: muehe}, {quoted: selokawa}).catch(async(e) => {
reply(mess.errorResponseSimi());
});
}

if(budy2.includes("miwa pv")){
if(info.key.fromMe) return 
miwa.sendMessage(sender, {text: "oi me chamou? estou no seu PV!"},
{quoted: info})
}

if(budy2.includes("quem e boruto")){
if(info.key.fromMe) return 
reply("Irmão do Kawaki, c vc n conhece fds")
}

hora2 = moment.tz('America/Sao_Paulo').format('HH:mm:ss');

const privateCmd = (id, prefix, hora2, date, pc, cmd, porcentagem, criador, instaCriador) => {
    notcmd = `
╭┈ׅ᳝ׅ𑂳໋֕𔓕᳝ׅ┉۪࣮᪲۟۫─໋ׅ͚࠭┅᮫ׅ᳝۫❄️࣭࣪࣪┅⵿᳝ׅ۟࣪─໋͚ׅ۪֘┉᳝ׅ᪲𔓕໋۪࣪┈᩿࣪╮
❑ 🩵 *ᴘʀᴇғɪxᴏ:『 ${prefix} 』*
❑ 🩵 *ʜᴏʀᴀs: ${hora2}*
❑ 🩵 *ᴅᴀᴛᴀ: ${date}*
❑ 🩵 *ᴄᴏᴍᴀɴᴅᴏ: ${pc} não existe*
❑ 🩵 *ᴘᴏᴅᴇ sᴇʀ: ${cmd}*
❑ 🩵 *sᴇᴍᴇʟʜᴀɴᴄ̧ᴀ: ${porcentagem}%*
❑ 🩵 *ɪɴsᴛᴀ ᴅᴏɴᴏ: ${instaCriador}*
╰┈ׅ᳝ׅ𑂳໋֕𔓕᳝ׅ┉۪࣮᪲۟۫─໋ׅ͚᷂࠭┅᮫ׅ᳝۫۟❄️࣭࣪࣪┅⵿᳝ׅ۟࣪─໋͚ׅ۪֘┉᳝ׅ᪲𔓕໋۪࣪┈᩿࣪╯\n> 𝙲𝙾𝙼𝙰𝙽𝙳𝙾 𝙽𝙰𝙾 𝙴𝙽𝙲𝙾𝙽𝚃𝚁𝙰𝙳𝙾
`;
    return notcmd;
}
if (isCmd) {
setTimeout(() => { reagir(from, "❌"); }, 1);
ABC = similarityCmd(command);
 notcmd = privateCmd(sender, prefix, hora2, date, prefix + command, ABC[0].comando, ABC[0].porcentagem, criador, instaCriador);
 miwa.sendMessage(from, {
    image: { url: "https://blackstorage.store/midia/1756650747619.jpg" },
    caption: notcmd,
    footer: NomeDoBot,
    buttons: [
        {
            buttonId: prefix + "menu",
            buttonText: { displayText: "MENU" },
        },
    ],
    viewOnce: true,
    headerType: 6,
}, { quoted: info });
     await miwa.sendMessage(from, {
    audio: fs.readFileSync('./database/audio/iscmd.mp3',),
    mimetype: "audio/mpeg" // correto para mp3
}, { quoted: info });
}}}}


 nmrdn = setting.ownerNumber.replace(new RegExp("[()+-/ +/]", "gi"), "") + `@s.whatsapp.net`;


async function forTemporarypremium() {
if(premium.length > 0) {
for (y of premium) {
if(y.save != Number(moment.tz('America/Sao_Paulo').format('DD'))) {
y.save = Number(moment.tz('America/Sao_Paulo').format('DD'));
fs.writeFileSync("./database/usuarios/premium.json", JSON.stringify(premium));
if(y.infinito == false) {
if(y.dias > 1) {
y.dias -= 1;
fs.writeFileSync("./database/usuarios/premium.json", JSON.stringify(premium));
} else {
miwa.sendMessage(y.id, {text: `⚠️ *ATENÇÃO!* Seus dias como usuário premium acabam de terminar, para realizar a renovação entre em contato com o número abaixo:\n• Contato: *http://wa.me/${nmrdn.split('@')[0]}*\n––\n• Desde já muito obrigado pela atenção, desculpe-me o incômodo.\n• *Essa mensagem é automática*, caso seja um engano entre em contato com número acima e saiba mais!`});
AB = premium.map(b => b.id).indexOf(y.id);
premium.splice(AB, 1);
fs.writeFileSync("./database/usuarios/premium.json", JSON.stringify(premium));
}
}
}
}
}
}

forTemporarypremium().catch((error) => {console.log(error)});

async function timeRentOficial() {
if(aluguel.length > 0) {
for(x of aluguel) {
if(x.save != Number(moment.tz('America/Sao_Paulo').format('DD')) && x.cortesia == false) {
if(x.tempo > 1) {
if(Number(x.tempo) === 8 || Number(x.tempo) === 4 || Number(x.tempo) === 3 || Number(x.tempo) === 2) return miwa.sendMessage(x.cliente, {text: `😿⚠️ Olá, acabo de verificar que nosso contrato no grupo *${aluguel[aluguel.map(m => m.id).indexOf(x.id)].nome}* termina em ${Number(x.tempo) === 8 ? `1 semana (7 dias)` : Number(x.tempo) !== 2 ? `${x.tempo - 1} dias` : `24 horas (amanhã)`}...\n• Não deixe de fechar contrato novamente com nossa equipe! *Qualquer dúvida, entre em contato com meu proprietário.*`});
x.save = Number(moment.tz('America/Sao_Paulo').format('DD'))
x.tempo -= 1
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2))
} else {
miwa.sendMessage(x.id, {text: `*O tempo limite deste grupo acabou!😿💔* Para a renovação do contrato entre em contato com o meu dono: *wa.me/${nmrdn.split('@')[0]}*`});
miwa.sendMessage(nmrdn, {text: `🤓🗑️ Só passando pra avisar que o tempo limite do grupo *${x.nome}* expirou agora... Visto que o(a) *@${x.cliente.split('@')[0]}* não renovou o contrato, eu saí do grupo dele(a) e apaguei os registros! 🤍`, mentions: [x.cliente]});
findGroupRG = grupos.map(i => i.id).indexOf(x.id);
grupos.splice(findGroupRG, 1)
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
findGroupRent = aluguel.map(i => i.id).indexOf(x.id);
aluguel.splice(findGroupRent, 1);
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2))
await sleep(4000);
await miwa.groupLeave(x.id);
}
}
}
}
}

// Comando para ativar/desativar
async function comandosAntiBot(m, miwa, SoDono) {
    const from = m.key.remoteJid;
    const isGroup = from.endsWith('@g.us');
    const sender = m.key.participant || m.key.remoteJid;
    const comando = m.message?.conversation || m.message?.extendedTextMessage?.text || '';

    if (!isGroup || !comando.startsWith('antibot')) return;

    if (sender.split('@')[0] !== SoDono) {
        return miwa.sendMessage(from, { text: '⚠️ Apenas o dono do bot pode ativar ou desativar o anti-bot.' });
    }

    if (comando.includes('on')) {
        antiBotAtivado[from] = true;
        miwa.sendMessage(from, { text: '✅ Função anti-bot ativada neste grupo.' });
    } else if (comando.includes('off')) {
        delete antiBotAtivado[from];
        miwa.sendMessage(from, { text: '❌ Função anti-bot desativada neste grupo.' });
    } else {
        miwa.sendMessage(from, { text: 'Use: .antibot on ou .antibot off' });
    }
}


timeRentOficial().catch((error) => {console.log(error)});

const downloadPhoto = async (m, link) => {
  try {
    const response = await axios.get(link, { responseType: 'arraybuffer' });
    const buffer = Buffer.from(response.data, 'binary');
    const media = await miwa.sendMessage(m.from, buffer, MessageType.image, {
      caption: 'Foto baixada com sucesso!',
    });
    miwa.sendMessage(m.from, 'Foto enviada com sucesso!', MessageType.text);
  } catch (error) {
    console.error(error);
    miwa.sendMessage(m.from, 'Erro ao baixar ou enviar a foto!', MessageType.text);
  }
};

const handler = async (m) => {
  if (m.type === 'text' && m.text.startsWith('http')) {
    const link = m.text;
    const isPhotoLink = link.endsWith('.jpg') || link.endsWith('.png') || link.endsWith('.jpeg');
    if (isPhotoLink) {
      const buttons = [
        { buttonId: 'baixar', buttonText: { displayText: 'Baixar e enviar' }, type: 1 },
        { buttonId: 'cancelar', buttonText: { displayText: 'Cancelar' }, type: 1 },
      ];
      const buttonMessage = {
        contentText: 'Você gostaria de baixar e enviar essa foto?',
        footerText: 'Escolha uma opção',
        buttons,
        headerType: 1,
      };
      const sendMsg = await miwa.sendMessage(m.from, buttonMessage, MessageType.buttonsMessage);
      conn.on('button-press', async (button) => {
        if (button.buttonId === 'baixar') {
          await downloadPhoto(m, link);
        } else if (button.buttonId === 'cancelar') {
          miwa.sendMessage(m.from, 'Operação cancelada!', MessageType.text);
        }
      });
    }
  }
};

async function forRentCourtesy() {
if(aluguel.length > 0) {
for(x of aluguel) {
if(x.save != Number(moment.tz('America/Sao_Paulo').format('HH')) && x.cortesia == true) {
if(x.tempo > 0) {
x.save = Number(moment.tz('America/Sao_Paulo').format('HH'));
x.tempo -= 1
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2));
} else {
miwa.sendMessage(x.id, {text: `🤍💳 *O cartão cortesia 24h deste grupo expirou!* Caso se veja interessado em nossos serviços, favor entrar em contato com meu dono: *wa.me/${setting.ownerNumber}*`})
miwa.sendMessage(nmrdn, {text: `🤓🗑️Só passando pra avisar que o cartão cortesia do grupo *${x.nome}* expirou agora... Visto que não houve alteração em meus registros, eu saí do grupo e apaguei os data! 🤍`});
grupos.splice(grupos.map(i => i.id).indexOf(x.id), 1);
fs.writeFileSync("./database/grupos/aluguel/grupos.json", JSON.stringify(grupos, null, 2))
aluguel.splice(aluguel.map(i => i.id).indexOf(x.id), 1);
fs.writeFileSync("./database/grupos/aluguel/aluguel.json", JSON.stringify(aluguel, null, 2));
await sleep(4000);
await miwa.groupLeave(x.id);
}
}
}
}
}

forRentCourtesy().catch((error) => {console.log(error)});

startFunctionNaga().catch(async(error) => {
if(JSON.stringify(error).includes(API_KEY_MIWA)) {} else if(String(error).includes("Erro: aborted")) {
fileStart = require.resolve("./miwa-call.js");
delete require.cache[fileStart];
require(fileStart);
} else if(String(error).includes("nativeFlowResponseMessage")) {
} else { 
return console.log('O servidor-geral caiu ou não foi possivel executar esta ação.', error);
}
})
}
}


fs.watchFile(require.resolve(__filename), () => {
    fs.unwatchFile(require.resolve(__filename));
    console.log(colors.red(`Alterações salvas - '${__filename}'`));
    delete require.cache[require.resolve(__filename)]
    require(require.resolve(__filename))
})

module.exports = startmiwa;