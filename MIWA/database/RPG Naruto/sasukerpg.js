const fs = require("fs");
const moment = require("moment-timezone");

// Funções utilitárias
const alerandom = (nmr) => Math.floor(Math.random() * nmr);
const sendHours = (formato) => moment.tz("America/Sao_Paulo").format(formato);
const rmLetras = (txt) => txt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const getname = (nmr) => {
    const pushnames = readJsonFile("./database/pushnames.json");
    const buscar = nmr.includes("@s.whatsapp.net") ? nmr : nmr.replace(/[()+-/ +/]/gi, "") + "@s.whatsapp.net";
    const userIndex = pushnames.findIndex((i) => i.id === buscar);
    return userIndex !== -1 ? pushnames[userIndex].nick : "usuário";
};
const isJsonIncludes = (json, value) => JSON.stringify(json).includes(value);
const saveJSON = (data, path) => {
    try {
        fs.writeFileSync(path, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error(`Erro ao salvar JSON em ${path}:`, error);
    }
};
const readJsonFile = (path) => {
    try {
        if (!fs.existsSync(path)) {
            saveJSON([], path);
            return [];
        }
        return JSON.parse(fs.readFileSync(path));
    } catch (error) {
        console.error(`Erro ao ler JSON de ${path}:`, error);
        return [];
    }
};

// Configurações
const pathRPG = {
    vilas: "./database/RPG Naruto/vilas.json",
    clãs: "./database/RPG Naruto/clãs.json",
    missões: "./database/RPG Naruto/missões.json",
    bijuus: "./database/RPG Naruto/bijuus.json",
    jutsus: "./database/RPG Naruto/jutsus.json",
    casas: "./database/RPG Naruto/casas.json"
};

const bancos = [
    { nome: "Inter", emoji: "📙", taxa: 0.02 },
    { nome: "NuBank", emoji: "💜", taxa: 0.015 },
    { nome: "PagBank", emoji: "🔰", taxa: 0.025 },
    { nome: "Bradesco", emoji: "📍", taxa: 0.03 },
    { nome: "Caixa", emoji: "💠", taxa: 0.028 },
    { nome: "Next", emoji: "🍀", taxa: 0.018 },
    { nome: "Santander", emoji: "♨", taxa: 0.022 },
    { nome: "Banco do Brasil", emoji: "🔅", taxa: 0.03 }
];

const vilas = [
    {
        pais: "País do Fogo",
        nome: "Konohagakure",
        kage: "Naruto Uzumaki",
        clãs: ["Uchiha", "Senju", "Hyuuga", "Akimichi", "Nara", "Yamanaka", "Inuzuka", "Aburame", "Sarutobi", "Shimura", "Hatake", "Onikuma", "Namikaze"],
        recursos: { madeira: 2000, pedra: 1000, ouro: 500 },
        npcs: [
            { nome: "Naruto Uzumaki", cla: "Uzumaki", stats: { chakra: 200, força: 80, precisão: 60, resistência: 90, inteligência: 70 }, rank: "Hokage", jutsus: ["Rasengan", "Kage Bunshin no Jutsu"], bijuu: "Kurama" },
            { nome: "Sasuke Uchiha", cla: "Uchiha", stats: { chakra: 150, força: 70, precisão: 80, genjutsu: 90 }, rank: "Jounin", jutsus: ["Chidori", "Katon: Goukakyuu no Jutsu"] },
            { nome: "Sakura Haruno", cla: "Nenhum", stats: { chakra: 100, força: 90, precisão: 60, resistência: 70 }, rank: "Jounin", jutsus: ["Byakugo no Jutsu"] },
            { nome: "Kakashi Hatake", cla: "Hatake", stats: { chakra: 120, força: 60, precisão: 80, inteligência: 90 }, rank: "Jounin", jutsus: ["Chidori", "Kamui"] },
            { nome: "Tsunade Senju", cla: "Senju", stats: { chakra: 130, força: 95, precisão: 60, resistência: 80 }, rank: "Sannin", jutsus: ["Byakugo no Jutsu"] },
            { nome: "Jiraiya", cla: "Nenhum", stats: { chakra: 140, força: 70, precisão: 70, inteligência: 85 }, rank: "Sannin", jutsus: ["Rasengan", "Gamayu Endan"], status: "morto" },
            { nome: "Hiruzen Sarutobi", cla: "Sarutobi", stats: { chakra: 120, força: 60, precisão: 70, inteligência: 90 }, rank: "Hokage", jutsus: ["Shiki Fujin"], status: "morto" },
            { nome: "Minato Namikaze", cla: "Namikaze", stats: { chakra: 130, força: 60, precisão: 90, velocidade: 95 }, rank: "Hokage", jutsus: ["Hiraishin no Jutsu"], status: "morto" },
            { nome: "Shikamaru Nara", cla: "Nara", stats: { chakra: 80, força: 50, precisão: 60, inteligência: 95 }, rank: "Jounin", jutsus: ["Kage Mane no Jutsu"] },
            { nome: "Ino Yamanaka", cla: "Yamanaka", stats: { chakra: 70, força: 40, precisão: 60, inteligência: 80 }, rank: "Chunin", jutsus: ["Shintenshin no Jutsu"] },
            { nome: "Choji Akimichi", cla: "Akimichi", stats: { chakra: 80, força: 80, precisão: 50, resistência: 70 }, rank: "Chunin", jutsus: ["Baika no Jutsu"] },
            { nome: "Hinata Hyuuga", cla: "Hyuuga", stats: { chakra: 90, força: 50, precisão: 70, visão: 80 }, rank: "Chunin", jutsus: ["Punho Gentil"] },
            { nome: "Neji Hyuuga", cla: "Hyuuga", stats: { chakra: 100, força: 60, precisão: 80, visão: 85 }, rank: "Jounin", jutsus: ["Hakkesho Kaiten"], status: "morto" },
            { nome: "Kiba Inuzuka", cla: "Inuzuka", stats: { chakra: 70, força: 60, precisão: 60, velocidade: 70 }, rank: "Chunin", jutsus: ["Gatsuga"] },
            { nome: "Shino Aburame", cla: "Aburame", stats: { chakra: 80, força: 50, precisão: 60, rastreamento: 80 }, rank: "Chunin", jutsus: ["Mushikame no Jutsu"] },
            { nome: "Rock Lee", cla: "Nenhum", stats: { chakra: 50, força: 80, precisão: 70, velocidade: 90 }, rank: "Chunin", jutsus: ["Konoha Senpu"] },
            { nome: "Might Guy", cla: "Nenhum", stats: { chakra: 60, força: 90, precisão: 70, velocidade: 95 }, rank: "Jounin", jutsus: ["Hachimon Tonko"] },
            { nome: "Tenten", cla: "Nenhum", stats: { chakra: 60, força: 50, precisão: 80, resistência: 60 }, rank: "Chunin", jutsus: ["Armas Seladas"] },
            { nome: "Boruto Uzumaki", cla: "Uzumaki", stats: { chakra: 90, força: 60, precisão: 70, velocidade: 80 }, rank: "Genin", jutsus: ["Rasengan"] },
            { nome: "Sarada Uchiha", cla: "Uchiha", stats: { chakra: 80, força: 60, precisão: 75, genjutsu: 70 }, rank: "Genin", jutsus: ["Katon: Goukakyuu no Jutsu"] },
            { nome: "Mitsuki", cla: "Nenhum", stats: { chakra: 90, força: 60, precisão: 70, inteligência: 80 }, rank: "Genin", jutsus: ["Modo Sábio"] },
            { nome: "Kawaki", cla: "Nenhum", stats: { chakra: 100, força: 80, precisão: 70, resistência: 80 }, rank: "Nenhum", jutsus: ["Karma"] },
            { nome: "Ninja de Konoha 1", cla: "Nenhum", stats: { chakra: 40, força: 40, precisão: 40, resistência: 40 }, rank: "Genin", jutsus: ["Bunshin no Jutsu"], figurante: true },
            { nome: "Chunin da Guarda", cla: "Nenhum", stats: { chakra: 50, força: 50, precisão: 50, resistência: 50 }, rank: "Chunin", jutsus: ["Kawarimi no Jutsu"], figurante: true },
            { nome: "Mercador de Konoha", cla: "Nenhum", stats: { chakra: 10, força: 20, precisão: 20, resistência: 20 }, rank: "Civil", jutsus: [], figurante: true }
        ]
    },
    {
        pais: "País do Vento",
        nome: "Sunagakure",
        kage: "Gaara",
        clãs: ["Clã do Kazekage"],
        recursos: { areia: 3000, pedra: 1500, ouro: 300 },
        npcs: [
            { nome: "Gaara", cla: "Clã do Kazekage", stats: { chakra: 150, força: 60, precisão: 70, resistência: 80 }, rank: "Kazekage", jutsus: ["Suna no Tate"] },
            { nome: "Temari", cla: "Clã do Kazekage", stats: { chakra: 80, força: 50, precisão: 70, inteligência: 80 }, rank: "Jounin", jutsus: ["Fuuton: Kamaitachi"] },
            { nome: "Kankuro", cla: "Clã do Kazekage", stats: { chakra: 80, força: 50, precisão: 70, inteligência: 75 }, rank: "Jounin", jutsus: ["Kugutsu no Jutsu"] },
            { nome: "Ninja do Deserto", cla: "Nenhum", stats: { chakra: 40, força: 40, precisão: 40, resistência: 40 }, rank: "Genin", jutsus: ["Fuuton: Reppusho"], figurante: true }
        ]
    },
    {
        pais: "País da Água",
        nome: "Kirigakure",
        kage: "Chojuro",
        clãs: ["Hoshigaki", "Kaguya", "Hozuki"],
        recursos: { água: 2500, pedra: 800, ouro: 400 },
        npcs: [
            { nome: "Chojuro", cla: "Nenhum", stats: { chakra: 100, força: 70, precisão: 60, resistência: 70 }, rank: "Mizukage", jutsus: ["Hiramekarei"] },
            { nome: "Mei Terumi", cla: "Nenhum", stats: { chakra: 120, força: 60, precisão: 70, resistência: 70 }, rank: "Mizukage", jutsus: ["Yoton: Yokai no Jutsu"] },
            { nome: "Kisame Hoshigaki", cla: "Hoshigaki", stats: { chakra: 180, força: 80, precisão: 50, resistência: 90 }, rank: "Renegado", jutsus: ["Suiton: Daikodan"], status: "morto" },
            { nome: "Ninja da Névoa", cla: "Nenhum", stats: { chakra: 40, força: 40, precisão: 40, resistência: 40 }, rank: "Genin", jutsus: ["Suiton: Mizurappa"], figurante: true }
        ]
    },
    {
        pais: "País da Terra",
        nome: "Iwagakure",
        kage: "Kurotsuchi",
        clãs: ["Kamizuru", "Kurama"],
        recursos: { pedra: 3000, minério: 2000, ouro: 600 },
        npcs: [
            { nome: "Kurotsuchi", cla: "Nenhum", stats: { chakra: 100, força: 60, precisão: 70, resistência: 70 }, rank: "Tsuchikage", jutsus: ["Doton: Yomi Numa"] },
            { nome: "Onoki", cla: "Nenhum", stats: { chakra: 120, força: 50, precisão: 80, inteligência: 90 }, rank: "Tsuchikage", jutsus: ["Jinton: Genkai Hakuri"], status: "morto" },
            { nome: "Deidara", cla: "Nenhum", stats: { chakra: 110, força: 50, precisão: 70, inteligência: 80 }, rank: "Renegado", jutsus: ["C2 Dragon"], status: "morto" },
            { nome: "Ninja da Montanha", cla: "Nenhum", stats: { chakra: 40, força: 40, precisão: 40, resistência: 40 }, rank: "Genin", jutsus: ["Doton: Doryuheki"], figurante: true }
        ]
    },
    {
        pais: "País do Raio",
        nome: "Kumogakure",
        kage: "Darui",
        clãs: ["Yotsuki", "Chinoike"],
        recursos: { minério: 2500, pedra: 1000, ouro: 500 },
        npcs: [
            { nome: "Darui", cla: "Yotsuki", stats: { chakra: 110, força: 70, precisão: 70, resistência: 70 }, rank: "Raikage", jutsus: ["Raiton: Kuropansa"] },
            { nome: "Killer Bee", cla: "Nenhum", stats: { chakra: 180, força: 80, precisão: 60, resistência: 80 }, rank: "Jounin", jutsus: ["Lariat"], bijuu: "Gyuki" },
            { nome: "Ninja das Nuvens", cla: "Nenhum", stats: { chakra: 40, força: 40, precisão: 40, resistência: 40 }, rank: "Genin", jutsus: ["Raiton: Gian"], figurante: true }
        ]
    },
    {
        pais: "País do Redemoinho",
        nome: "Uzushiogakure",
        kage: "Desconhecido",
        clãs: ["Uzumaki"],
        recursos: { pergaminhos: 1500, pedra: 500, ouro: 200 },
        npcs: [
            { nome: "Kushina Uzumaki", cla: "Uzumaki", stats: { chakra: 150, força: 60, precisão: 60, resistência: 80 }, rank: "Jounin", jutsus: ["Fuuinjutsu: Adamantine Chains"], status: "morto" },
            { nome: "Karin Uzumaki", cla: "Uzumaki", stats: { chakra: 100, força: 50, precisão: 60, rastreamento: 90 }, rank: "Chunin", jutsus: ["Chakra Sensor"] },
            { nome: "Refugiado de Uzushio", cla: "Nenhum", stats: { chakra: 30, força: 30, precisão: 30, resistência: 30 }, rank: "Civil", jutsus: [], figurante: true }
        ]
    },
    {
        pais: "País do Som",
        nome: "Otogakure",
        kage: "Orochimaru",
        clãs: ["Fuuma"],
        recursos: { venenos: 1000, ouro: 300 },
        npcs: [
            { nome: "Orochimaru", cla: "Nenhum", stats: { chakra: 150, força: 60, precisão: 80, inteligência: 95 }, rank: "Sannin", jutsus: ["Edo Tensei"] },
            { nome: "Kabuto Yakushi", cla: "Nenhum", stats: { chakra: 120, força: 50, precisão: 70, inteligência: 90 }, rank: "Renegado", jutsus: ["Chakra Scalpel"] },
            { nome: "Ninja Experimental", cla: "Nenhum", stats: { chakra: 40, força: 40, precisão: 40, resistência: 40 }, rank: "Genin", jutsus: [], figurante: true }
        ]
    },
    {
        pais: "País da Chuva",
        nome: "Amegakure",
        kage: "Desconhecido",
        clãs: [],
        recursos: { água: 2000, ouro: 200 },
        npcs: [
            { nome: "Pain", cla: "Uzumaki", stats: { chakra: 180, força: 70, precisão: 80, inteligência: 90 }, rank: "Renegado", jutsus: ["Shinra Tensei"], status: "morto" },
            { nome: "Konan", cla: "Nenhum", stats: { chakra: 100, força: 50, precisão: 70, inteligência: 80 }, rank: "Renegado", jutsus: ["Shikigami no Mai"], status: "morto" },
            { nome: "Ninja da Chuva", cla: "Nenhum", stats: { chakra: 40, força: 40, precisão: 40, resistência: 40 }, rank: "Genin", jutsus: ["Suiton: Mizurappa"], figurante: true }
        ]
    }
];

const clãs = [
    { nome: "Uchiha", vila: "Konohagakure", kekkeiGenkai: "Sharingan", habilidades: ["Ninjutsu", "Genjutsu", "Katon"], bonus: { chakra: 50, precisão: 20, genjutsu: 30 } },
    { nome: "Senju", vila: "Konohagakure", kekkeiGenkai: "Mokuton (raro)", habilidades: ["Ninjutsu", "Taijutsu"], bonus: { chakra: 60, resistência: 15, força: 20 } },
    { nome: "Hyuuga", vila: "Konohagakure", kekkeiGenkai: "Byakugan", habilidades: ["Taijutsu", "Ninjutsu"], bonus: { visão: 30, precisão: 15, taijutsu: 25 } },
    { nome: "Akimichi", vila: "Konohagakure", kekkeiGenkai: "Expansão Corporal", habilidades: ["Taijutsu"], bonus: { força: 25, resistência: 20 } },
    { nome: "Nara", vila: "Konohagakure", kekkeiGenkai: "Manipulação de Sombras", habilidades: ["Ninjutsu", "Genjutsu"], bonus: { inteligência: 30, precisão: 10 } },
    { nome: "Yamanaka", vila: "Konohagakure", kekkeiGenkai: "Manipulação Mental", habilidades: ["Genjutsu"], bonus: { inteligência: 25, genjutsu: 20 } },
    { nome: "Inuzuka", vila: "Konohagakure", kekkeiGenkai: "Cães Ninjas", habilidades: ["Taijutsu"], bonus: { velocidade: 20, rastreamento: 25 } },
    { nome: "Aburame", vila: "Konohagakure", kekkeiGenkai: "Controle de Insetos", habilidades: ["Ninjutsu"], bonus: { chakra: 20, rastreamento: 20 } },
    { nome: "Hoshigaki", vila: "Kirigakure", kekkeiGenkai: "Características de Tubarão", habilidades: ["Ninjutsu", "Suiton"], bonus: { chakra: 70, força: 15 } },
    { nome: "Kaguya", vila: "Kirigakure", kekkeiGenkai: "Shikotsumyaku", habilidades: ["Taijutsu"], bonus: { resistência: 30, força: 25 } },
    { nome: "Uzumaki", vila: "Uzushiogakure", kekkeiGenkai: "Fuuinjutsu", habilidades: ["Ninjutsu", "Fuuinjutsu"], bonus: { chakra: 80, resistência: 20 } },
    { nome: "Clã do Kazekage", vila: "Sunagakure", kekkeiGenkai: "Liberação de Magnetismo", habilidades: ["Ninjutsu", "Fuuton"], bonus: { chakra: 60, precisão: 20 } },
    { nome: "Yotsuki", vila: "Kumogakure", kekkeiGenkai: "Raiton", habilidades: ["Ninjutsu", "Raiton"], bonus: { chakra: 50, velocidade: 20 } },
    { nome: "Chinoike", vila: "Kumogakure", kekkeiGenkai: "Ketsuryugan", habilidades: ["Genjutsu"], bonus: { genjutsu: 30, precisão: 15 } },
    { nome: "Kamizuru", vila: "Iwagakure", kekkeiGenkai: "Controle de Abelhas", habilidades: ["Ninjutsu"], bonus: { chakra: 50, rastreamento: 20 } },
    { nome: "Kurama", vila: "Iwagakure", kekkeiGenkai: "Genjutsu Poderoso", habilidades: ["Genjutsu"], bonus: { genjutsu: 35, inteligência: 25 } },
    { nome: "Fuuma", vila: "Otogakure", kekkeiGenkai: "Manipulação de Fios", habilidades: ["Ninjutsu"], bonus: { precisão: 20, inteligência: 20 } }
];

const bijuus = [
    { nome: "Shukaku", caudas: 1, vila: "Sunagakure", jinchuriki: null, habilidades: ["Liberação de Magnetismo", "Fuuton"], bonus: { chakra: 100, resistência: 20 } },
    { nome: "Matatabi", caudas: 2, vila: "Kumogakure", jinchuriki: null, habilidades: ["Katon"], bonus: { chakra: 120, força: 15 } },
    { nome: "Isobu", caudas: 3, vila: "Kirigakure", jinchuriki: null, habilidades: ["Suiton"], bonus: { chakra: 130, resistência: 25 } },
    { nome: "Son Goku", caudas: 4, vila: "Iwagakure", jinchuriki: null, habilidades: ["Yoton"], bonus: { chakra: 140, força: 20 } },
    { nome: "Kokuo", caudas: 5, vila: "Iwagakure", jinchuriki: null, habilidades: ["Futton"], bonus: { chakra: 150, resistência: 30 } },
    { nome: "Saiken", caudas: 6, vila: "Kirigakure", jinchuriki: null, habilidades: ["Suiton"], bonus: { chakra: 160, força: 25 } },
    { nome: "Chomei", caudas: 7, vila: "Takigakure", jinchuriki: null, habilidades: ["Fuuton"], bonus: { chakra: 170, velocidade: 20 } },
    { nome: "Gyuki", caudas: 8, vila: "Kumogakure", jinchuriki: null, habilidades: ["Tinta"], bonus: { chakra: 180, resistência: 35 } },
    { nome: "Kurama", caudas: 9, vila: "Konohagakure", jinchuriki: null, habilidades: ["Chakra Massivo"], bonus: { chakra: 200, força: 40 } }
];

const missões = [
    { rank: "D", nome: "Coletar Ervas", recompensa: { ryō: 1000, xp: 50, itens: ["Erva Medicinal"] }, dificuldade: 1, descrição: "Coletar ervas medicinais na floresta." },
    { rank: "C", nome: "Escolta de Caravana", recompensa: { ryō: 3000, xp: 150, itens: ["Pergaminho"] }, dificuldade: 2, descrição: "Proteger uma caravana de bandidos." },
    { rank: "B", nome: "Capturar Ladrão", recompensa: { ryō: 5000, xp: 300, itens: ["Kunai"] }, dificuldade: 3, descrição: "Capturar um ladrão fugitivo." },
    { rank: "A", nome: "Missão de Reconhecimento", recompensa: { ryō: 10000, xp: 600, itens: ["Shuriken Especial"] }, dificuldade: 5, descrição: "Coletar informações em território inimigo." },
    { rank: "S", nome: "Derrotar Ninja Renegado", recompensa: { ryō: 20000, xp: 1200, itens: ["Pergaminho Proibido"] }, dificuldade: 8, descrição: "Eliminar um ninja renegado perigoso." }
];

const jutsus = [
    { nome: "Katon: Goukakyuu no Jutsu", tipo: "Ninjutsu", elemento: "Katon", custo: { chakra: 20, ryō: 2000 }, requisitos: { cla: ["Uchiha", "Sarutobi"], nivel: 3 }, dano: 30 },
    { nome: "Rasengan", tipo: "Ninjutsu", elemento: "Nenhum", custo: { chakra: 30, ryō: 5000 }, requisitos: { cla: ["Uzumaki", "Namikaze"], nivel: 5 }, dano: 40 },
    { nome: "Chidori", tipo: "Ninjutsu", elemento: "Raiton", custo: { chakra: 25, ryō: 4000 }, requisitos: { cla: ["Hatake", "Uchiha"], nivel: 4 }, dano: 35 },
    { nome: "Punho Gentil", tipo: "Taijutsu", elemento: "Nenhum", custo: { chakra: 15, ryō: 1500 }, requisitos: { cla: "Hyuuga", nivel: 2 }, dano: 20 },
    { nome: "Kage Mane no Jutsu", tipo: "Ninjutsu", elemento: "Nenhum", custo: { chakra: 20, ryō: 2000 }, requisitos: { cla: "Nara", nivel: 3 }, dano: 10, efeito: "Imobilizar" },
    { nome: "Shintenshin no Jutsu", tipo: "Genjutsu", elemento: "Nenhum", custo: { chakra: 20, ryō: 2000 }, requisitos: { cla: "Yamanaka", nivel: 3 }, dano: 0, efeito: "Controle Mental" },
    { nome: "Baika no Jutsu", tipo: "Taijutsu", elemento: "Nenhum", custo: { chakra: 15, ryō: 1500 }, requisitos: { cla: "Akimichi", nivel: 2 }, dano: 25 },
    { nome: "Gatsuga", tipo: "Taijutsu", elemento: "Nenhum", custo: { chakra: 15, ryō: 1500 }, requisitos: { cla: "Inuzuka", nivel: 2 }, dano: 20 },
    { nome: "Mushikame no Jutsu", tipo: "Ninjutsu", elemento: "Nenhum", custo: { chakra: 20, ryō: 2000 }, requisitos: { cla: "Aburame", nivel: 3 }, dano: 15 }
];

const casas = [
    {
        tipo: "Casa Simples",
        custo: 5000,
        nivelMax: 3,
        requisitos: { nivel: 1, rank: "Genin" },
        beneficios: {
            regeneracaoChakra: 5,
            espacoInventario: 5,
            resistenciaBonus: 0
        },
        custoUpgrade: [0, 2000, 4000],
        descricao: "Uma casa modesta, ideal para ninjas iniciantes."
    },
    {
        tipo: "Casa Ninja",
        custo: 15000,
        nivelMax: 5,
        requisitos: { nivel: 5, rank: "Chunin" },
        beneficios: {
            regeneracaoChakra: 10,
            espacoInventario: 10,
            resistenciaBonus: 5
        },
        custoUpgrade: [0, 5000, 8000, 12000],
        descricao: "Uma casa projetada para ninjas experientes, com espaço para treinamento."
    },
    {
        tipo: "Mansão",
        custo: 50000,
        nivelMax: 7,
        requisitos: { nivel: 10, rank: "Jounin" },
        beneficios: {
            regeneracaoChakra: 20,
            espacoInventario: 20,
            resistenciaBonus: 10
        },
        custoUpgrade: [0, 10000, 15000, 20000, 30000, 40000],
        descricao: "Uma mansão luxuosa, perfeita para ninjas de elite."
    }
];

// Inicialização do banco de dados
const initializeDatabase = () => {
    if (!fs.existsSync(pathRPG.vilas)) saveJSON([], pathRPG.vilas);
    if (!fs.existsSync(pathRPG.clãs)) saveJSON(clãs, pathRPG.clãs);
    if (!fs.existsSync(pathRPG.missões)) saveJSON(missões, pathRPG.missões);
    if (!fs.existsSync(pathRPG.bijuus)) saveJSON(bijuus, pathRPG.bijuus);
    if (!fs.existsSync(pathRPG.jutsus)) saveJSON(jutsus, pathRPG.jutsus);
    if (!fs.existsSync(pathRPG.casas)) saveJSON(casas, pathRPG.casas);
};

initializeDatabase();

let vilasRPG = readJsonFile(pathRPG.vilas);
let bijuusRPG = readJsonFile(pathRPG.bijuus);

// Classe de gerenciamento de vilas
class VilaManager {
    static saveVilas() {
        saveJSON(vilasRPG, pathRPG.vilas);
        saveJSON(bijuusRPG, pathRPG.bijuus);
    }

   static createVila(dono_bc, vila_nome, pais_nome) {
    const vilaConfig = vilas.find((v) => v.nome === vila_nome && v.pais === pais_nome);
    if (!vilaConfig) return { success: false, message: "Vila ou país inválido!" };
    const bank = bancos[alerandom(bancos.length)];
    const cla = vilaConfig.clãs[alerandom(vilaConfig.clãs.length)];
    const claData = clãs.find((c) => c.nome === cla);
    if (!claData) return { success: false, message: "Clã inválido!" };

    vilasRPG.push({
        pais: pais_nome,
        nome: vila_nome,
        nome2: rmLetras(vila_nome),
        kage: dono_bc,
        level: 3,
        xp: 3000,
        impostos: 0.1,
        cofre: 0,
        populacaoMax: 30,
        recursos: vilaConfig.recursos,
        npcs: vilaConfig.npcs,
        moradores: [
            {
                id: dono_bc,
                nome: getname(dono_bc),
                banco: `${bank.nome} ${bank.emoji}`,
                cla: cla,
                kekkeiGenkai: claData.kekkeiGenkai,
                habilidades: claData.habilidades,
                registro: { data: sendHours("DD/MM/YYYY"), hora: sendHours("HH:mm") },
                saldo: 100000,
                casa: true,
                lv_casa: 3,
                inventarioMax: casas.find(c => c.tipo === "Casa Simples")?.beneficios.espacoInventario || 5,
                veiculo: [{ tipo: "Cavalo", velocidade: 2, durabilidade: 100 }],
                trabalho: [],
                inventario: [],
                nivel: 1,
                xp: 0,
                chakra: claData.bonus.chakra || 50,
                stats: { ...claData.bonus },
                rank: "Genin",
                bijuu: null,
                jutsus: [],
                ultimoTreino: null,
                ultimaHabilidade: null, // Novo campo
                ultimoTreinoBijuu: null // Novo campo
            }
        ],
        torneio: null,
        eventos: null
    });
    this.saveVilas();
    return { success: true, message: `Vila ${vila_nome} criada com sucesso!` };
}



// Adicionar ao final da classe VilaManager em sasukerpg.js
static comprarVeiculo(usu, tipoVeiculo) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    const veiculosDisponiveis = [
        { tipo: "Cavalo", preco: 5000, velocidade: 2, capacidade: 10 },
        { tipo: "Carrinho", preco: 10000, velocidade: 3, capacidade: 20 },
        { tipo: "Barco", preco: 15000, velocidade: 4, capacidade: 30 }
    ];
    const veiculo = veiculosDisponiveis.find(v => v.tipo.toLowerCase() === tipoVeiculo.toLowerCase());
    if (!veiculo) return { success: false, message: "⚠️ Veículo inválido!" };
    if (user.saldo < veiculo.preco) return { success: false, message: "⚠️ Ryō insuficiente!" };
    if (user.veiculo.some(v => v.tipo === veiculo.tipo)) return { success: false, message: "⚠️ Você já possui este veículo!" };
    user.saldo -= veiculo.preco;
    user.veiculo.push({ tipo: veiculo.tipo, velocidade: veiculo.velocidade, capacidade: veiculo.capacidade, durabilidade: 100 });
    this.saveVilas();
    return { success: true, message: `🚗 Veículo ${veiculo.tipo} comprado por ${veiculo.preco} ryō!` };
}

static usarVeiculo(usu, tipoVeiculo) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    const veiculo = user.veiculo.find(v => v.tipo.toLowerCase() === tipoVeiculo.toLowerCase());
    if (!veiculo) return { success: false, message: "⚠️ Você não possui este veículo!" };
    if (veiculo.durabilidade <= 0) return { success: false, message: "⚠️ Este veículo está quebrado!" };
    veiculo.durabilidade -= 10; // Reduz durabilidade a cada uso
    this.saveVilas();
    return { success: true, message: `🚗 Você usou o veículo ${veiculo.tipo}! Velocidade: ${veiculo.velocidade}, Capacidade: ${veiculo.capacidade}, Durabilidade: ${veiculo.durabilidade}%` };
}

static venderVeiculo(usu, tipoVeiculo) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    const veiculoIndex = user.veiculo.findIndex(v => v.tipo.toLowerCase() === tipoVeiculo.toLowerCase());
    if (veiculoIndex === -1) return { success: false, message: "⚠️ Você não possui este veículo!" };
    const veiculo = user.veiculo[veiculoIndex];
    const precoVenda = Math.floor(([{ tipo: "Cavalo", preco: 5000 }, { tipo: "Carrinho", preco: 10000 }, { tipo: "Barco", preco: 15000 }].find(v => v.tipo === veiculo.tipo).preco || 0) * 0.7);
    user.saldo += precoVenda;
    user.veiculo.splice(veiculoIndex, 1);
    this.saveVilas();
    return { success: true, message: `🚗 Veículo ${veiculo.tipo} vendido por ${precoVenda} ryō!` };
}

static listarVeiculos(usu) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    const veiculosDisponiveis = [
        { tipo: "Cavalo", preco: 5000, velocidade: 2, capacidade: 10 },
        { tipo: "Carrinho", preco: 10000, velocidade: 3, capacidade: 20 },
        { tipo: "Barco", preco: 15000, velocidade: 4, capacidade: 30 }
    ];
    const txt = `🚗 *Veículos Disponíveis*\n` +
                veiculosDisponiveis
                    .map(v => `${v.tipo} - ${v.preco} ryō (Velocidade: ${v.velocidade}, Capacidade: ${v.capacidade})`)
                    .join("\n") +
                `\n\n🛵 *Seus Veículos*\n` +
                (user.veiculo.length > 0
                    ? user.veiculo.map(v => `${v.tipo} (Velocidade: ${v.velocidade}, Capacidade: ${v.capacidade}, Durabilidade: ${v.durabilidade}%)`).join("\n")
                    : "Nenhum veículo.");
    return { success: true, message: txt };
}

static startGroupMission(usu, missionName, membros) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    const vila = vilasRPG.find(v => v.moradores.some(m => m.id === usu));
    if (!vila) return { success: false, message: "⚠️ Vila não encontrada!" };
    const missao = missões.find(m => m.nome.toLowerCase() === missionName.toLowerCase() && m.grupo);
    if (!missao) return { success: false, message: "⚠️ Missão em grupo inválida!" };
    if (!this.checkRank(user.rank, missao.rank)) return { success: false, message: `⚠️ Você precisa de rank ${missao.rank} para esta missão!` };
    const membrosValidos = membros.filter(m => this.getUserData(m) && vila.moradores.some(morador => morador.id === m));
    if (membrosValidos.length < missao.minMembros - 1) return { success: false, message: `⚠️ São necessários pelo menos ${missao.minMembros} membros (incluindo você)!` };
    const sucesso = Math.random() < 0.7 + (membrosValidos.length * 0.05); // Chance de sucesso aumenta com mais membros
    const recompensa = {
        ryō: Math.floor(missao.recompensa.ryō * (sucesso ? 1 : 0.5)),
        xp: Math.floor(missao.recompensa.xp * (sucesso ? 1 : 0.5))
    };
    user.saldo += recompensa.ryō;
    user.xp += recompensa.xp;
    membrosValidos.forEach(m => {
        const membro = this.getUserData(m);
        membro.saldo += recompensa.ryō;
        membro.xp += recompensa.xp;
        this.levelUp(membro);
    });
    this.levelUp(user);
    this.saveVilas();
    return { success: true, message: `📜 Missão em grupo "${missao.nome}" ${sucesso ? "concluída com sucesso" : "falhou"}! Recompensa: ${recompensa.ryō} ryō, ${recompensa.xp} XP para cada membro.` };
}

static inscreverTorneio(usu) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    const vila = vilasRPG.find(v => v.moradores.some(m => m.id === usu));
    if (!vila.torneio) vila.torneio = { participantes: [], premio: 10000, nivelMinimo: 5 };
    if (user.nivel < vila.torneio.nivelMinimo) return { success: false, message: `⚠️ Você precisa de nível ${vila.torneio.nivelMinimo} para participar do torneio!` };
    if (vila.torneio.participantes.includes(usu)) return { success: false, message: "⚠️ Você já está inscrito no torneio!" };
    vila.torneio.participantes.push(usu);
    this.saveVilas();
    return { success: true, message: `🏆 Você foi inscrito no torneio da vila ${vila.nome}! Prêmio: ${vila.torneio.premio} ryō.` };
}

static rankingVila(usu) {
    const vila = vilasRPG.find(v => v.moradores.some(m => m.id === usu));
    if (!vila) return { success: false, message: "⚠️ Vila não encontrada!" };
    const ranking = vila.moradores
        .map(m => ({ nome: m.nome, nivel: m.nivel, rank: m.rank, xp: m.xp }))
        .sort((a, b) => b.nivel - a.nivel || b.xp - a.xp)
        .slice(0, 10);
    const txt = `🏅 *Ranking da Vila ${iniMai(vila.nome)}*\n` +
                ranking.map((r, i) => `${i + 1}. ${r.nome} - ${r.rank} (Nível ${r.nivel}, ${r.xp} XP)`).join("\n");
    return { success: true, message: txt };
}

static trocarItem(usu, destinatario, itemNome) {
    const user = this.getUserData(usu);
    const dest = this.getUserData(destinatario);
    if (!user || !dest) return { success: false, message: "⚠️ Usuário ou destinatário não registrado!" };
    const itemIndex = user.inventario.findIndex(i => i.nome.toLowerCase() === itemNome.toLowerCase());
    if (itemIndex === -1) return { success: false, message: "⚠️ Item não encontrado no seu inventário!" };
    if (dest.inventario.length >= dest.inventarioMax) return { success: false, message: "⚠️ Inventário do destinatário está cheio!" };
    const item = user.inventario.splice(itemIndex, 1)[0];
    dest.inventario.push(item);
    this.saveVilas();
    return { success: true, message: `🛍 Item ${item.nome} transferido para @${destinatario.split("@")[0]} com sucesso!` };
}

static melhorarVila(usu, recurso, quantidade) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    const vila = vilasRPG.find(v => v.moradores.some(m => m.id === usu));
    if (!vila) return { success: false, message: "⚠️ Vila não encontrada!" };
    if (!Object.keys(vila.recursos).includes(recurso)) return { success: false, message: "⚠️ Recurso inválido! Recursos disponíveis: " + Object.keys(vila.recursos).join(", ") };
    if ((vila.recursos[recurso] || 0) < quantidade) return { success: false, message: `⚠️ A vila precisa de ${quantidade} de ${recurso}!` };
    vila.recursos[recurso] -= quantidade;
    const custoPorNivel = 1000;
    const recursosTotais = Object.values(vila.recursos).reduce((a, b) => a + b, 0);
    if (recursosTotais >= custoPorNivel) {
        vila.level += 1;
        vila.populacaoMax += 10;
        vila.recursos = Object.fromEntries(Object.keys(vila.recursos).map(k => [k, Math.floor(vila.recursos[k] * 0.5)]));
    }
    this.saveVilas();
    return { success: true, message: `🏮 Vila ${vila.nome} melhorada para nível ${vila.level}! População máxima: ${vila.level * vila.populacaoMax}.` };
}

static liberarBijuu(usu) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    if (!user.bijuu) return { success: false, message: "⚠️ Você não possui um Bijuu selado!" };
    const bijuu = bijuus.find(b => b.nome === user.bijuu);
    user.bijuu = null;
    user.stats = { ...clãs.find(c => c.nome === user.cla).bonus }; // Reseta bônus
    bijuu.status = "selvagem";
    this.saveVilas();
    return { success: true, message: `🦊 Bijuu ${bijuu.nome} liberado com sucesso!` };
}

static treinarBijuu(usu) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    if (!user.bijuu) return { success: false, message: "⚠️ Você não possui um Bijuu selado!" };
    const now = moment.tz("America/Sao_Paulo");
    if (user.ultimoTreinoBijuu && now.diff(moment(user.ultimoTreinoBijuu), "hours") < 24) {
        return { success: false, message: "⚠️ Aguarde o cooldown de 24 horas para treinar o Bijuu novamente!" };
    }
    const bijuu = bijuus.find(b => b.nome === user.bijuu);
    const bonusAumento = Math.floor(bijuu.bonus.ataque * 0.1);
    bijuu.bonus.ataque += bonusAumento;
    bijuu.bonus.defesa += bonusAumento;
    user.ultimoTreinoBijuu = now;
    this.saveVilas();
    return { success: true, message: `🦊 Treinamento do Bijuu ${bijuu.nome} concluído! Ataque e defesa aumentados em ${bonusAumento}!` };
}

static usarHabilidade(usu, habilidade) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    const cla = clãs.find(c => c.nome === user.cla);
    if (!cla.habilidades.includes(habilidade)) return { success: false, message: "⚠️ Habilidade inválida para o seu clã!" };
    const now = moment.tz("America/Sao_Paulo");
    if (user.ultimaHabilidade && now.diff(moment(user.ultimaHabilidade), "hours") < 1) {
        return { success: false, message: "⚠️ Aguarde o cooldown de 1 hora para usar uma habilidade novamente!" };
    }
    user.chakra -= 10;
    user.ultimaHabilidade = now;
    this.saveVilas();
    return { success: true, message: `✨ Habilidade ${habilidade} ativada com sucesso! 10 chakra consumido.` };
}

static eventosVila(usu, evento) {
    const user = this.getUserData(usu);
    if (!user) return { success: false, message: "⚠️ Usuário não registrado!" };
    const vila = vilasRPG.find(v => v.moradores.some(m => m.id === usu));
    if (!vila.eventos) vila.eventos = [
        { nome: "Festival da Vila", recompensa: { ryō: 5000, xp: 200 }, custo: 1000 },
        { nome: "Caça ao Tesouro", recompensa: { ryō: 10000, xp: 500 }, custo: 2000 }
    ];
    if (!evento) {
        const txt = `🎉 *Eventos da Vila ${iniMai(vila.nome)}*\n` +
                    vila.eventos.map(e => `${e.nome} - Custo: ${e.custo} ryō, Recompensa: ${e.recompensa.ryō} ryō, ${e.recompensa.xp} XP`).join("\n") +
                    `\n\nPara participar, use: ${prefix}eventosvila nome_do_evento`;
        return { success: true, message: txt };
    }
    const eventoData = vila.eventos.find(e => e.nome.toLowerCase() === evento.toLowerCase());
    if (!eventoData) return { success: false, message: "⚠️ Evento inválido!" };
    if (user.saldo < eventoData.custo) return { success: false, message: "⚠️ Ryō insuficiente!" };
    user.saldo -= eventoData.custo;
    user.saldo += eventoData.recompensa.ryō;
    user.xp += eventoData.recompensa.xp;
    this.levelUp(user);
    this.saveVilas();
    return { success: true, message: `🎉 Você participou do evento "${eventoData.nome}"! Ganhou ${eventoData.recompensa.ryō} ryō e ${eventoData.recompensa.xp} XP!` };
}
    static existVila(nome) {
        return vilasRPG.some((vila) => rmLetras(nome) === vila.nome2);
    }

    static limitVila(txt) {
        const index = vilasRPG.findIndex((v) => v.nome2 === rmLetras(txt));
        if (index === -1) return true;
        return vilasRPG[index].moradores.length >= vilasRPG[index].level * vilasRPG[index].populacaoMax;
    }

    static findVila(usu) {
        const vila = vilasRPG.find((v) => v.moradores.some((m) => m.id === usu));
        return vila ? vila.nome : "inexistente";
    }

    static getUserData(usu) {
        const vilaIndex = vilasRPG.findIndex((v) => v.moradores.some((m) => m.id === usu));
        if (vilaIndex === -1) return null;
        return vilasRPG[vilaIndex].moradores.find((m) => m.id === usu);
    }

    static isUserInVila(id) {
        return vilasRPG.some((vila) => vila.moradores.some((m) => m.id === id));
    }

    static registerUser(usu, name, vila_nome, cla_nome) {
    const vilaIndex = vilasRPG.findIndex((v) => v.nome2 === rmLetras(vila_nome));
    if (vilaIndex === -1) return { success: false, message: "Vila inválida!" };
    const vilaConfig = vilas.find((v) => v.nome === vila_nome);
    if (!vilaConfig.clãs.includes(cla_nome)) return { success: false, message: "Clã inválido para esta vila!" };
    const claData = clãs.find((c) => c.nome === cla_nome);
    if (!claData) return { success: false, message: "Clã inválido!" };
    const bank = bancos[alerandom(bancos.length)];

    vilasRPG[vilaIndex].moradores.push({
        id: usu,
        nome: name,
        banco: `${bank.nome} ${bank.emoji}`,
        cla: cla_nome,
        kekkeiGenkai: claData.kekkeiGenkai,
        habilidades: claData.habilidades,
        registro: { data: sendHours("DD/MM/YYYY"), hora: sendHours("HH:mm") },
        saldo: 0,
        casa: false,
        lv_casa: 0,
        inventarioMax: 0,
        veiculo: [],
        trabalho: [],
        inventario: [],
        nivel: 1,
        xp: 0,
        chakra: claData.bonus.chakra || 50,
        stats: { ...claData.bonus },
        rank: "Genin",
        bijuu: null,
        jutsus: [],
        ultimoTreino: null,
        ultimaHabilidade: null, // Novo campo
        ultimoTreinoBijuu: null // Novo campo
    });
    this.saveVilas();
    return { success: true, message: `Usuário ${name} registrado em ${vila_nome} como ${cla_nome}!` };
}

    static removeUser(usu) {
        let removed = false;
        vilasRPG.forEach((vila) => {
            const index = vila.moradores.findIndex((m) => m.id === usu);
            if (index !== -1) {
                if (vila.moradores[index].bijuu) {
                    const bijuu = bijuusRPG.find((b) => b.nome === vila.moradores[index].bijuu);
                    if (bijuu) bijuu.jinchuriki = null;
                }
                vila.moradores.splice(index, 1);
                removed = true;
            }
        });
        if (removed) {
            this.saveVilas();
            return { success: true, message: "Usuário removido com sucesso!" };
        }
        return { success: false, message: "Usuário não encontrado!" };
    }

    static transferMoney(fromUser, toUser, amount) {
        const fromData = this.getUserData(fromUser);
        const toData = this.getUserData(toUser);
        if (!fromData || !toData) return { success: false, message: "Usuário(s) não encontrado(s)!" };
        if (fromData.saldo < amount) return { success: false, message: "Saldo insuficiente!" };

        const bankFrom = bancos.find((b) => fromData.banco.includes(b.nome));
        const taxa = bankFrom.taxa * amount;

        fromData.saldo -= amount + taxa;
        toData.saldo += amount;
        this.saveVilas();
        return { success: true, message: `Transferência de ${amount} ryō realizada! Taxa: ${taxa} ryō.` };
    }

    static work(userId, jobName) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };
        this.applyDailyBenefits(user);
        if (!user.habilidades.includes(jobName)) return { success: false, message: "Habilidade inválida!" };

        const jobData = { salarioBase: 500, xpPorHora: 50 };
        if (!user.trabalho.some((t) => t.nome === jobName)) {
            user.trabalho.push({ nome: jobName, horas: 0, ultimaTrabalhada: null });
        }

        const userJob = user.trabalho.find((t) => t.nome === jobName);
        const now = moment.tz("America/Sao_Paulo");
        if (userJob.ultimaTrabalhada && now.diff(moment(userJob.ultimaTrabalhada), "hours") < 1) {
            return { success: false, message: "Aguarde o cooldown de 1 hora!" };
        }

        userJob.horas += 1;
        userJob.ultimaTrabalhada = now;
        user.saldo += jobData.salarioBase;
        user.xp += jobData.xpPorHora;

        const xpNeeded = user.nivel * 1000;
        if (user.xp >= xpNeeded) {
            user.nivel += 1;
            user.xp = 0;
            if (user.nivel >= 5 && user.rank === "Genin") user.rank = "Chunin";
            else if (user.nivel >= 10 && user.rank === "Chunin") user.rank = "Jounin";
        }

        this.saveVilas();
        return { success: true, message: `Trabalhou em ${jobName}! Ganhou ${jobData.salarioBase} ryō e ${jobData.xpPorHora} XP.` };
    }

    static startMission(userId, missionName) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };
        this.applyDailyBenefits(user);
        const mission = missões.find((m) => m.nome === missionName);
        if (!mission) return { success: false, message: "Missão inválida!" };
        if (user.rank === "Genin" && !["D", "C"].includes(mission.rank)) return { success: false, message: "Rank insuficiente para esta missão!" };
        if (user.rank === "Chunin" && mission.rank === "S") return { success: false, message: "Rank insuficiente para esta missão!" };

        const successChance = 100 - mission.dificuldade * 10 + user.nivel * 5 + (user.stats.inteligência || 0);
        const success = alerandom(100) < successChance;

        if (success) {
            user.saldo += mission.recompensa.ryō;
            user.xp += mission.recompensa.xp;
            mission.recompensa.itens.forEach((item) => {
                if (user.inventario.length < (user.inventarioMax || 0)) {
                    user.inventario.push({ tipo: "Item", nome: item });
                }
            });
        } else {
            user.chakra -= mission.dificuldade * 10;
            if (user.chakra < 0) user.chakra = 0;
        }

        const xpNeeded = user.nivel * 1000;
        if (user.xp >= xpNeeded) {
            user.nivel += 1;
            user.xp = 0;
            if (user.nivel >= 5 && user.rank === "Genin") user.rank = "Chunin";
            else if (user.nivel >= 10 && user.rank === "Chunin") user.rank = "Jounin";
        }

        this.saveVilas();
        return {
            success,
            message: success
                ? `Missão "${missionName}" concluída! Ganhou ${mission.recompensa.ryō} ryō, ${mission.recompensa.xp} XP e itens: ${mission.recompensa.itens.join(", ")}.`
                : `Missão "${missionName}" falhou! Perdeu ${mission.dificuldade * 10} chakra.`
        };
    }

    static battle(userId, opponentId, selectedJutsu) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };
        this.applyDailyBenefits(user);

        let opponent;
        if (opponentId.startsWith("npc_")) {
            const npcName = opponentId.replace("npc_", "");
            opponent = vilasRPG.flatMap((v) => v.npcs).find((n) => n.nome === npcName);
            if (!opponent) return { success: false, message: "NPC não encontrado!" };
            if (opponent.status === "morto") return { success: false, message: "Este NPC está morto!" };
        } else {
            opponent = this.getUserData(opponentId);
            if (!opponent) return { success: false, message: "Oponente não encontrado!" };
        }

        const jutsu = selectedJutsu ? jutsus.find((j) => j.nome === selectedJutsu && user.jutsus.includes(selectedJutsu)) : null;
        if (selectedJutsu && !jutsu) return { success: false, message: "Jutsu inválido ou não aprendido!" };

        const userStrength =
            (user.stats.força || 10) +
            (user.stats.chakra || 50) +
            (user.stats.precisão || 0) +
            (user.bijuu ? bijuusRPG.find((b) => b.nome === user.bijuu)?.bonus.chakra || 0 : 0) +
            (jutsu ? jutsu.dano : 0);

        const opponentStrength = opponent.stats
            ? (opponent.stats.força || 10) +
              (opponent.stats.chakra || 50) +
              (opponent.stats.precisão || 0) +
              (opponent.jutsus ? opponent.jutsus.reduce((sum, j) => sum + (jutsus.find((jt) => jt.nome === j)?.dano || 0), 0) : 0)
            : 50;

        const successChance = (userStrength / (userStrength + opponentStrength)) * 100;
        const success = alerandom(100) < successChance;

        const chakraCost = jutsu ? jutsu.custo.chakra : 20;
        user.chakra -= chakraCost;
        if (user.chakra < 0) user.chakra = 0;

        let rewardRyō = 1000;
        let rewardXP = 200;
        if (opponent.rank === "Hokage" || opponent.rank.includes("kage")) {
            rewardRyō = 5000;
            rewardXP = 500;
        } else if (opponent.rank === "Jounin") {
            rewardRyō = 2000;
            rewardXP = 300;
        }

        if (success) {
            user.saldo += rewardRyō;
            user.xp += rewardXP;
            if (user.inventario.length < (user.inventarioMax || 0)) {
                user.inventario.push({ tipo: "Vitória", nome: opponent.nome || opponentId });
            }
        }

        const xpNeeded = user.nivel * 1000;
        if (user.xp >= xpNeeded) {
            user.nivel += 1;
            user.xp = 0;
            if (user.nivel >= 5 && user.rank === "Genin") user.rank = "Chunin";
            else if (user.nivel >= 10 && user.rank === "Chunin") user.rank = "Jounin";
        }

        this.saveVilas();
        return {
            success,
            message: success
                ? `Vitória contra ${opponent.nome || opponentId} usando ${jutsu ? jutsu.nome : "ataque básico"}! Ganhou ${rewardRyō} ryō e ${rewardXP} XP.`
                : `Derrota contra ${opponent.nome || opponentId}! Perdeu ${chakraCost} chakra.`
        };
    }

    static sealBijuu(userId, bijuuNome) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };
        if (user.bijuu) return { success: false, message: "Você já possui um bijuu selado!" };
        const bijuu = bijuusRPG.find((b) => b.nome === bijuuNome && !b.jinchuriki);
        if (!bijuu) return { success: false, message: "Bijuu inválido ou já selado!" };

        if (user.cla === "Uzumaki" || user.habilidades.includes("Fuuinjutsu")) {
            bijuu.jinchuriki = userId;
            user.bijuu = bijuuNome;
            user.chakra += bijuu.bonus.chakra;
            user.stats = { ...user.stats, ...bijuu.bonus };
            this.saveVilas();
            return { success: true, message: `Bijuu ${bijuuNome} selado com sucesso!` };
        }
        return { success: false, message: "Requer clã Uzumaki ou habilidade Fuuinjutsu!" };
    }

    static comprarCasa(userId, tipoCasa) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };
        if (user.casa) return { success: false, message: "Você já possui uma casa!" };

        const casa = casas.find(c => c.tipo === tipoCasa);
        if (!casa) return { success: false, message: "Tipo de casa inválido!" };
        if (user.nivel < casa.requisitos.nivel || !this.checkRank(user.rank, casa.requisitos.rank)) {
            return { success: false, message: `Requisitos insuficientes! Necessário nível ${casa.requisitos.nivel} e rank ${casa.requisitos.rank}.` };
        }
        if (user.saldo < casa.custo) return { success: false, message: "Ryō insuficiente!" };

        user.saldo -= casa.custo;
        user.casa = tipoCasa;
        user.lv_casa = 1;
        user.stats.resistência = (user.stats.resistência || 0) + casa.beneficios.resistenciaBonus;
        user.inventarioMax = casa.beneficios.espacoInventario;

        this.applyDailyBenefits(user);
        this.saveVilas();
        return { success: true, message: `Casa "${tipoCasa}" comprada com sucesso por ${casa.custo} ryō!` };
    }

    static melhorarCasa(userId) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };
        if (!user.casa) return { success: false, message: "Você não possui uma casa!" };

        const casa = casas.find(c => c.tipo === user.casa);
        if (!casa) return { success: false, message: "Casa inválida!" };
        if (user.lv_casa >= casa.nivelMax) return { success: false, message: "Sua casa já está no nível máximo!" };

        const custoUpgrade = casa.custoUpgrade[user.lv_casa];
        if (user.saldo < custoUpgrade) return { success: false, message: `Ryō insuficiente! Necessário ${custoUpgrade} ryō.` };

        user.saldo -= custoUpgrade;
        user.lv_casa += 1;
        user.inventarioMax = casa.beneficios.espacoInventario + (user.lv_casa - 1) * 2;
        user.stats.resistência = (user.stats.resistência || 0) + casa.beneficios.resistenciaBonus;

        this.applyDailyBenefits(user);
        this.saveVilas();
        return { success: true, message: `Casa "${user.casa}" melhorada para o nível ${user.lv_casa}!` };
    }

    static venderCasa(userId) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };
        if (!user.casa) return { success: false, message: "Você não possui uma casa!" };

        const casa = casas.find(c => c.tipo === user.casa);
        if (!casa) return { success: false, message: "Casa inválida!" };

        const valorVenda = Math.floor(casa.custo * 0.7);
        user.saldo += valorVenda;
        user.stats.resistência = (user.stats.resistência || 0) - casa.beneficios.resistenciaBonus;
        user.casa = false;
        user.lv_casa = 0;
        user.inventarioMax = 0;

        this.saveVilas();
        return { success: true, message: `Casa "${casa.tipo}" vendida por ${valorVenda} ryō!` };
    }

    static applyDailyBenefits(user) {
        const casa = casas.find(c => c.tipo === user.casa);
        if (!casa) return;

        user.chakra += casa.beneficios.regeneracaoChakra * user.lv_casa;
        if (user.chakra > (user.stats.chakra || 50)) {
            user.chakra = user.stats.chakra || 50;
        }
    }

    static checkRank(userRank, requiredRank) {
        const ranks = ["Genin", "Chunin", "Jounin", "Sannin", "Hokage"];
        return ranks.indexOf(userRank) >= ranks.indexOf(requiredRank);
    }

    static meuPerfilRPG(userId) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };

        const casa = casas.find(c => c.tipo === user.casa);
        const casaInfo = user.casa
            ? `Nível ${user.lv_casa} (${casa.descricao}, +${casa.beneficios.regeneracaoChakra * user.lv_casa} chakra/dia, ${user.inventarioMax} slots)`
            : "Sem casa";

        return {
            success: true,
            message: `📜 Perfil de ${user.nome}\n` +
                     `🏮 Vila: ${this.findVila(userId)}\n` +
                     `👨‍👩‍👧 Clã: ${user.cla} (${user.kekkeiGenkai})\n` +
                     `🥋 Rank: ${user.rank}\n` +
                     `📈 Nível: ${user.nivel} (XP: ${user.xp}/${user.nivel * 1000})\n` +
                     `🧬 Chakra: ${user.chakra}\n` +
                     `💰 Saldo: ${user.saldo} ryō\n` +
                     `🏠 Casa: ${casaInfo}\n` +
                     `🚗 Veículos: ${user.veiculo.length > 0 ? user.veiculo.map((v) => v.tipo).join(", ") : "Nenhum"}\n` +
                     `⚔️ Jutsus: ${user.jutsus.length > 0 ? user.jutsus.join(", ") : "Nenhum"}\n` +
                     `🐉 Bijuu: ${user.bijuu || "Nenhum"}\n` +
                     `🎒 Inventário: ${user.inventario.length > 0 ? user.inventario.map((i) => i.nome).join(", ") : "Vazio"} (Máx: ${user.inventarioMax || 0})\n` +
                     `📊 Stats: ${Object.entries(user.stats).map(([k, v]) => `${k}: ${v}`).join(", ")}`
        };
    }

    static meuCla(userId) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };
        const claData = clãs.find((c) => c.nome === user.cla);
        if (!claData) return { success: false, message: "Clã não encontrado!" };

        return {
            success: true,
            message: `👨‍👩‍👧 Clã: ${user.cla}\n` +
                     `🏮 Vila: ${claData.vila}\n` +
                     `🧬 Kekkei Genkai: ${claData.kekkeiGenkai}\n` +
                     `⚔️ Habilidades: ${claData.habilidades.join(", ")}\n` +
                     `📊 Bônus: ${Object.entries(claData.bonus).map(([k, v]) => `${k}: ${v}`).join(", ")}`
        };
    }

    static jutsus(userId) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };

        const availableJutsus = jutsus.filter(
            (j) => (!j.requisitos.cla || j.requisitos.cla.includes(user.cla)) && user.nivel >= j.requisitos.nivel && !user.jutsus.includes(j.nome)
        );

        return {
            success: true,
            message: `⚔️ Jutsus de ${user.nome}: ${user.jutsus.length > 0 ? user.jutsus.join(", ") : "Nenhum"}\n` +
                     `📚 Jutsus disponíveis para aprendizado:\n` +
                     (availableJutsus.length > 0
                        ? availableJutsus
                              .map((j) => `${j.nome} (${j.tipo}, ${j.elemento || "Nenhum"}) - Custo: ${j.custo.ryō} ryō, ${j.custo.chakra} chakra, Nível: ${j.requisitos.nivel}`)
                              .join("\n")
                        : "Nenhum jutsu disponível no momento.")
        };
    }

    static learnJutsu(userId, jutsuNome) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };
        const jutsu = jutsus.find((j) => j.nome === jutsuNome);
        if (!jutsu) return { success: false, message: "Jutsu inválido!" };
        if (jutsu.requisitos.cla && !jutsu.requisitos.cla.includes(user.cla)) return { success: false, message: "Clã inválido para este jutsu!" };
        if (user.nivel < jutsu.requisitos.nivel) return { success: false, message: "Nível insuficiente!" };
        if (user.saldo < jutsu.custo.ryō) return { success: false, message: "Ryō insuficiente!" };
        if (user.jutsus.includes(jutsuNome)) return { success: false, message: "Jutsu já aprendido!" };

        user.saldo -= jutsu.custo.ryō;
        user.jutsus.push(jutsuNome);
        this.saveVilas();
        return { success: true, message: `Jutsu ${jutsuNome} aprendido com sucesso!` };
    }

    static bijuu(userId) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };

        const availableBijuus = bijuusRPG.filter((b) => !b.jinchuriki).map((b) => b.nome);

        return {
            success: true,
            message: `🐉 Bijuu selado: ${user.bijuu || "Nenhum"}\n` +
                     `📜 Bijuus disponíveis: ${availableBijuus.length > 0 ? availableBijuus.join(", ") : "Nenhum disponível"}`
        };
    }

    static listarCasas(userId) {
        const user = this.getUserData(userId);
        if (!user) return { success: false, message: "Usuário não encontrado!" };

        const casasDisponiveis = casas.filter(
            c => this.checkRank(user.rank, c.requisitos.rank) && user.nivel >= c.requisitos.nivel
        );

        return {
            success: true,
            message: `🏠 Casas disponíveis para ${user.nome}:\n` +
                     (casasDisponiveis.length > 0
                        ? casasDisponiveis
                              .map(c => `${c.tipo} - ${c.descricao}\nCusto: ${c.custo} ryō, Requisitos: Nível ${c.requisitos.nivel}, Rank ${c.requisitos.rank}`)
                              .join("\n\n")
                        : "Nenhuma casa disponível para o seu nível ou rank.")
        };
    }
}

// Exportações
module.exports = {
    vilasRPG,
    VilaManager,
    bancos,
    vilas,
    clãs,
    bijuus,
    missões,
    jutsus,
    casas,
    totalUsersNarutoRPG: () => vilasRPG.flatMap((vila) => vila.moradores.map((m) => ({ UID: m.id, nick: m.nome })))
};