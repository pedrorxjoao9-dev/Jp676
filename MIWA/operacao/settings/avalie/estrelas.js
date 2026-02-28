const fs = require(`fs`)

const { saveJSON, isJsonIncludes, sendHours, contarMin, identArroba, colors, alerandom, contarDias } = require(`../config.js`)

//=============DADOS-ESTRELA===========\\

const starpath = `operacao/settings/avalie/star.json`

if(!fs.existsSync(starpath)) {
    dbstar = []
    for(db = 0; db < 6; db++) {
        dbstar.push({star: db, usuarios: []})
    }
    fs.writeFileSync(starpath, JSON.stringify(dbstar, null, 2))
}

const stars = JSON.parse(fs.readFileSync(starpath))

function saveStar() {saveJSON(stars, starpath)}

const getStarUsu = (usu) => {
    caixa = []
    for(i of stars) {
        AB = i.usuarios.map(a => a.id).indexOf(usu)
        if(AB >= 0) {
            caixa.push(i)
        }
    }
    return caixa[0]
}

const existsUsuStar = (usu) => {
    caixa = []
    for(i of stars) {
        AB = i.usuarios.map(a => a.id).indexOf(usu)
        if(AB >= 0) {
            caixa.push(i)
        }
    }
    return caixa.length > 0 ? true : false
}

const getUsuStar = (usu) => {
    gsu = getStarUsu(usu)
    AB = gsu.usuarios.map(a => a.id).indexOf(usu)
    return gsu.usuarios[AB]
}

function addStar(nmr, usu) {
    nmrmsm = Number(nmr)
    if(nmrmsm < 0 || nmrmsm > stars.length) return console.log(colors.red(`Erro em "${nmr}". Estrelas são:
${colors.white(stars.map(s => String(s.star)).join("\n"))}`))
    stars[nmrmsm].usuarios.push({id: usu, comentario: {text: "", data: ""}, data: sendHours("DD/MM/YYYY"), hora: sendHours("HH:mm")})
    saveStar()
}

function addComentStar(usu, txt) {
    gsu = getStarUsu(usu)
    AB = gsu.usuarios.map(a => a.id).indexOf(usu)
    gsu.usuarios[AB].comentario.text = txt
    gsu.usuarios[AB].comentario.data = sendHours("DD/MM/YYYY")
    saveStar()
}

const getRandomComent = (nmr, quant = 5) => {
    nmrmsm = Number(nmr)
    allstar = stars[nmrmsm].usuarios
    todososcomentarios = []
    for(a of allstar) {
        if(a.comentario.text.length > 0) todososcomentarios.push({id: a.id, text: a.comentario.text, data: a.comentario.data})
    }
    if(todososcomentarios.length <= quant) return todososcomentarios
    caixa = []
    for(b = 0; b < quant; b++) {
        AB = alerandom(todososcomentarios.length)
        caixa.push(todososcomentarios[AB])
        todososcomentarios.splice(AB, 1)
    }
    return caixa
}

function rmStar(nmr, usu, quant) {
    nmrmsm = Number(nmr)
    if(quant != undefined) {
        sub = stars[nmrmsm].usuarios.length - Number(quant)
        if(sub < 0) {
            stars[nmrmsm].usuarios = []
            saveStar()
        } else {
            caixa = stars[nmrmsm].usuarios
            for(s = 0; s < sub; s++) {
                AB = alerandom(caixa.length)
                caixa.splice(AB, 1)
            }
            stars[nmrmsm].usuarios = caixa
            saveStar()
        }
    } else {
        AB = stars[nmrmsm].usuarios.map(i => i.id).indexOf(usu)
        stars[nmrmsm].usuarios.splice(AB, 1)
        saveStar()
    }
}

function resetStar() {
    ultimodia = (30 * 6)//30 dias x 4 meses
    if(stars.length > 0) {
        for(a of stars) {
            if(a.usuarios.length) {
                for(b of a.usuarios) {
                    sub = contarDias(sendHours("DD/MM/YYYY")) - contarDias(b.data)
                    if(sub >= ultimodia) {
                        idusu = b.id
                        rmStar(a.star, idusu)
                    }
                }
            }
        }
    }
}

//=============MENSAGENS===========\\

const staymessagepath = `operacao/settings/avalie/staymessage.json`

if(!fs.existsSync(staymessagepath)) fs.writeFileSync(staymessagepath, JSON.stringify([], null, 2))

const staymessage = JSON.parse(fs.readFileSync(staymessagepath))

function saveStayMessage() {saveJSON(staymessage, staymessagepath)}

function addMessageInSM(message, usu, quant = 1) {
    if(!existsUsuStar(usu)) {
        AB = staymessage.map(i => i.id).indexOf(usu)
        if(AB < 0) {
            staymessage.push({id: usu, messages: quant})
            saveStayMessage()
        } else {
            if(staymessage[AB].messages < 1000) {
                staymessage[AB].messages += quant
                saveStayMessage()
            } else {
                staymessage.splice(AB, 1)
                saveStayMessage()
                message.miwa.sendMessage(message.from, {text: `✨ ${message.tempo} ${message.pushname}, você está gostando de nossos serviços? Não deixe de avaliar nosso trabalho através do comando *${message.prefix}avalie*`})
            }
        }
    }
}

function rmMessageInSM(usu) {
    AB = staymessage.map(i => i.id).indexOf(usu)
    if(AB >= 0) {
        staymessage.splice(AB, 1)
        saveStayMessage()
    }
}

module.exports = { stars, saveStar, getStarUsu, getUsuStar, existsUsuStar, addStar, rmStar, addComentStar, getRandomComent, resetStar, staymessage, saveStayMessage, addMessageInSM, rmMessageInSM }