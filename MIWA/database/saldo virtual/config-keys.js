const fs = require("fs");

const { saveJSON, isJsonIncludes, alerandom, randomLetra, getName, obrigadoEXT, sleep, colors, sendHours, axios } = require("../../definicoes.js");

const coinspath = "./configs/imports/moedas.json";

if (!fs.existsSync(coinspath)) {
  saveJSON([], coinspath);
}

const moedas = JSON.parse(fs.readFileSync(coinspath));

function saveCoins() {
  saveJSON(moedas, coinspath);
}

function registrarUsuInVirtualBalance(usu) {
  if (!isJsonIncludes(moedas, usu)) {
    const idusu = Number(sendHours('HHmmss')) + Number(sendHours('DDMMYY'));
    moedas.push({ id: usu, saldo: 0, UID: idusu, rg: sendHours('DD-MM-YYYY'), cortesia: 1, mm: sendHours('MM'), keys: [] });
    saveCoins();
  }
}

const getSepCoins = (usu) => {
  const AB = moedas.map(i => i.id).indexOf(usu);
  const data = moedas[AB];
  const sub = Number(data.saldo).toFixed(2);
  const nmr = data.saldo >= 0 ? data.saldo < 10 ? `0` + String(sub) : sub : data.saldo > -10 ? `-0` + data.saldo + (data.saldo * 2) : sub;
  return [getName(data.id), data.id, nmr, data.UID, data.rg, data.cortesia, data.mm];
};

const getCoinsUsu = (usu) => {
  const AB = moedas.map(i => i.id).indexOf(usu);
  return moedas[AB];
};

function addCoinsInVirtualBalance(usu, value) {
  registrarUsuInVirtualBalance(usu);
  const data = getCoinsUsu(usu);
  data.saldo = Number(value);
  saveCoins();
}

function rmCoinsInVirtualBalance(usu, value) {
  registrarUsuInVirtualBalance(usu);
  const data = getCoinsUsu(usu);
  data.saldo -= Number(value);
  saveCoins();
}

const gerarkey = (a, id) => {
  const nmr = isNaN(a) ? alerandom(9) + 1 : Number(a);
  let idks = randomLetra + String(a) + "-";
  idks += `${Number(id.split(`|`)[1].replace("-", "").slice(2, 8)) * Number(id.split(`|`)[0].slice(2, 8))}`;
  idks += `${randomLetra + String(nmr * 2) + randomLetra}` + "-" + `${Number(sendHours('DDMMYY')) + Number(sendHours('HHmmss'))}` + randomLetra;
  return idks;
}

async function gerarTypeKey(usu, dados, restart = true) {
  registrarUsuInVirtualBalance(usu);
  const type = dados.type;
  const keys = getCoinsUsu(usu).keys;
  const tempo = dados?.tempo || `1h`;
  
  let nmr;
  if (type == 1) {
    nmr = Number(tempo.slice(0, tempo.length - 1));
    const letra = tempo.slice(tempo.length - 1, tempo.length).toLowerCase();
    const multiplicador = letra == `d` ? 24 : 1;
    nmr *= multiplicador;
    const idks = gerarkey(nmr, usu + `|` + dados?.grupo || usu);
    keys.push({ key: idks, tipo: type, tempo: nmr, valor: dados?.valor || 0 });
    saveCoins();
  }
  
  // Add similar branches for other types (2, 3, 4, 5) as needed...

  if (restart) {
    console.log(colors.red(`Restart necessário para save de arquivos`));
    await sleep(3000);
    process.exit();
  }
}

async function rmTypeKey(txt) {
  const caixa = [];
  if (moedas.length > 0) {
    for (const a of moedas) {
      let nmr = -1;
      for (const b of a.keys) {
        nmr += 1;
        if (txt == b.key) caixa.push({ id: a.id, mapa: nmr });
      }
    }
  }
  if (caixa.length > 0) {
    const AB = moedas.map(i => i.id).indexOf(caixa[0].id);
    moedas[AB].keys.splice(caixa[0].mapa, 1);
    saveCoins();
    console.log(colors.red(`Restart necessário para save de arquivos`));
    await sleep(3000);
    process.exit();
  }
}

const getallkeys = () => {
  const caixa = [];
  if (moedas.length > 0) {
    for (const a of moedas) {
      if (a.keys.length > 0) {
        for (const b of a.keys) {
          b.cliente = a.id;
          caixa.push(b);
        }
      }
    }
  }
  return caixa;
}

const allKeysRentSystem = getallkeys();

const existKeyRentSystem = (txt) => {
  return allKeysRentSystem.some(a => txt == a.key);
}

const getClientKey = (txt) => {
  return allKeysRentSystem.find(a => txt == a.key);
}

fs.watchFile(require.resolve(__filename), () => {
    fs.unwatchFile(require.resolve(__filename));
    console.log(colors.red(`Alterações salvas - '${__filename}'`));
    delete require.cache[require.resolve(__filename)]
    require(require.resolve(__filename))
})

module.exports = {
  moedas, saveCoins, registrarUsuInVirtualBalance, addCoinsInVirtualBalance, rmCoinsInVirtualBalance, getSepCoins, getCoinsUsu, gerarkey, gerarTypeKey, rmTypeKey, allKeysRentSystem, existKeyRentSystem, getClientKey
};
