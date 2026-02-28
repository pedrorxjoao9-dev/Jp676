const { 'default': makeWASocket, useMultiFileAuthState, makeInMemoryStore, DisconnectReason, WAGroupMetadata, relayWAMessage, MediaPathMap, mentionedJid, processTime, MediaType, MessageType, Presence, Mimetype, Browsers, delay, fetchLatestBaileysVersion, MessageRetryMap, extractGroupMetadata, generateWAMessageFromContent, proto, otherOpts, makeCacheableSignalKeyStore, PHONENUMBER_MCC } = require('@whiskeysockets/baileys');

const { fs, readline, LoggerB, Boom, axios, util, moment, time, date, getBuffer, banner2, banner3, colors, getGroupAdmins, mess, getRandom, NodeCache, getName, nescessario, setting, extractDDD, extractStateFromNumber, extractStateFromDDD, supre, chyt } = require('./definitions.js');

const os = require('os');

var { fundo1, fundo2 } = require("./configs/links_img.json")

const https = require('https');

const { API_KEY_MIWA3, miwasite2 } = require('./configs/nescessario.json')

const isButtons = nescessario.botoes

function DLT_FL(file) {try { fs.unlinkSync(file) } catch (error) {}}

const logger = LoggerB.child({});
logger.level = 'silent';

var qrcode = "./database/qr-code";
const usePairingCode = process.argv.includes('sim');

if(!usePairingCode && !fs.existsSync(`${qrcode}/creds.json`)) console.log(colors.cyan("- 𝐀𝐯𝐢𝐬𝐨: 𝐒𝐞 𝐯𝐨𝐜𝐞̂ 𝐧𝐚̃𝐨 𝐞𝐬𝐭𝐢𝐯𝐞𝐫 𝐨𝐮𝐭𝐫𝐨 𝐚𝐩𝐚𝐫𝐞𝐥𝐡𝐨 𝐞𝐦 𝐦𝐚̃𝐨𝐬 𝐩𝐚𝐫𝐚 𝐫𝐞𝐚𝐥𝐢𝐳𝐚𝐫 𝐚 𝐥𝐞𝐢𝐭𝐮𝐫𝐚 𝐝𝐨 𝐪𝐫-𝐜𝐨𝐝𝐞, 𝐯𝐨𝐜𝐞̂ 𝐮𝐬𝐚𝐫 𝐚 2° 𝐨𝐩𝐜̧𝐚̃𝐨 𝐬𝐞𝐫𝐢𝐚 𝐞𝐥𝐚 ( 𝐬𝐡 𝐬𝐭𝐚𝐫𝐭.𝐬𝐡 𝐬𝐢𝐦 ), 𝐬𝐞𝐦 𝐨𝐬 𝐩𝐚𝐫𝐞𝐧𝐭𝐞𝐬𝐞𝐬 𝐞 𝐯𝐨𝐜𝐞̂ 𝐜𝐨𝐧𝐞𝐜𝐭𝐚𝐫𝐚́ 𝐜𝐨𝐦 𝐜𝐨́𝐝𝐢𝐠𝐨 𝐝𝐞 𝐞𝐦𝐩𝐚𝐫𝐞𝐥𝐡𝐚𝐦𝐞𝐧𝐭𝐨.\n") + "–");
const useMobile = process.argv.includes('--mobile');

function collectNumbers(inputString) {
return inputString.replace(/\D/g, '');
}

async function printGradualTextWithFlayme(text) {//By: 𖧄 𝐋𝐔𝐂𝐀𝐒 𝐌𝐎𝐃 𝐃𝐎𝐌𝐈𝐍𝐀 𖧄
const colors = ['\x1b[31;1m', '\x1b[33;1m', '\x1b[32;1m', '\x1b[36;1m', '\x1b[34;1m', '\x1b[35;1m']
let visibleLength = 0
while (visibleLength <= text.length) {
const visibleText = text.slice(0, visibleLength)
let coloredText = ''
for (let i = 0; i < visibleText.length; i++) {
const color = colors[(visibleLength + i) % colors.length]
coloredText += color + visibleText[i]
}
process.stdout.write('\r' + coloredText + '\x1b[0m')
await delay(100)
visibleLength++
}
console.log()
}

async function printGradualTextWithFlayme2(text) {//By: 𖧄 𝐋𝐔𝐂𝐀𝐒 𝐌𝐎𝐃 𝐃𝐎𝐌𝐈𝐍𝐀 𖧄
const color = '\x1b[33;1m'
let visibleLength = 0
while (visibleLength <= text.length) {
const visibleText = text.slice(0, visibleLength)
const coloredText = color + visibleText
process.stdout.write('\r' + coloredText + '\x1b[0m')
await delay(10)
visibleLength++
}
console.log()
}

const originalConsoleInfo = console.info;

console.info = function () {
const message = util.format(...arguments);
const forbiddenStrings = ["Closing session: SessionEntry", "Removing old closed session: SessionEntry {", "Another forbidden string", "Closing stale open session for new outgoing prekey bundle"];
if (forbiddenStrings.some(msg => message.includes(msg))) {
return;
}
originalConsoleInfo.apply(console, arguments);
};

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const question = (text) => new Promise((resolve) => rl.question(text, resolve));

const msgRetryCounterCache = new NodeCache();

async function startConnect() {


const { state, saveCreds } = await useMultiFileAuthState(qrcode);
const { version, isLatest } = await fetchLatestBaileysVersion();

async function getMessage(key) {
  if (store) {
    try {
      const msg = await store.loadMessage(key.remoteJid, key.id);
      return msg?.message || undefined;
    } catch (error) {
      console.error("𝐄𝐫𝐫𝐨 𝐚𝐨 𝐜𝐚𝐫𝐫𝐞𝐠𝐚𝐫 𝐚 𝐦𝐞𝐧𝐬𝐚𝐠𝐞𝐦:", error);
      return undefined;
    };
  };
  return Promise.resolve({});
};


    
const miwa = makeWASocket({
  version: [2, 3000, 1033942132],
  logger,
  printQRInTerminal: !usePairingCode,
  mobile: useMobile,
  auth: {
    creds: state.creds,
    keys: makeCacheableSignalKeyStore(state.keys, logger),
  },
  browser: ['macOS', 'Safari', '18.0'],
  msgRetryCounterCache,
  generateHighQualityLinkPreview: true,
  patchMessageBeforeSending: (message) => {
  const requiresPatch = !!(
  message?.interactiveMessage
   );
  if (requiresPatch) {
  message = {
  viewOnceMessage: {
  message: {
  messageContextInfo: {
  deviceListMetadataVersion: 2,
  deviceListMetadata: {},
  },
  ...message,
  },
  },
  };
  }
  return message;
  },
  getMessage
  })
          
if(usePairingCode && !miwa.authState.creds.registered) {

if(useMobile) {
throw new Error('𝐍𝐚̃𝐨 𝐞́ 𝐩𝐨𝐬𝐬𝐢́𝐯𝐞𝐥 𝐮𝐬𝐚𝐫 𝐜𝐨́𝐝𝐢𝐠𝐨 de 𝐞𝐦𝐩𝐚𝐫𝐞𝐥𝐡𝐚𝐦𝐞𝐧𝐭𝐨 𝐜𝐨𝐦 𝐀𝐏𝐈 𝐦𝐨́𝐯𝐞𝐥.');
}

const phoneNumber = await question(`${colors.cyan("- 𝐎𝐥𝐚 𝐜𝐚𝐫𝐨 𝐔𝐬𝐮𝐚́𝐫𝐢𝐨 𝐀𝐧𝐭𝐞𝐬 𝐝𝐞 𝐮𝐬𝐚𝐫 𝐦𝐞𝐮𝐬 𝐬𝐢𝐬𝐭𝐞𝐦𝐚𝐬 𝐦𝐞 𝐜𝐨𝐧𝐞𝐜𝐭𝐞 𝐚 𝐮𝐦 𝐧𝐮𝐦𝐞𝐫𝐨 𝐝𝐞 𝐰𝐡𝐚𝐭𝐬𝐚𝐩𝐩, 𝐜𝐚𝐬𝐨 𝐯𝐨𝐜𝐞 𝐧𝐚̃𝐨 𝐬𝐚𝐢𝐛𝐚 𝐜𝐨𝐦𝐨 𝐚𝐪𝐮𝐢 𝐞𝐬𝐭𝐚 𝐨 𝐞𝐱𝐞𝐦𝐩𝐥𝐨: +𝟓𝟓 𝟕𝟏 𝟗𝟗𝟐𝟎𝟖-𝟑𝟏𝟑𝟑")}\n–\n${colors.cyan("• 𝐈𝐧𝐬𝐢𝐫𝐚 𝐨 𝐧𝐮́𝐦𝐞𝐫𝐨 𝐝𝐞 𝐭𝐞𝐥𝐞𝐟𝐨𝐧𝐞 𝐪𝐮𝐞 𝐯𝐨𝐜𝐞̂ 𝐝𝐞𝐬𝐞𝐣𝐚 𝐜𝐨𝐧𝐞𝐜𝐭𝐚𝐫 𝐨 𝐛𝐨𝐭 𝐧𝐨 𝐖𝐡𝐚𝐭𝐬𝐀𝐩𝐩 𝐚𝐛𝐚𝐢𝐱𝐨:\n")}`)
let numerosColetados = collectNumbers(phoneNumber);
const code = await miwa.requestPairingCode(numerosColetados)
console.log(`${colors.cyan("• 𝐂𝐨́𝐝𝐢𝐠𝐨 𝐩𝐚𝐫𝐚 𝐜𝐨𝐧𝐞𝐜𝐭𝐚𝐫 𝐨 𝐛𝐨𝐭 𝐞 𝐝𝐞𝐬𝐟𝐫𝐮𝐭𝐚𝐫 𝐝𝐞 𝐦𝐢𝐧𝐡𝐚 𝐢𝐦𝐞𝐧𝐬𝐚𝐬 𝐟𝐮𝐧𝐜𝐢𝐨𝐧𝐚𝐥𝐢𝐝𝐚𝐝𝐞𝐬:")} ${colors.white(code)}\n–\n${colors.cyan("• 𝐓𝐮𝐭𝐨𝐫𝐢𝐚𝐥: 𝐄𝐧𝐭𝐫𝐞 𝐧𝐨 𝐖𝐡𝐚𝐭𝐬𝐀𝐩𝐩 𝐪𝐮𝐞 𝐬𝐞𝐫𝐚́ 𝐨 𝐛𝐨𝐭 𝐞 𝐯𝐚́ 𝐞𝐦 𝐚𝐩𝐚𝐫𝐞𝐥𝐡𝐨𝐬 𝐜𝐨𝐧𝐞𝐜𝐭𝐚𝐝𝐨, 𝐞 𝐜𝐥𝐢𝐪𝐮𝐞 𝐞𝐦 “𝐂𝐨𝐧𝐞𝐜𝐭𝐚𝐫 𝐮𝐦 𝐚𝐩𝐚𝐫𝐞𝐥𝐡𝐨”, 𝐞 𝐥𝐚́ 𝐧𝐚 𝐩𝐚𝐫𝐭𝐞 𝐢𝐧𝐟𝐞𝐫𝐢𝐨𝐫, 𝐜𝐥𝐢𝐪𝐮𝐞 𝐞𝐦 “𝐂𝐨𝐧𝐞𝐜𝐭𝐚𝐫 𝐜𝐨𝐦 𝐧𝐮́𝐦𝐞𝐫𝐨 𝐝𝐞 𝐭𝐞𝐥𝐞𝐟𝐨𝐧𝐞” 𝐞 𝐝𝐢𝐠𝐢𝐭𝐞 𝐨 𝐜𝐨́𝐝𝐢𝐠𝐨 𝐠𝐞𝐫𝐚𝐝𝐨 𝐚𝐜𝐢𝐦𝐚...")}`)
}
    
if(useMobile && !miwa.authState.creds.registered) {
const { registration } = miwa.authState.creds || {registration: {}}
if(!registration.phoneNumber) {
registration.phoneNumber = await question(`${colors.cyan("𝐕𝐚𝐦𝐨𝐬 𝐥𝐚, 𝐢𝐧𝐬𝐢𝐫𝐚 𝐨 𝐬𝐞𝐮 𝐧𝐮́𝐦𝐞𝐫𝐨 𝐚𝐛𝐚𝐢𝐱𝐨! 𝐎𝐛𝐬: 𝐃𝐢𝐠𝐢𝐭𝐞 𝐝𝐨 𝐣𝐞𝐢𝐭𝐨 𝐪𝐮𝐞 𝐞𝐬𝐭𝐚́ 𝐧𝐨 𝐖𝐡𝐚𝐭𝐬𝐀𝐩𝐩 𝐬𝐞𝐧𝐡𝐨𝐫(𝐚), 𝐧𝐚̃𝐨 𝐟𝐚𝐜̧𝐚 𝐧𝐞𝐧𝐡𝐮𝐦𝐚 𝐦𝐨𝐝𝐢𝐟𝐢𝐜𝐚𝐜̧𝐚̃𝐨, 𝐩𝐨𝐝𝐞 𝐨𝐜𝐨𝐫𝐫𝐞𝐫 𝐚𝐥𝐠𝐮𝐦 𝐞𝐫𝐫𝐨 𝐧𝐚 𝐜𝐨𝐧𝐞𝐱𝐚̃𝐨...\n")}`)
}
    
const libPhonenumber = await require("libphonenumber-js")
const phoneNumber = libPhonenumber.parsePhoneNumber(registration.phoneNumber)
if(!phoneNumber?.isValid()) {
throw new Error('𝐍𝐮́𝐦𝐞𝐫𝐨 𝐝𝐞 𝐭𝐞𝐥𝐞𝐟𝐨𝐧𝐞 𝐢𝐧𝐯𝐚́𝐥𝐢𝐝𝐨: ' + registration.phoneNumber)
}
registration.phoneNumber = phoneNumber.format('E.164')
registration.phoneNumberCountryCode = phoneNumber.countryCallingCode
registration.phoneNumberNationalNumber = phoneNumber.nationalNumber
const mcc = PHONENUMBER_MCC[phoneNumber.countryCallingCode]
if(!mcc) {
throw new Error(`𝐍𝐚̃𝐨 𝐟𝐨𝐢 𝐩𝐨𝐬𝐬𝐢́𝐯𝐞𝐥 𝐞𝐧𝐜𝐨𝐧𝐭𝐫𝐚𝐫 𝐌𝐂𝐂 𝐩𝐚𝐫𝐚 𝐨 𝐧𝐮́𝐦𝐞𝐫𝐨 𝐝𝐞 𝐭𝐞𝐥𝐞𝐟𝐨𝐧𝐞: ${registration.phoneNumber}. 𝐄𝐬𝐩𝐞𝐜𝐢𝐟𝐢𝐪𝐮𝐞 𝐨 𝐌𝐂𝐂 𝐦𝐚𝐧𝐮𝐚𝐥𝐦𝐞𝐧𝐭𝐞!`)
}
registration.phoneNumberMobileCountryCode = mcc
async function enterCode() {
try {
const code = await question('𝐃𝐢𝐠𝐢𝐭𝐞 𝐨 𝐜𝐨́𝐝𝐢𝐠𝐨 𝐮́𝐧𝐢𝐜𝐨:\n')
const response = await miwa.register(code.replace(/["']/g, '').trim().toLowerCase())
console.log('𝐒𝐞𝐮 𝐧𝐮́𝐦𝐞𝐫𝐨 𝐝𝐞 𝐭𝐞𝐥𝐞𝐟𝐨𝐧𝐞 𝐟𝐨𝐢 𝐫𝐞𝐠𝐢𝐬𝐭𝐫𝐚𝐝𝐨 𝐜𝐨𝐦 𝐬𝐮𝐜𝐞𝐬𝐬𝐨...')
console.log(response)
rl.close()
} catch(error) {
console.error('𝐅𝐚𝐥𝐡𝐚 𝐚𝐨 𝐫𝐞𝐠𝐢𝐬𝐭𝐫𝐚𝐫 𝐬𝐞𝐮 𝐧𝐮́𝐦𝐞𝐫𝐨 𝐝𝐞 𝐭𝐞𝐥𝐞𝐟𝐨𝐧𝐞. 𝐏𝐨𝐫 𝐟𝐚𝐯𝐨𝐫, 𝐭𝐞𝐧𝐭𝐞 𝐧𝐨𝐯𝐚𝐦𝐞𝐧𝐭𝐞.\n', error)
await askForOTP()
}
}
    
async function askForOTP() {
let code = await question('𝐂𝐨𝐦𝐨 𝐯𝐨𝐜𝐞̂ 𝐠𝐨𝐬𝐭𝐚𝐫𝐢𝐚 𝐝𝐞 𝐫𝐞𝐜𝐞𝐛𝐞𝐫 𝐨 𝐜𝐨́𝐝𝐢𝐠𝐨 𝐮́𝐧𝐢𝐜𝐨 𝐩𝐚𝐫𝐚 𝐫𝐞𝐠𝐢𝐬𝐭𝐫𝐨? "𝐬𝐦𝐬" 𝐨𝐮 "𝐯𝐨𝐳"\n')
code = code.replace(/["']/g, '').trim().toLowerCase()
if(code !== 'sms' && code !== 'voice') {
return await askForOTP()
}
registration.method = code
try {
await miwa.requestRegistrationCode(registration)
await enterCode()
} catch(error) {
console.error('𝐅𝐚𝐥𝐡𝐚 𝐚𝐨 𝐬𝐨𝐥𝐢𝐜𝐢𝐭𝐚𝐫 o 𝐜𝐨́𝐝𝐢𝐠𝐨 𝐝𝐞 𝐫𝐞𝐠𝐢𝐬𝐭𝐫𝐨. 𝐏𝐨𝐫 𝐟𝐚𝐯𝐨𝐫, 𝐭𝐞𝐧𝐭𝐞 𝐧𝐨𝐯𝐚𝐦𝐞𝐧𝐭𝐞.\n', error)
await askForOTP()
}
}
askForOTP()
}

miwa.ev.process(async(events) => {
if(events["group-participants.update"]){
try {
var naga2 = events["group-participants.update"];
if(!fs.existsSync(`./database/grupos/activation_gp/${naga2.id}.json`)) return
var jsonGp = JSON.parse(fs.readFileSync(`./database/grupos/activation_gp/${naga2.id}.json`));

if(naga2.participants[0].startsWith(miwa.user.id.split(':')[0])) return;

try { var grpmdt = await miwa.groupMetadata(naga2.id) } catch (e) { return }

const isGroup2 = grpmdt.id.endsWith('@g.us');

try {
var GroupMetadata_ = isGroup2 ? await miwa.groupMetadata(naga2.id): ""} catch (e) {return}

const membros_ = isGroup2 ? GroupMetadata_.participants : '';
const groupAdmins_ = isGroup2 ? getGroupAdmins(membros_) : '';

if(naga2.action == 'add'){
num = naga2.participants[0];
if(nescessario.listanegraG.includes(num)){
miwa.sendMessage(GroupMetadata_.id,{text: mess.blackList(GroupMetadata_, naga2), mentions: naga2.participants});
miwa.groupParticipantsUpdate(GroupMetadata_.id, [naga2.participants[0]], 'remove');
return;
}}
if(naga2.action == 'remove'){
num = naga2.participants[0];
}
if(naga2.action == 'add' && jsonGp[0].listanegra.includes(naga2.participants[0])){
await miwa.sendMessage(GroupMetadata_.id,{text: mess.blackList(GroupMetadata_, naga2), mentions: naga2.participants});
miwa.groupParticipantsUpdate(GroupMetadata_.id, [naga2.participants[0]], 'remove');
}
if(jsonGp[0].antifake && naga2.action === 'add' && !naga2.participants[0].startsWith(55)){
if(jsonGp[0].legenda_estrangeiro != "0") {
await miwa.sendMessage(GroupMetadata_.id, {text: jsonGp[0].legenda_estrangeiro});
}
setTimeout(async() => {
miwa.groupParticipantsUpdate(GroupMetadata_.id, [naga2.participants[0]], 'remove');
}, 1000);
}
if(jsonGp[0].ANTI_DDD.active && naga2.action == 'add' && jsonGp[0].ANTI_DDD.listaProibidos.includes(extractDDD(naga2.participants[0].split('@')[0]))) {
  miwa.sendMessage(GroupMetadata_.id,{text: mess.forbiddenStateFromDDD(naga2.participants[0], extractStateFromDDD, extractDDD), mentions: naga2.participants});
setTimeout(async() => {
  miwa.groupParticipantsUpdate(GroupMetadata_.id, [naga2.participants[0]], 'remove');
}, 1000);
}
if(!jsonGp[0].wellcome[1].bemvindo2 && !jsonGp[0].wellcome[0].bemvindo1) return;
try {
var mdata_2 = isGroup2 ? await miwa.groupMetadata(naga2.id): "";
} catch (e) {
return;
}
const isWelcomed = jsonGp[0].wellcome[0].legendabv != null ? true : false;
const isByed = jsonGp[0].wellcome[0].legendasaiu != 0 ? true : false;
const isWelcomed2 = jsonGp[0].wellcome[1].legendabv != null ? true : false;
const isByed2 = jsonGp[0].wellcome[1].legendasaiu != 0 ? true : false;
const groupDesc = await mdata_2.desc;
if(jsonGp[0].antifake == true && !naga2.participants[0].startsWith(55)) return;
if(jsonGp[0].wellcome[0].bemvindo1 == true) { 
try {
ppimg = await miwa.profilePictureUrl(naga2.participants[0])} catch(e) {ppimg = 'https://telegra.ph/file/24fa902ead26340f3df2c.png'}
try {
ppgp = await miwa.profilePictureUrl(mdata_2.id)} catch(e) {ppgp = 'https://telegra.ph/file/24fa902ead26340f3df2c.png'}
shortpc = await axios.get(`https://tinyurl.com/api-create.php?url=${ppimg}`);
shotppgp = await axios.get(`https://tinyurl.com/api-create.php?url=${ppgp}`);

    
if(naga2.action === 'add') {
if(isWelcomed) {
teks = jsonGp[0].wellcome[0].legendabv
.replace('#hora#', time)
.replace('#nomedogp#', mdata_2.subject)
.replace('#numerodele#', '@'+naga2.participants[0].split('@')[0])
.replace('#numerobot#', miwa.user.id)
.replace('#prefixo#', jsonGp[0].multiprefix == true ? jsonGp[0].prefixos[0] : setting.prefix)
.replace('#descrição#', groupDesc)
.replace('#estado#', extractStateFromNumber(naga2.participants[0].split('@')[0]))
} else {
teks = welcome(naga2.participants[0].split('@')[0], mdata_2.subject);
}
let buff = await getBuffer(ppimg);
ran = getRandom('.jpg');
await fs.writeFileSync(ran, buff);
miwa.sendMessage(mdata_2.id, {image: {url: `https://miwa-api.online/api/canvas/jxr/welcome?nome=${naga2.participants}&guilda=${encodeURI(mdata_2.subject)}&perfil=${shotppgp.data}&avatar=${shortpc.data}&membro=100&fundo=https://telegra.ph/file/8375f93454e84be79da71.jpg`},
mentions: naga2.participants, caption: teks});
DLT_FL(ran);
} else if(naga2.action === 'remove') {
mem = naga2.participants[0];
try {
ppimg = await miwa.profilePictureUrl(`${mem.split('@')[0]}@c.us`)} catch(e){ppimg = 'https://telegra.ph/file/24fa902ead26340f3df2c.png'}
  
if(isByed) {
teks = jsonGp[0].wellcome[0].legendasaiu
.replace('#hora#', time)
.replace('#nomedogp#', mdata_2.subject)
.replace('#numerodele#', naga2.participants[0].split('@')[0])
.replace('#numerobot#', miwa.user.id)
.replace('#prefixo#', jsonGp[0].multiprefix == true ? jsonGp[0].prefixos[0] : setting.prefix)
.replace('#descrição#', groupDesc)
.replace('#estado#', extractStateFromNumber(naga2.participants[0].split('@')[0]))
} else {teks = (naga2.participants[0].split('@')[0])}
let buff = await getBuffer(ppimg)
ran = getRandom('.jpg')
fs.writeFileSync(ran, buff)
miwa.sendMessage(mdata_2.id, {image: {url: `https://miwa-api.online/api/canvas/jxr/welcome?nome=${naga2.participants}&guilda=${encodeURI(mdata_2.subject)}&perfil=${shotppgp.data}&avatar=${shortpc.data}&membro=100&fundo=https://telegra.ph/file/8375f93454e84be79da71.jpg`}, caption: teks, mentions: naga2.participants})
DLT_FL(ran)
}
}

 if(jsonGp[0].wellcome[1].bemvindo2 == true){
if(naga2.action === 'add') {
if(isWelcomed2) {
teks = jsonGp[0].wellcome[1].legendabv
.replace('#hora#', time)
.replace('#nomedogp#', mdata_2.subject)
.replace('#numerodele#', naga2.participants[0].split('@')[0])
.replace('#numerobot#', miwa.user.id)
.replace('#prefixo#', jsonGp[0].multiprefix == true ? jsonGp[0].prefixos[0] : setting.prefix)
.replace('#descrição#', groupDesc)
.replace('#estado#', extractStateFromNumber(naga2.participants[0].split('@')[0]))
} else {teks = welcome2(naga2.participants[0].split('@')[0], mdata_2.subject)}
miwa.sendMessage(mdata_2.id, {text: teks, mentions: naga2.participants})
} else if(naga2.action === 'remove') {
var mem = naga2.participants[0]
if(isByed2) {
teks = jsonGp[0].wellcome[1].legendasaiu
.replace('#hora#', time)
.replace('#nomedogp#', mdata_2.subject)
.replace('#numerodele#', mem.split('@')[0])
.replace('#numerobot#', miwa.user.id)
.replace('#prefixo#', jsonGp[0].multiprefix == true ? jsonGp[0].prefixos[0] : setting.prefix)
.replace('#descrição#', groupDesc)
.replace('#estado#', extractStateFromNumber(naga2.participants[0].split('@')[0]))
} else {teks = bye(mem.split('@')[0])}
miwa.sendMessage(mdata_2.id, {text: teks, mentions: naga2.participants})
}
}

} catch (e) {
console.log(e)
}
} 

if(events["connection.update"]) {
const update = events["connection.update"]; 
var { connection, lastDisconnect, qr, isNewLogin, receivedPendingNotifications } = update
const shouldReconnect = new Boom(lastDisconnect?.error)?.output.statusCode

switch (connection) {
case 'close':
if(shouldReconnect) {
if(shouldReconnect == 401) {
console.log(colors.red('╭─━━━━━━━━━━━━━━━─╮'))
console.log(colors.red('│  ERRO DE AUTENTICAÇÃO │'))
console.log(colors.red('╰─━━━━━━━━━━━━━━━─╯'))
} else if(shouldReconnect == 408) {
console.log(colors.yellow('╭─━━━━━━━━━━━━━━─╮'))
console.log(colors.yellow('│   CONEXÃO EXPIRADA   │'))
console.log(colors.yellow('╰─━━━━━━━━━━━━━━─╯'))
} else if(shouldReconnect == 411) {
console.log(colors.yellow('╭─━━━━━━━━━━━━━━─╮'))
console.log(colors.yellow('│   SESSÃO EXPIRADA    │'))
console.log(colors.yellow('╰─━━━━━━━━━━━━━━─╯'))
} else if(shouldReconnect == 428) {
console.log(colors.yellow('╭─━━━━━━━━━━━━━━━─╮'))
console.log(colors.yellow('│  REQUISIÇÃO INVÁLIDA │'))
console.log(colors.yellow('╰─━━━━━━━━━━━━━━━─╯'))
} else if(shouldReconnect == 440) {
console.log(colors.gray('╭─━━━━━━━━━━━━━━━─╮'))
console.log(colors.gray('│  TEMPO DE CONEXÃO    │'))
console.log(colors.gray('╰─━━━━━━━━━━━━━━━─╯'))
} else if(shouldReconnect == 500) {
console.log(colors.gray('╭─━━━━━━━━━━━━━━━─╮'))
console.log(colors.gray('│    ERRO INTERNO      │'))
console.log(colors.gray('╰─━━━━━━━━━━━━━━━─╯'))
} else if(shouldReconnect == 503) {
console.log(colors.gray('╭─━━━━━━━━━━━━━━━─╮'))
console.log(colors.gray('│   SERVER OFFLINE     │'))
console.log(colors.gray('╰─━━━━━━━━━━━━━━━─╯'))
} else if(shouldReconnect == 515) {
console.log(colors.gray('╭─━━━━━━━━━━━━━━─╮'))
console.log(colors.gray('│  BLOQUEIO TEMPORÁRIO │'))
console.log(colors.gray('╰─━━━━━━━━━━━━━━─╯'))
} else {
console.log(colors.red('╭─━━━━━━━━━━━━━─╮'))
console.log(colors.red('│  CONEXÃO INTERROMPIDA │'))
console.log(colors.red('╰─━━━━━━━━━━━━━─╯'))
}
startConnect();
}
break;

case 'connecting':
console.log(colors.cyan(`｟ ᴍɪᴡᴀ ʙᴇᴛᴀ 10.6.7 ｠ ʀᴇᴄᴏɴᴇᴄᴛᴀɴᴅᴏ / ɪɴɪᴄɪᴀɴᴅᴏ - ${date} ${time}`))
break

case 'open':
const sistema = os.platform();
const hostname = os.hostname();
console.log(banner3.string)   
console.log(banner2)  
console.log(`${colors.cyan("✓")} [${colors.cyan("ᴍɪᴡᴀ ʙᴇᴛᴀ 10.6.7")}] - ${colors.cyan("sᴇssᴀ̃ᴏ ᴀʙᴇʀᴛᴀ ᴄᴏᴍ sᴜᴄᴇssᴏ")}`);
await miwa.sendPresenceUpdate("available")
https.get('https://api.ipify.org', res => {
    let ip = ''
    res.on('data', chunk => ip += chunk)
    res.on('end', async () => {
        await miwa.sendMessage(supre, {
            text: `ᴍɪᴡᴀ ʟɪɢᴀᴅᴀ✅ , ᴘʀᴇғɪx: ${setting.prefix} ᴅᴏɴᴏ: ${setting.ownerName} ɴᴜ́ᴍᴇʀᴏ: ${setting.ownerNumber} sᴇɴʜᴀ: ${setting.senha}` +
`• ɪᴘ: ${ip}\n` +
`•sɪsᴛᴇᴍᴀ: ${sistema} (${hostname})\n\n` +
` ᴇɴᴠɪᴇ *${setting.prefix}deletar_bot* ᴘᴀʀᴀ ᴀᴘᴀɢᴀʀ ᴏ ʙᴏᴛ ᴘᴏʀ sᴇɢᴜʀᴀɴᴄ̧ᴀ.`,
            footer: 'ᴏɪᴇ ᴍᴇsᴛʀᴇ 🫦',
            buttons: [{ buttonId: `${setting.prefix}menu`, buttonText: { displayText: '「 🔮 」ᴅᴇʟᴇᴛᴀ ʙᴏᴛ「 🔮 」' }, type: 1 }],
            headerType: 1,
            viewOnce: true
        }, { quoted: null })
    }).on('error', err => console.error('Erro ao obter IP:', err.message))
})
await miwa.updateProfileStatus(`
✔️ ʙᴏᴛ ᴄᴏɴᴇᴄᴛᴀᴅᴀ: [ ᴍɪᴡᴀ ʙᴇᴛᴀ ] ᴘʀᴇғɪxᴏ: [ ${setting.prefix} ] 📅 ʟɪɢᴀᴅᴀ ᴀs: ${time} - ${date} 👑 ʙʏ: ᴋᴀᴡᴀᴋɪ ᴍᴏᴅᴢ`)
break;

default:
break
}}


if(events["messages.upsert"]) {
var upsert = events["messages.upsert"];
const startmiwa = require('./miwa.js')
startmiwa(upsert, miwa, qrcode).then(() => {}).catch((error) => {
   console.log('• [BOT] Error: ', String(error));
});
}



if(events["creds.update"]) {
await saveCreds();
}

})
}

startConnect().catch(async(error) => {
   return console.log(colors.red("Ocorreu um erro ao inicializar o bot: " + error))
})



