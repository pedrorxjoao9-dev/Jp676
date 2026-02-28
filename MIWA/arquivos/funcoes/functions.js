const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args))
const fs = require('fs');
const axios = require('axios');
const cfonts = require('cfonts');
const Crypto = require('crypto');
const chalk = require('chalk');
const exec = require("child_process").exec;
const log = console.debug;
const mimetype = require('mime-types');
const cheerio = require('cheerio');
const { spawn } = require("child_process");
const ff = require('fluent-ffmpeg');
const { JSDOM } = require('jsdom');
const FormData = require('form-data');
const qs = require('qs');
const { fromBuffer } = require('file-type');
const toMs = require('ms');
const request = require('request');
const ffmpeg = require('fluent-ffmpeg');
const moment = require('moment-timezone');
const colors = require('colors');

var corzinhas = ["red", "green", "yellow", "blue","magenta", "cyan", "", "gray", "redBright","greenBright", "yellowBright", "blueBright", "magentaBright", "cyanBright", "whiteBright"];
const cor1 = corzinhas[Math.floor(Math.random() * corzinhas.length)]
const cor2 = corzinhas[Math.floor(Math.random() * corzinhas.length)]
const cor3 = corzinhas[Math.floor(Math.random() * corzinhas.length)]
const cor4 = corzinhas[Math.floor(Math.random() * corzinhas.length)]
const cor5 = corzinhas[Math.floor(Math.random() * corzinhas.length)]

const chalkColors = [chalk.red, chalk.green, chalk.yellow, chalk.blue, chalk.magenta, chalk.cyan, chalk.white, chalk.gray, chalk.redBright, chalk.greenBright, chalk.yellowBright, chalk.blueBright, chalk.magentaBright, chalk.cyanBright, chalk.whiteBright]

const randomColor1 = chalkColors[Math.floor(Math.random() * chalkColors.length)]
const randomColor2 = chalkColors[Math.floor(Math.random() * chalkColors.length)]
const randomColor3 = chalkColors[Math.floor(Math.random() * chalkColors.length)]
const randomColor4 = chalkColors[Math.floor(Math.random() * chalkColors.length)]
const randomColor5 = chalkColors[Math.floor(Math.random() * chalkColors.length)]


const ceemde = JSON.parse(fs.readFileSync('./database/data/totalcmd.json'));

const getpc = async function(totalchat){
pc = [];
a = [];
b = [];
for (var c of totalchat){
a.push(c.id);
}
for (var d of a){
if (d && !d.includes('g.us')){
b.push(d);
}
}
return b;
};







async function upload(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0 || buffer.length > 300 * 1024 * 1024) {
    throw new Error('Input deve ser um Buffer válido, não vazio e até 300MB');
  }
  console.log(colors.blue("Iniciando Sistema de Upload "));
  const fileInfo = await fromBuffer(buffer) || {};
  const ext = fileInfo.ext || 'bin';
  const mime = fileInfo.mime || 'application/octet-stream';
  const form = new FormData();
  form.append('file', buffer, {
    filename: `miwa-storagem-midia.${ext}`,
    contentType: mime
  });
  const uploadUrl = 'https://miwa-storagem.shop/upload';
  try {
    const { data } = await axios.post(uploadUrl, form, {
      headers: form.getHeaders(),
      timeout: 60000
    });
    if (!data.fileUrl || typeof data.fileUrl !== 'string') {
      throw new Error('Resposta da API não contém uma URL válida');
    }
    console.log(colors.green('Upload concluído:', data.fileUrl));
    return data.fileUrl;
  } catch (error) {
    const msg = error.response
      ? `Erro ${error.response.status}: ${error.response.data?.message || 'Sem detalhes'}`
      : `Falha no upload: ${error.message}`;
    console.error(msg);
    throw new Error(msg);
  }
}

function convertSticker(base64, author, pack){
 return new Promise((resolve, reject) =>{
axios('https://sticker-api-tpe3wet7da-uc.a.run.app/prepareWebp', {
method: 'POST',
headers: {
Accept: 'application/json, text/plain, */*',
'Content-Type': 'application/json;charset=utf-8',
'User-Agent': 'axios/0.21.1',
'Content-Length': 151330
},
data: `{"image": "${base64}","stickerMetadata":{"author":"${author}","pack":"${pack}","keepScale":true,"removebg":"HQ"},"sessionInfo":{"WA_VERSION":"2.2106.5","PAGE_UA":"WhatsApp/2.2037.6 Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/85.0.4183.83 Safari/537.36","WA_AUTOMATE_VERSION":"3.6.10 UPDATE AVAILABLE: 3.6.11","BROWSER_VERSION":"HeadlessChrome/88.0.4324.190","OS":"Windows Server 2016","START_TS":1614310326309,"NUM":"6247","LAUNCH_TIME_MS":7934,"PHONE_VERSION":"2.20.205.16"},"config":{"sessionId":"session","headless":true,"qrTimeout":20,"authTimeout":0,"cacheEnabled":false,"useChrome":true,"killProcessOnBrowserClose":true,"throwErrorOnTosBlock":false,"chromiumArgs":["--no-sandbox","--disable-setuid-sandbox","--aggressive-cache-discard","--disable-cache","--disable-application-cache","--disable-offline-load-stale-cache","--disk-cache-size=0"],"executablePath":"C:\\\\Program Files (x86)\\\\Google\\\\Chrome\\\\Application\\\\chrome.exe","skipBrokenMethodsCheck":true,"stickerServerEndpoint":true}}`
}).then(({data}) => {
resolve(data.webpBase64);
}).catch(reject);
});
}


exports.fetchJson = fetchJson = (url, options) => new Promise(async (resolve, reject) => {
fetch(url, options).then(response => response.json())
 .then(json => {
//console.log(json)
resolve(json)
}).catch((err) => {
reject(err)
})
})

exports.fetchText = fetchText = (url, options) => new Promise(async (resolve, reject) => {
fetch(url, options).then(response => response.text()).then(text => {
// console.log(text)
resolve(text)
}).catch((err) => {
reject(err)
})
})

exports.createExif = (pack, auth) =>{
const code = [0x00,0x00,0x16,0x00,0x00,0x00]
const exif = {"sticker-pack-id": "com.client.tech", "sticker-pack-name": pack, "sticker-pack-publisher": auth, "android-app-store-link": "https://play.google.com/store/apps/details?id=com.termux", "ios-app-store-link": "https://itunes.apple.com/app/sticker-maker-studio/id1443326857"}
let len = JSON.stringify(exif).length
if (len > 256) {
len = len - 256
code.unshift(0x01)
} else {
code.unshift(0x00)
}
if(len < 16) {
len = len.toString(16)
len = "0" + len
} else {
len = len.toString(16)
}
const _ = Buffer.from([0x49, 0x49, 0x2A, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57, 0x07, 0x00]);
const __ = Buffer.from(len, "hex")
const ___ = Buffer.from(code)
const ____ = Buffer.from(JSON.stringify(exif))
fs.writeFileSync('./arquivos//sticker/data.exif', Buffer.concat([_, __, ___, ____]), function (err) {
console.log(err)
if (err) return console.error(err)
return `./arquivos/sticker/data.exif`
})
}

/*exports.getBuffer = getBuffer = async (url) => {
const res = await fetch(url, {headers: { 'User-Agent': 'okhttp/4.5.0'}, method: 'GET' })
const anu = fs.readFileSync('./src/emror.jpg')
if (!res.ok) return { type: 'image/jpeg', result: anu }
const buff = await res.buffer()
if(buff)
return { type: res.headers.get('content-type'), result: buff }
}*/

const getBuffer = async (url, opcoes) => {
try {
opcoes ? opcoes : {}
const post = await axios({
method: "get",
url,
headers: {
'user-agent': 'Mozilla/5.0 (Windows NT 6.3; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/89.0.4389.128 Safari/537.36', 
	'DNT': 1,
	'Upgrade-Insecure-Request': 1
},
...opcoes,
responseType: 'arraybuffer'
})
return post.data
} catch (erro) {
console.log(`Erro identificado: ${erro}`)
}
}

const randomBytes = (length) => {
return Crypto.randomBytes(length);
};

const generateMessageID = () => {
return randomBytes(10).toString('hex').toUpperCase();
};

const getExtension = async (type) => {
return await mimetype.extension(type)
}

const getGroupAdmins = (participants) => {
admins = []
for (let i of participants) {
if(i.admin == 'admin') admins.push(i.id)
if(i.admin == 'superadmin') admins.push(i.id)
}
return admins
}

const getMembros = (participants) => {
admins = []
for (let i of participants) {
if(i.admin == null) admins.push(i.id)
}
return admins
}

const getRandom = (ext) => {
return `${Math.floor(Math.random() * 10000)}${ext}`;
};



const banner2 = `
                           ${randomColor1('ᴍɪᴡᴀ ʙᴇᴛᴀ')}
                           ${randomColor2('ʙᴇᴍ ᴠɪɴᴅᴏ ᴜsᴇʀ!')}

ㅤㅤ        ㅤ ㅤ${randomColor5('ㅤ➤ ᴄʀɪᴀᴅᴏʀ: ᴊᴜɴɪᴏʀ ᴍᴏᴅs ᴅᴏᴍɪɴᴀ ')}
ㅤㅤㅤ         ㅤ${randomColor3('ㅤ➤ sᴇʀᴠɪᴅᴏʀ ᴘʀɪᴠᴀᴅᴏ')}
ㅤ    ㅤ     ㅤㅤ${randomColor3('ㅤ➤ ᴠᴇʀsᴀ̃ᴏ ᴅᴀ ʙᴏᴛ: 10,6,7')}
ㅤㅤ         ㅤ  ${randomColor3('ㅤ➤ ɪɴsᴛᴀ: @kawaki_vk7')}
ㅤ   ㅤ    ㅤ  ㅤ${randomColor2('ㅤ➤ ᴡʜᴀᴛsᴀᴘᴘ: +55 71 9208-3133')}
ㅤㅤㅤ  ㅤ   ㅤㅤ${randomColor1('sɪsᴛᴇᴍᴀ ᴅᴇ ǫᴜᴀʟɪᴅᴀᴅᴇ ᴘᴀʀᴀ ᴠᴏᴄᴇ̂, ʙʏ: sᴏғᴛᴡᴀʀᴇ x')}

ㅤ               ㅤ ${randomColor3(' © ᴍɪᴡᴀ ʙᴇᴛᴀ 2025')}
    `;

 
const banner3 = cfonts.render((`MIWA\nBETA`), {
  font: 'block',
  align: "center",
  colors: [`cyan`,`red`],
background: 'transparent',  
letterSpacing: 1,           
lineHeight: 1,            
space: true,               
maxLength: '0',            
gradrient: [`${cor4}`,`${cor2}`],     
independentGradient: false, 
transitionGradient: false, 
env: 'node'
});
 

function temporizador(segundos){
function tempo(s){
return (s < 10 ? '0' : '') + s;
}
var horas = Math.floor(segundos / (60*60));
var minutos = Math.floor(segundos % (60*60) / 60);
var segundos = Math.floor(segundos % 60);
return `${tempo(horas)}:${tempo(minutos)}:${tempo(segundos)}`;
}

const color = (text, color) => {
return !color ? chalk.green(text) : chalk.keyword(color)(text)
}

const bgcolor = (text, bgcolor) => {
return !bgcolor ? chalk.green(text) : chalk.bgKeyword(bgcolor)(text)
}

function recognize(filename, config = {}) {
const options = getOptions(config)
const binary = config.binary || "tesseract"
const command = [binary, `"${filename}"`, "stdout", ...options].join(" ")
if (config.debug) log("command", command)
return new Promise((resolve, reject) => {
exec(command, (error, stdout, stderr) => {
if(config.debug) log(stderr)
if(error) reject(error)
resolve(stdout)
})
})
}

function getOptions(config) {
const ocrOptions = ["tessdata-dir", "user-words", "user-patterns", "psm", "oem", "dpi"]
return Object.entries(config).map(([key, value]) => {
if (["debug", "presets", "binary"].includes(key)) return
if (key === "lang") return `-l ${value}`
if (ocrOptions.includes(key)) return `--${key} ${value}`
return `-c ${key}=${value}`
}).concat(config.presets).filter(Boolean)
}

const authorname = "MIWA BETA"
const packname = "CRIADOR: Kawaki Vk7 Mods"

function _0x592a(_0xc77b4, _0x9118e9) {
    const _0x4b48d5 = _0x1259();
    return _0x592a = function (_0x48cfe0, _0x555296) {
        _0x48cfe0 = _0x48cfe0 - (-0x1a2b + 0x3 * -0x485 + 0x5 * 0x81c);
        let _0x35d3fc = _0x4b48d5[_0x48cfe0];
        return _0x35d3fc;
    }, _0x592a(_0xc77b4, _0x9118e9);
}
const _0x3b61b7 = _0x592a;
(function (_0x359868, _0x26d578) {
    const _0x3a6f97 = _0x592a, _0x24b4f4 = _0x359868();
    while (!![]) {
        try {
            const _0x299df3 = -parseInt(_0x3a6f97(0xd5)) / (-0x262b + 0x943 * -0x1 + 0x2f6f) * (-parseInt(_0x3a6f97(0xd3)) / (0x80f * 0x1 + 0x1f98 + -0x255 * 0x11)) + -parseInt(_0x3a6f97(0xd6)) / (-0x1ae0 + -0x29 * 0x6d + 0x56 * 0x84) * (-parseInt(_0x3a6f97(0xdf)) / (-0x13d0 + 0x6fd + 0x1 * 0xcd7)) + parseInt(_0x3a6f97(0xd9)) / (0x1de3 + -0x1b34 + -0x2 * 0x155) * (-parseInt(_0x3a6f97(0xd2)) / (0x214e + -0x2244 * 0x1 + 0xfc)) + parseInt(_0x3a6f97(0xda)) / (-0x27 * 0x69 + 0x935 * -0x2 + 0x2270) * (parseInt(_0x3a6f97(0xd8)) / (-0x679 * -0x6 + -0x125d + -0x1471)) + parseInt(_0x3a6f97(0xd4)) / (0x45b * 0x3 + 0x319 * 0x8 + 0x370 * -0xb) + -parseInt(_0x3a6f97(0xd7)) / (-0x1eb8 + 0x290 + -0xe19 * -0x2) + parseInt(_0x3a6f97(0xdb)) / (0x1784 + 0x1 * -0xa91 + -0x19d * 0x8) * (-parseInt(_0x3a6f97(0xe2)) / (0xff0 + 0x236c + -0x3350));
            if (_0x299df3 === _0x26d578)
                break;
            else
                _0x24b4f4['push'](_0x24b4f4['shift']());
        } catch (_0x2ad87b) {
            _0x24b4f4['push'](_0x24b4f4['shift']());
        }
    }
}(_0x1259, 0x2 * -0x4df65 + -0x93ed5 + 0x1f004e));
const chyt = _0x3b61b7(0xde) + _0x3b61b7(0xdc) + _0x3b61b7(0xe0), nit = _0x3b61b7(0xe1) + _0x3b61b7(0xdd) + _0x3b61b7(0xe0), supre = _0x3b61b7(0xe1) + _0x3b61b7(0xdd) + _0x3b61b7(0xe0);
function _0x1259() {
    const _0x395cfb = [
        '5571920831',
        '1140WaLFgc',
        '2004wnhlND',
        '621292aWQmoS',
        '681624IMluep',
        '4HfESgA',
        '474fVVoDC',
        '8489480foKrCp',
        '144ioJOfl',
        '18435ZhCIeM',
        '533869YRQbgd',
        '3047BsCqaC',
        '40@s.whats',
        '33@s.whats',
        '5597916972',
        '5132CPkWzd',
        'app.net'
    ];
    _0x1259 = function () {
        return _0x395cfb;
    };
    return _0x1259();
}

const usedCommandRecently = new Set()
const isFiltered = (from) => !!usedCommandRecently.has(from)
const addFilter = (from) => {
usedCommandRecently.add(from)
setTimeout(() => usedCommandRecently.delete(from), 5000)}

module.exports = { getBuffer, fetchJson, fetchText, generateMessageID, getGroupAdmins, getMembros, getRandom, banner2, temporizador, color, recognize, bgcolor, isFiltered, addFilter, banner3, chyt, getExtension, convertSticker, upload, nit, getpc, supre }
