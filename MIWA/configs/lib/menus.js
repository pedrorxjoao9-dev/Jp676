const fs = require('fs');
const colors = require("colors");

exports.menu = (prefix, NomeDoBot, pushname, isCargo, isChVip) => {
return  `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
🩵 𝐈𝐍𝐅𝐎-𝐁𝐎𝐓/𝐃𝐎𝐍𝐎 🩵 
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃═꙰≛❊✮⪩ ʙᴏᴛ: ${NomeDoBot}
┃═꙰≛❊✮⪩ ᴜsᴜᴀʀɪᴏ: ${pushname} 
┃═꙰≛❊✮⪩ ᴄᴀʀɢᴏ: ${isCargo}
┃═꙰≛❊✮⪩ ᴠɪᴘ: ${isChVip}
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐃𝐈𝐕𝐄𝐑𝐒❍̸𝐒 𝐌𝐄𝚴𝐔𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Menup
┃╎ ✯  ${prefix}menu-aliança
┃╎ ✯  ${prefix}Menuadm
┃╎ ✯  ${prefix}Menudono
┃╎ ✯  ${prefix}Menubrincadeiras
┃╎ ✯  ${prefix}Menulogos
┃╎ ✯  ${prefix}Menualteradores
┃╎ ✯  ${prefix}consultas
┃╎ ✯  ${prefix}semprefixo
┃╎ ✯  ${prefix}Menuefeitos
┃╎ ✯  ${prefix}Menu18
┃╎ ✯  ${prefix}Hentai
┃╎ ✯  ${prefix}Menuvip
┃╎ ✯  ${prefix}Menucoins
┃╎ ✯  ${prefix}Lojinha
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛`;
};

exports.menuPrincipal = (prefix) => {
return  `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
 🩵  𝐃𝐈𝐕𝐄𝐑𝐒❍̸𝐒 𝐌𝐄𝚴𝐔𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Menudono
┃╎ ✯  ${prefix}Menuadm
┃╎ ✯  ${prefix}Menuvip
┃╎ ✯  ${prefix}Efeitosimg
┃╎ ✯  ${prefix}Logos
┃╎ ✯  ${prefix}hentai
┃╎ ✯  ${prefix}menu18
┃╎ ✯  ${prefix}Brincadeiras
┃╎ ✯  ${prefix}Menucoins
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
 🩵  𝐂𝐌𝐃𝐒 𝐃𝐄 𝐌𝐄𝐌𝐁𝐑❍ 🩵̸
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Bug (Questione/Erros) 
┃╎ ✯  ${prefix}Sugestao (Dica/Sugestão)
┃╎ ✯  ${prefix}Avalie (O quanto é bom)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
 🩵  𝐂𝐌𝐃𝐒-𝐈𝐍𝐅❍̸𝐑𝐌𝐀𝐓𝐈𝐕𝐎𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Ping (Velocidade/Up) 
┃╎ ✯  ${prefix}canal (canal oficial da miwa)
┃╎ ✯  ${prefix}grupofc (grupo oficial da miwa)
┃╎ ✯  ${prefix}Atividade (do Grupo)
┃╎ ✯  ${prefix}Rankativo
┃╎ ✯  ${prefix}Checkativo (@Marcar)
┃╎ ✯  ${prefix}Ranklevel (do Grupo) 
┃╎ ✯  ${prefix}Consultar_vip
┃╎ ✯  ${prefix}Dados
┃╎ ✯  ${prefix}Infobemvindo
┃╎ ✯  ${prefix}Idiomas (Gtts)
┃╎ ✯  ${prefix}Infodono
┃╎ ✯  ${prefix}Infoaluguel
┃╎ ✯  ${prefix}Infocmdvip
┃╎ ✯  ${prefix}Infovip
┃╎ ✯  ${prefix}infoff (id)
┃╎ ✯  ${prefix}infoff2 (id)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Play (Nome)
┃╎ ✯  ${prefix}play2 (nome)
┃╎ ✯  ${prefix}play3 (nome)
┃╎ ✯  ${prefix}play4 (nome)
┃╎ ✯  ${prefix}Playvid (Nome)
┃╎ ✯  ${prefix}Playdoc (Nome)
┃╎ ✯  ${prefix}Playmix (Nome)
┃╎ ✯  ${prefix}Shazam (@audio)
┃╎ ✯  ${prefix}Audiomeme (Nome)
┃╎ ✯  ${prefix}Spotify (Link) 
┃╎ ✯  ${prefix}Tiktok (Link) 
┃╎ ✯  ${prefix}Tiktokaudio (Link)
┃╎ ✯  ${prefix}Instagram (Link) 
┃╎ ✯  ${prefix}Instaaudio (Link) 
┃╎ ✯  ${prefix}Threads (Link)
┃╎ ✯  ${prefix}Kwai (Link/Pesquisa)
┃╎ ✯  ${prefix}Multidl (Link)
┃╎ ✯  ${prefix}Soundcloud (Link)
┃╎ ✯  ${prefix}Mediafire (Link)
┃╎ ✯  ${prefix}Googledrive (Link)
┃╎ ✯  ${prefix}Pinterestmp4 (Link)
┃╎ ✯  ${prefix}Gerarlink (img/vid)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐏𝐄𝐒𝐐𝐔𝐈𝐒𝐀𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Pensador (Nome) 
┃╎ ✯  ${prefix}Nasa (Ex: 19-10-2007)
┃╎ ✯  ${prefix}Clima (Cidade)
┃╎ ✯  ${prefix}Book (Nome do Livro)
┃╎ ✯  ${prefix}Movie (Nome do Filme)
┃╎ ✯  ${prefix}Imdb (Nome do Filme)
┃╎ ✯  ${prefix}Imdbinfo (Link do Filme)
┃╎ ✯  ${prefix}Animetv (Nome do Anime)
┃╎ ✯  ${prefix}Serie (Nome da Série)
┃╎ ✯  ${prefix}Lyrics (Música) 
┃╎ ✯  ${prefix}Lyrics2 (Música) 
┃╎ ✯  ${prefix}Playstore (Nome) 
┃╎ ✯  ${prefix}Aptoide (Nome)
┃╎ ✯  ${prefix}Happymod (Nome)
┃╎ ✯  ${prefix}Uptodown (Nome)
┃╎ ✯  ${prefix}Receita (Nome)
┃╎ ✯  ${prefix}Signo (Signo) 
┃╎ ✯  ${prefix}Amazon (Nome) 
┃╎ ✯  ${prefix}Googlesrc (Nome)
┃╎ ✯  ${prefix}Memedroid
┃╎ ✯  ${prefix}iFunnyvideo
┃╎ ✯  ${prefix}Wikipedia (Nome) 
┃╎ ✯  ${prefix}Pinterest (Nome) 
┃╎ ✯  ${prefix}Gimage (Nome) 
┃╎ ✯  ${prefix}Ytplaylist (Link)
┃╎ ✯  ${prefix}Ytsearch (Nome)
┃╎ ✯  ${prefix}Scep (Número)
┃╎ ✯  ${prefix}Promocell (Celular)
┃╎ ✯  ${prefix}Igsh (@usuário)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐈𝐍𝐓𝐄𝐋𝐈𝐆𝐄𝐍𝐂𝐈𝐀 (𝐈𝐀) 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Gemini (Pergunta)
┃╎ ✯  ${prefix}Bard (Pergunta)
┃╎ ✯  ${prefix}Summerize (Texto)
┃╎ ✯  ${prefix}Totext (Mencionar-audio)
┃╎ ✯  ${prefix}Gpt (Texto)
┃╎ ✯  ${prefix}Gpt-3.5 (Texto)
┃╎ ✯  ${prefix}Imagine (Sua ideia)
┃╎ ✯  ${prefix}Redacao (Tema)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐍𝐎𝐓𝐈𝐂𝐈𝐀𝐒/𝐉𝐎𝐑𝐍𝐀𝐋 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Getnoticias (Tema)
┃╎ ✯  ${prefix}basquete
┃╎ ✯  ${prefix}Esportenews (Notícias)
┃╎ ✯  ${prefix}Gamenews (Notícias)
┃╎ ✯  ${prefix}Brasileirao (Tabela)
┃╎ ✯  ${prefix}Bbb24news (Notícias)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
 🩵  𝐅𝐈𝐆𝐔𝐑𝐈𝚴𝐇𝚫𝐒  🩵  
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}figurinha (figurinhas salva)
┃╎ ✯  ${prefix}savefig (marque a figurinha)
┃╎ ✯  ${prefix}getfig (nome da figurinha)
┃╎ ✯  ${prefix}Ttp (Seu texto)
┃╎ ✯  ${prefix}Fsticker (Marcar-foto)
┃╎ ✯  ${prefix}Sticker (Marcar-foto)
┃╎ ✯  ${prefix}Toimg (Marcar-sticker)
┃╎ ✯  ${prefix}packsticker (pack-figurinha ale)
┃╎ ✯  ${prefix}Stmetadata (Marcar-sticker)
┃╎ ✯  ${prefix}Attp (Seu texto)
┃╎ ✯  ${prefix}Attp2 (Seu texto)
┃╎ ✯  ${prefix}Roubar (Texto/Texto)
┃╎ ✯  ${prefix}Take (Renomear a figurinha)
┃╎ ✯  ${prefix}Rgtake (Texto|Texto) - Registrar sua marca ďágua.
┃╎ ✯  ${prefix}Qc (Coloque seu texto)
┃╎ ✯  ${prefix}Figuweb (Texto/Cor)
┃╎ ✯  ${prefix}Rntake (Texto|Texto) - Renomeia 
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
 🩵  𝐑𝐀𝐍𝐃𝐎𝐌-𝐂𝐌𝐃𝐒  🩵  
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Gtts (Idioma + Texto)
┃╎ ✯  ${prefix}Tagme 
┃╎ ✯  ${prefix}Emoji (😏/Whatsapp)
┃╎ ✯  ${prefix}Emojimix (Emoji+Emoji)
┃╎ ✯  ${prefix}Tabela (Letras/Simbolos) 
┃╎ ✯  ${prefix}Conselhobiblico
┃╎ ✯  ${prefix}Cantadas
┃╎ ✯  ${prefix}Conselhos
┃╎ ✯  ${prefix}Simi (Hable com ela)  
┃╎ ✯  ${prefix}Perfil
┃╎ ✯  ${prefix}Perfil2
┃╎ ✯  ${prefix}Calcular (10 + 10)
┃╎ ✯  ${prefix}Morechat (msg1/msg2)
┃╎ ✯  ${prefix}Obesidade (peso/altura)
┃╎ ✯  ${prefix}Contardias (DD/MM/YYYY)
┃╎ ✯  ${prefix}Fazernick (Oq deseja)
┃╎ ✯  ${prefix}Ptvmsg (Mencione-V)
┃╎ ✯  ${prefix}Traduzir (Palavra)
┃╎ ✯  ${prefix}Listaddd (Código do Estado)
┃╎ ✯  ${prefix}Listaddi (Código do País)
┃╎ ✯  ${prefix}Listaddd (Número)
┃╎ ✯  ${prefix}Destrava
┃╎ ✯  ${prefix}Destrava2
┃╎ ✯  ${prefix}Gerarcpf
┃╎ ✯  ${prefix}Tinyurl (Link)
┃╎ ✯  ${prefix}Cuttly (Link)
┃╎ ✯  ${prefix}Bitly (Link)
┃╎ ✯  ${prefix}Dinextenso (Valor)
┃╎ ✯  ${prefix}Sip (Número)
┃╎ ✯  ${prefix}Validarcnpj (número)
┃╎ ✯  ${prefix}Validarcpf (número)
┃╎ ✯  ${prefix}Qrcode (txt/url)
┃╎ ✯  ${prefix}Gethtml (url)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
`;
};

exports.adms = (prefix) => {
return `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
 🩵 𝐂❍̸𝐌𝚫𝚴𝐃❍̸𝐒 𝚫𝐃𝐌𝐒 🩵 
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Antiimg (1/0)
┃╎ ✯  ${prefix}Antivideo (1/0)
┃╎ ✯  ${prefix}Antiaudio (1/0)
┃╎ ✯  ${prefix}Antisticker (1/0)
┃╎ ✯  ${prefix}Antiloc (1/0)
┃╎ ✯  ${prefix}Anticontato (1/0)
┃╎ ✯  ${prefix}Antiddd (1/0)
┃╎ ✯  ${prefix}Antidoc (1/0)
┃╎ ✯  ${prefix}Antilinkgp (1/0)
┃╎ ✯  ${prefix}Antilinkhard (1/0)
┃╎ ✯  ${prefix}Antilinkeasy (1/0)
┃╎ ✯  ${prefix}Antifake (1/0)
┃╎ ✯  ${prefix}Antinotas (1/0)
┃╎ ✯  ${prefix}Antipalavra (1/0)
┃╎ ✯  ${prefix}Anticatalogo (1/0)
┃╎ ✯  ${prefix}Antipalavrao (1/0)
┃╎ ✯  ${prefix}Limitecaracteres (1/0)
┃╎ ✯  ${prefix}Bemvindo (1/0)
┃╎ ✯  ${prefix}Bemvindo2 (1/0)
┃╎ ✯  ${prefix}Simih (1/0)
┃╎ ✯  ${prefix}Autosticker (1/0)
┃╎ ✯  ${prefix}Autorepo (1/0)
┃╎ ✯  ${prefix}Leveling (1/0)
┃╎ ✯  ${prefix}Odelete (1/0)
┃╎ ✯  ${prefix}x9visuunica (1/0)
┃╎ ✯  ${prefix}x9 (1/0)
┃╎ ✯  ${prefix}So_adm
┃╎ ✯  ${prefix}Limitecomandos
┃╎ ✯  ${prefix}Ephemeral
┃╎ ✯  ${prefix}Multiprefixo (1/0)
┃╎ ✯  ${prefix}Tempocmd (segundos)
┃╎ ✯  ${prefix}Antiddd-list
┃╎ ✯  ${prefix}Add_ddd 
┃╎ ✯  ${prefix}Del_ddd
┃╎ ✯  ${prefix}Legenda_imagem (Texto)
┃╎ ✯  ${prefix}Legenda_video (Texto)
┃╎ ✯  ${prefix}Legenda_estrangeiro (Texto)
┃╎ ✯  ${prefix}Legendabv (Texto)
┃╎ ✯  ${prefix}Legendasaiu (Texto)
┃╎ ✯  ${prefix}Legendabv2 (Texto)
┃╎ ✯  ${prefix}Legendasaiu2 (Texto)
┃╎ ✯  ${prefix}Autorizar (Solicitações)
┃╎ ✯  ${prefix}Listanegra (Número)
┃╎ ✯  ${prefix}Tirardalista (Número)
┃╎ ✯  ${prefix}ListanegraG (Número)
┃╎ ✯  ${prefix}TirardalistaG (Número)
┃╎ ✯  ${prefix}Add_prefixo
┃╎ ✯  ${prefix}Tirar_prefixo
┃╎ ✯  ${prefix}Banghost
┃╎ ✯  ${prefix}Mutelist (Lista-Mutados)
┃╎ ✯  ${prefix}Mute (@mencionar)
┃╎ ✯  ${prefix}Desmute (@mencionar)
┃╎ ✯  ${prefix}Add 5511...
┃╎ ✯  ${prefix}Reviver (mencionar-msg)
┃╎ ✯  ${prefix}Kick [@]
┃╎ ✯  ${prefix}ultplv [@]
┃╎ ✯  ${prefix}Ban (mencionar-msg)
┃╎ ✯  ${prefix}Promover [@] (Ser-admin)
┃╎ ✯  ${prefix}Rebaixar [@] (Rebaixar-adm)
┃╎ ✯  ${prefix}Rmphotogp
┃╎ ✯  ${prefix}Ephemeral (M. temporárias)
┃╎ ✯  ${prefix}Descgp (Texto)
┃╎ ✯  ${prefix}Nomegp (Nome)
┃╎ ✯  ${prefix}Totag (Mencionar algo)
┃╎ ✯  ${prefix}Grupo
┃╎ ✯  ${prefix}Status
┃╎ ✯  ${prefix}Limpar
┃╎ ✯  ${prefix}Atividades
┃╎ ✯  ${prefix}Linkgp
┃╎ ✯  ${prefix}Revlinkgp
┃╎ ✯  ${prefix}Grupoinfo
┃╎ ✯  ${prefix}Blockcmdgp (cmd)
┃╎ ✯  ${prefix}Unblockcmdgp (cmd)
┃╎ ✯  ${prefix}Listbcmdgp
┃╎ ✯  ${prefix}Hidetag (txt-marcação)
┃╎ ✯  ${prefix}Marcar (@)
┃╎ ✯  ${prefix}Marcar2 (wa.me)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
`;
};

exports.menudono = (prefix) => {
return `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
 🩵  𝐀𝐋𝐄𝐀𝐓𝐎𝐑𝐈𝐎𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Setprefix
┃╎ ✯  ${prefix}Fotomenu
┃╎ ✯  ${prefix}Fundobemvindo
┃╎ ✯  ${prefix}Fundosaiu
┃╎ ✯  ${prefix}Fundolevel
┃╎ ✯  ${prefix}Servip
┃╎ ✯  ${prefix}addcase
┃╎ ✯  ${prefix}Listagp
┃╎ ✯  ${prefix}Antipalavrão (1/0)
┃╎ ✯  ${prefix}Antiligar (1/0)
┃╎ ✯  ${prefix}Fazertm (Texto)
┃╎ ✯  ${prefix}Rgtm
┃╎ ✯  ${prefix}Tirardatm
┃╎ ✯  ${prefix}Listatm
┃╎ ✯  ${prefix}Visualizarmsg
┃╎ ✯  ${prefix}Verificado-global (Selos)
┃╎ ✯  ${prefix}Audio-menu
┃╎ ✯  ${prefix}Addpalavra (palavrão)
┃╎ ✯  ${prefix}Delpalavra (palavrão)
┃╎ ✯  ${prefix}Ausente (fale-oq-faz)
┃╎ ✯  ${prefix}Ativo
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐀𝐋𝐔𝐆𝐔𝐄𝐋 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Modoaluguel (1/0)
┃╎ ✯  ${prefix}Addrent (@/dias)
┃╎ ✯  ${prefix}Tirarrent (dias)
┃╎ ✯  ${prefix}Delrent
┃╎ ✯  ${prefix}Cortesia24
┃╎ ✯  ${prefix}Listrent
┃╎ ✯  ${prefix}Lastrent
┃╎ ✯  ${prefix}Codelistrent
┃╎ ✯  ${prefix}Gerarcoderent (@/dias)
┃╎ ✯  ${prefix}Delcoderent (código)
┃╎ ✯  ${prefix}Gerarcodecort
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐏𝐑𝐄𝐌𝐈𝐔𝐌-𝐔𝐒𝐔/𝐂𝐌𝐃 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Delvip [@/dias]
┃╎ ✯  ${prefix}Addvip [@/dias]
┃╎ ✯  ${prefix}Cmdviplist
┃╎ ✯  ${prefix}Viplist
┃╎ ✯  ${prefix}Addcmdvip (cmd)
┃╎ ✯  ${prefix}Delcmdvip (cmd)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐏𝐑𝐈𝐕𝐀𝐂𝐈𝐃𝐀𝐃𝐄 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Wprivacyph
┃╎ ✯  ${prefix}Wprivacygp
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐁𝐋𝐎𝐂𝐊/𝐔𝐍𝐁𝐋𝐎𝐂𝐊 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Blockcmdg (comando)
┃╎ ✯  ${prefix}Unblockcmdg (comando)
┃╎ ✯  ${prefix}Listbcmdglobal
┃╎ ✯  ${prefix}Blockuser [@]
┃╎ ✯  ${prefix}Unblockuser [@]
┃╎ ✯  ${prefix}Bangp
┃╎ ✯  ${prefix}Unbangp
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐋𝐄𝐕𝐄𝐋𝐈𝐍𝐆 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Addlevel (quantidade)
┃╎ ✯  ${prefix}Tirarlevel (quantidade)
┃╎ ✯  ${prefix}Addxp (quantidade)
┃╎ ✯  ${prefix}Tirarxp (quantidade)
┃╎ ✯  ${prefix}Blocklevellist
┃╎ ✯  ${prefix}Blocklevel (@marcar)
┃╎ ✯  ${prefix}Unblocklevel (@marcar)
┃╎ ✯  ${prefix}Rmlevel (@marcar)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
`;
};

exports.menulogos = (prefix) => {
return `
┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐅𝐎𝐓❍̸ 𝐏𝐀𝐑𝐀 𝐏𝚵𝐑𝐅𝐈𝐋 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}fotoperfil
┃╎ ✯  ${prefix}fotoperfil2
┃╎ ✯  ${prefix}fotoperfil4
┃╎ ✯  ${prefix}fotoperfil4
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐋❍̸𝐆❍𝐒 𝟐 𝐓𝐄𝐗𝐓𝐎𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}marvel (Texto|Texto)
┃╎ ✯  ${prefix}pornhub (Texto|Texto)
┃╎ ✯  ${prefix}space (Texto|Texto)
┃╎ ✯  ${prefix}stone (Texto|Texto)
┃╎ ✯  ${prefix}steel (Texto|Texto)
┃╎ ✯  ${prefix}grafity (Texto|Texto)
┃╎ ✯  ${prefix}glitch3 (Texto|Texto)
┃╎ ✯  ${prefix}america (Texto|Texto)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐋❍̸𝐆❍𝐒 𝐃𝐄 𝟏 𝐓𝐄𝐗𝐓❍ 🩵 ̸  
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}angelwing (Texto)
┃╎ ✯  ${prefix}hackneon (Texto)
┃╎ ✯  ${prefix}fpsmascote (Texto)
┃╎ ✯  ${prefix}ffavatar (Texto)
┃╎ ✯  ${prefix}txtquadrinhos (Texto)
┃╎ ✯  ${prefix}mascotegame (Texto)
┃╎ ✯  ${prefix}angelglx (Texto)
┃╎ ✯  ${prefix}gizquadro (Texto)
┃╎ ✯  ${prefix}wingeffect (Texto)
┃╎ ✯  ${prefix}blackpink (Texto)
┃╎ ✯  ${prefix}metalgold (Texto)
┃╎ ✯  ${prefix}girlmascote (Texto)
┃╎ ✯  ${prefix}logogame (Texto)
┃╎ ✯  ${prefix}shadow (Texto)
┃╎ ✯  ${prefix}metalgold (Texto)
┃╎ ✯  ${prefix}cup (Texto)
┃╎ ✯  ${prefix}txtborboleta (Texto)
┃╎ ✯  ${prefix}cemiterio (Texto)
┃╎ ✯  ${prefix}efeitoneon (Texto)
┃╎ ✯  ${prefix}harryp (Texto)
┃╎ ✯  ${prefix}lobometal (Texto)
┃╎ ✯  ${prefix}neon2 (Texto)
┃╎ ✯  ${prefix}madeira (Texto)
┃╎ ✯  ${prefix}lovemsg3 (Texto)
┃╎ ✯  ${prefix}coffecup (Texto)
┃╎ ✯  ${prefix}coffecup2 (Texto)
┃╎ ✯  ${prefix}florwooden (Texto)
┃╎ ✯  ${prefix}narutologo (Texto)
┃╎ ✯  ${prefix}fire (Texto)
┃╎ ✯  ${prefix}romantic (Texto)
┃╎ ✯  ${prefix}smoke (Texto)
┃╎ ✯  ${prefix}papel (Texto)
┃╎ ✯  ${prefix}lovemsg (Texto)
┃╎ ✯  ${prefix}lovemsg2 (Texto)
┃╎ ✯  ${prefix}fiction (Texto)
┃╎ ✯  ${prefix}3dstone (Texto)
┃╎ ✯  ${prefix}areia (Texto)
┃╎ ✯  ${prefix}style (Texto)
┃╎ ✯  ${prefix}blood (Texto)
┃╎ ✯  ${prefix}pink (Texto)
┃╎ ✯  ${prefix}cattxt (Texto)
┃╎ ✯  ${prefix}neondevil (Texto)
┃╎ ✯  ${prefix}carbon (Texto)
┃╎ ✯  ${prefix}metalfire (Texto)
┃╎ ✯  ${prefix}thunder (Texto)
┃╎ ✯  ${prefix}vidro (Texto)
┃╎ ✯  ${prefix}jokerlogo (Texto)
┃╎ ✯  ${prefix}transformer (Texto)
┃╎ ✯  ${prefix}demonfire (Texto)
┃╎ ✯  ${prefix}jeans (Texto)
┃╎ ✯  ${prefix}metalblue (Texto)
┃╎ ✯  ${prefix}natal (Texto)
┃╎ ✯  ${prefix}ossos (Texto)
┃╎ ✯  ${prefix}asfalto (Texto)
┃╎ ✯  ${prefix}break (Texto)
┃╎ ✯  ${prefix}glitch2 (Texto)
┃╎ ✯  ${prefix}colaq (Texto)
┃╎ ✯  ${prefix}neon3 (Texto)
┃╎ ✯  ${prefix}nuvem (Texto)
┃╎ ✯  ${prefix}horror (Texto)
┃╎ ✯  ${prefix}matrix (Texto)
┃╎ ✯  ${prefix}berry (Texto)
┃╎ ✯  ${prefix}luxury (Texto)
┃╎ ✯  ${prefix}lava (Texto)
┃╎ ✯  ${prefix}thunderv2 (Texto)
┃╎ ✯  ${prefix}neongreen (Texto)
┃╎ ✯  ${prefix}neve (Texto)
┃╎ ✯  ${prefix}neon (Texto)
┃╎ ✯  ${prefix}neon1 (Texto)
┃╎ ✯  ${prefix}neon3d (Texto)
┃╎ ✯  ${prefix}gelo (Texto)
┃╎ ✯  ${prefix}neon3 (Texto)
┃╎ ✯  ${prefix}3dgold (Texto)
┃╎ ✯  ${prefix}lapis (Texto)
┃╎ ✯  ${prefix}toxic (Texto)
┃╎ ✯  ${prefix}demongreen (Texto)
┃╎ ✯  ${prefix}rainbow (Texto)
┃╎ ✯  ${prefix}halloween (Texto)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
`;
};

exports.alteradores = (prefix) => {
return`┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝚫𝐋𝐓𝛴𝐑𝐀𝐑 𝐕𝐈𝐃𝚵❍ 🩵 ̸  
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Videolento (marca)
┃╎ ✯  ${prefix}Videorapido (marca)
┃╎ ✯  ${prefix}Videocontrario (marca)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝚫𝐋𝐓𝛴𝐑𝐀𝐑 𝐀𝐔𝐃𝐈❍̸ 🩵  
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Audiolento (marca)
┃╎ ✯  ${prefix}Audiorapido (marca)
┃╎ ✯  ${prefix}Grave (marca)
┃╎ ✯  ${prefix}Grave2 (marca)
┃╎ ✯  ${prefix}Esquilo (marca)
┃╎ ✯  ${prefix}Estourar (marca)
┃╎ ✯  ${prefix}Bass (marca)
┃╎ ✯  ${prefix}Bass2 (marca)
┃╎ ✯  ${prefix}Vozmenino (marca)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
`;
};

exports.menuvip = (isCmdVip, prefix, capitalizeFirstLetter) => { 
return `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
 🩵 𝐂❍̸𝐌𝚫𝚴𝐃❍̸𝐒 𝐕𝐈𝐏 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
${isCmdVip.map((cmd, index) => `┃╎ ✯  ${prefix + capitalizeFirstLetter(cmd)}`).join('\n')}
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
`;
};

exports.brincadeiras = (prefix) => {
return `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐉𝐎𝐆𝐔𝐈𝐍𝐇𝐎𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Jogodavelha (@Marcar) 
┃╎ ✯  ${prefix}Vab (Você prefere hm?)
┃╎ ✯  ${prefix}Eununca (Eu nunca, eu já?)
┃╎ ✯  ${prefix}Ppt (Pedra/Papel/Tesoura) 
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐈𝐍𝐓𝐄𝐑𝐀𝐓𝐈𝐕𝐎𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Gay (marca (@))
┃╎ ✯  ${prefix}Feio (marca (@))
┃╎ ✯  ${prefix}Corno (marca (@))
┃╎ ✯  ${prefix}Vesgo (marca (@))
┃╎ ✯  ${prefix}Bebado (marca (@))
┃╎ ✯  ${prefix}Gostoso (marca (@))
┃╎ ✯  ${prefix}Gostosa (marca (@))
┃╎ ✯  ${prefix}Sigma (marca (@))
┃╎ ✯  ${prefix}Beta (marca (@))
┃╎ ✯  ${prefix}gozar (marca (@))
┃╎ ✯  ${prefix}Baiano (marca (@))
┃╎ ✯  ${prefix}Baiana (marca (@))
┃╎ ✯  ${prefix}Carioca (marca (@))
┃╎ ✯  ${prefix}Louco (marca (@))
┃╎ ✯  ${prefix}Louca (marca (@))
┃╎ ✯  ${prefix}Safada (marca (@))
┃╎ ✯  ${prefix}Safado (marca (@))
┃╎ ✯  ${prefix}Macaco (marca (@))
┃╎ ✯  ${prefix}Macaca (marca (@))
┃╎ ✯  ${prefix}Puta (marca (@))
┃╎ ✯  ${prefix}Beijo (marca (@))
┃╎ ✯  ${prefix}peito (marca (@))
┃╎ ✯  ${prefix}xota (marca (@))
┃╎ ✯  ${prefix}Matar (marca (@))
┃╎ ✯  ${prefix}Tapa (marca (@))
┃╎ ✯  ${prefix}Chute (marca (@))
┃╎ ✯  ${prefix}Dogolpe (marca (@))   
┃╎ ✯  ${prefix}Nazista (marca (@))
┃╎ ✯  ${prefix}masturbar ( voce gozou?)
┃╎ ✯  ${prefix}Chance (fale algo) 
┃╎ ✯  ${prefix}riqueza (voce e rico(a))
┃╎ ✯  ${prefix}pobreza (voce e probre?)
┃╎ ✯  ${prefix}seucarro (carro aleatorio)
┃╎ ✯  ${prefix}pika (tamanho)
┃╎ ✯  ${prefix}cinema (trabalho)
┃╎ ✯  ${prefix}restaurante (trabalho)
┃╎ ✯  ${prefix}policia (trabalho)
┃╎ ✯  ${prefix}Surubao (Quantidade) 
┃╎ ✯  ${prefix}Casal (Casal do grupo)
┃╎ ✯  ${prefix}Quando (Perguntar)
┃╎ ✯  ${prefix}Mencionar (fale algo)
┃╎ ✯  ${prefix}Death (Nome)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐓𝐎𝐏 𝟓 - 𝐑𝐀𝐍𝐊 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Rankgay (5 gays)
┃╎ ✯  ${prefix}Rankgado (5 gados)
┃╎ ✯  ${prefix}Rankcorno (5 cornos)
┃╎ ✯  ${prefix}Rankgostoso (5 gostosos)
┃╎ ✯  ${prefix}Rankgostosa (5 gostosas)
┃╎ ✯  ${prefix}Ranknazista (5 nazistas)
┃╎ ✯  ${prefix}Rankotakus (5 otakus)
┃╎ ✯  ${prefix}Rankpau (5 pauzudos)
┃╎ ✯  ${prefix}Ranksigma (5 sigmas)
┃╎ ✯  ${prefix}Rankbeta (5 betas)
┃╎ ✯  ${prefix}Rankbaiano (5 baianos)
┃╎ ✯  ${prefix}Rankbaiana (5 baianas)
┃╎ ✯  ${prefix}Rankcarioca (5 cariocas)
┃╎ ✯  ${prefix}Ranksafado (5 safados)
┃╎ ✯  ${prefix}Ranksafada (5 safadas)
┃╎ ✯  ${prefix}Ranklouco (5 loucos)
┃╎ ✯  ${prefix}Ranklouca (5 loucas)
┃╎ ✯  ${prefix}Rankmacaco (5 macacos)
┃╎ ✯  ${prefix}Rankmacaca (5 macacas)
┃╎ ✯  ${prefix}Rankputa (5 putas)
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
`;
};

exports.efeitos = (prefix) => {
return `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐄𝐅𝐄𝐈𝐓𝐎𝐒 - 𝐈𝐌𝐆 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Comunismo (marcar)-(img)
┃╎ ✯  ${prefix}Bolsonaro (marcar)-(img)
┃╎ ✯  ${prefix}Bnw (marcar)-(img)
┃╎ ✯  ${prefix}Beautiful (marcar)-(img)
┃╎ ✯  ${prefix}Blur (marcar)-(img)
┃╎ ✯  ${prefix}Affect (marcar)-(img)
┃╎ ✯  ${prefix}Del (marcar)-(img)
┃╎ ✯  ${prefix}Circle (marcar)-(img)
┃╎ ✯  ${prefix}Beautiful (marcar)-(img)
┃╎ ✯  ${prefix}Dither (marcar)-(img)
┃╎ ✯  ${prefix}Facepalm (marcar)-(img)
┃╎ ✯  ${prefix}Invert (marcar)-(img)
┃╎ ✯  ${prefix}Lgbt (marcar)-(img)
┃╎ ✯  ${prefix}Magik (marcar)-(img)
┃╎ ✯  ${prefix}Rotate (marcar)-(img)
┃╎ ✯  ${prefix}Rip (marcar)-(img)
┃╎ ✯  ${prefix}Jail (marcar)-(img)
┃╎ ✯  ${prefix}Trash (marcar)-(img)
┃╎ ✯  ${prefix}Pixelate (marcar)-(img)
┃╎ ✯  ${prefix}Sepia (marcar)-(img)
┃╎ ✯  ${prefix}Wanted (marcar)-(img) 
┃╎ ✯  ${prefix}Wasted (marcar)-(img) 
┃╎ ✯  ${prefix}Enhance (marcar)-(img) 
┃╎ ✯  ${prefix}Tozombie (marcar)-(img) 
┃╎ ✯  ${prefix}Toanime (marcar)-(img) 
┃╎ ✯  ${prefix}Togta (marcar)-(img) 
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
`;
};

exports.consultas = (prefix) => {
return `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐂𝐎𝐍𝐒𝐔𝐋𝐓𝐀𝐒 - 𝐕𝐈𝐏𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}nome
┃╎ ✯  ${prefix}nome2
┃╎ ✯  ${prefix}nome3
┃╎ ✯  ${prefix}nome4
┃╎ ✯  ${prefix}telefone
┃╎ ✯  ${prefix}telefone2
┃╎ ✯  ${prefix}telefonefixo
┃╎ ✯  ${prefix}cpf
┃╎ ✯  ${prefix}cpf2
┃╎ ✯  ${prefix}cpf3
┃╎ ✯  ${prefix}cpf4
┃╎ ✯  ${prefix}placa
┃╎ ✯  ${prefix}bin
┃╎ ✯  ${prefix}site
┃╎ ✯  ${prefix}cep
┃╎ ✯  ${prefix}vizinhos
┃╎ ✯  ${prefix}cnpj
┃╎ ✯  ${prefix}score
┃╎ ✯  ${prefix}titulo
┃╎ ✯  ${prefix}email
┃╎ ✯  ${prefix}vacina
┃╎ ✯  ${prefix}parentes
┃╎ ✯  ${prefix}rg
┃╎ ✯  ${prefix}rg2
┃╎ ✯  ${prefix}senha
┃╎ ✯  ${prefix}mae
┃╎ ✯  ${prefix}pai
┃╎ ✯  ${prefix}chassi
┃╎ ✯  ${prefix}motor
┃╎ ✯  ${prefix}beneficios
┃╎ ✯  ${prefix}impostos
┃╎ ✯  ${prefix}nascimento
┃╎ ✯  ${prefix}pfix
┃╎ ✯  ${prefix}cns
┃╎ ✯  ${prefix}cns2
┃╎ ✯  ${prefix}correios
┃╎ ✯  ${prefix}radar
┃╎ ✯  ${prefix}dominio
┃╎ ✯  ${prefix}internet
┃╎ ✯  ${prefix}compras
┃╎ ✯  ${prefix}cnh
┃╎ ✯  ${prefix}funcionarios
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
`;
};

exports.menu18 = (prefix) => {
return `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐌𝐄𝚴𝐔 +𝟏𝟖 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}amador 
┃╎ ✯  ${prefix}onlyfans
┃╎ ✯  ${prefix}porno
┃╎ ✯  ${prefix}sexv
┃╎ ✯  ${prefix}egirlvideo
┃╎ ✯  ${prefix}aline
┃╎ ✯  ${prefix}alifox
┃╎ ✯  ${prefix}alycia
┃╎ ✯  ${prefix}amichan
┃╎ ✯  ${prefix}aninha
┃╎ ✯  ${prefix}victoria
┃╎ ✯  ${prefix}belle
┃╎ ✯  ${prefix}brenda
┃╎ ✯  ${prefix}cami
┃╎ ✯  ${prefix}clowniac
┃╎ ✯  ${prefix}feh
┃╎ ✯  ${prefix}giovanna
┃╎ ✯  ${prefix}isadora
┃╎ ✯  ${prefix}isa
┃╎ ✯  ${prefix}lay
┃╎ ✯  ${prefix}leticia
┃╎ ✯  ${prefix}mamiwa
┃╎ ✯  ${prefix}maru
┃╎ ✯  ${prefix}princesa
┃╎ ✯  ${prefix}meladinha
┃╎ ✯  ${prefix}nath
┃╎ ✯  ${prefix}nega
┃╎ ✯  ${prefix}polonesa
┃╎ ✯  ${prefix}rute
┃╎ ✯  ${prefix}celestine
┃╎ ✯  ${prefix}carnie
┃╎ ✯  ${prefix}gotica
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐏𝐋𝐀𝐐𝐔𝐈𝐍𝐇𝐀𝐒 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}Plaq ( TXT )
┃╎ ✯  ${prefix}Plaq1 ( TXT )
┃╎ ✯  ${prefix}Plaq2 ( TXT )
┃╎ ✯  ${prefix}Plaq3 ( TXT )
┃╎ ✯  ${prefix}Plaq4 ( TXT )
┃╎ ✯  ${prefix}Plaq5 ( TXT )
┃╎ ✯  ${prefix}Plaq6 ( TXT )
┃╎ ✯  ${prefix}Plaq7 ( TXT )
┃╎ ✯  ${prefix}Plaq8 ( TXT )
┃╎ ✯  ${prefix}Plaq9 ( TXT )
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
`;
}

exports.menuhed = (prefix) => {
return `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐌𝐄𝚴𝐔 +𝟏𝟖 𝐇𝐄𝐍𝐓𝐀𝐈 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}loli
┃╎ ✯  ${prefix}blowjob
┃╎ ✯  ${prefix}cuckold
┃╎ ✯  ${prefix}gangbang
┃╎ ✯  ${prefix}masturbation
┃╎ ✯  ${prefix}pussy
┃╎ ✯  ${prefix}boobs
┃╎ ✯  ${prefix}miwa
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛`
};

exports.menuUs = (prefix) => {
return `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  ${prefix}nuked
┃╎ ✯  ${prefix}nukeid
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
> novos comandos em breve ( este menus esta ainda em teste )`
};

exports.menupr = (prefix) => {
return `┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃ ⋆⃟ۣۜ᭪➣ 🩵 𝐂𝐎𝐌𝐀𝐍𝐃𝐎𝐒 𝐒𝐄𝐌 𝐏𝐑𝐄𝐅𝐈𝐗𝐎 🩵   
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛

┏═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┓
┃╭━━─ ≪ •❈• ≫ ─━━╮
┃╎ ✯  bot (bot irar interagir)
┃╎ ✯  botruim (bot irar interagir)
┃╎ ✯  miwa (bot irar interagir)
┃╎ ✯  Tiktok (apenas coloque o link do video)
┃╎ ✯  instagram (apenas coloque o link do video)
┃╎ ✯  speed (Velocidade da bot)
┃╎ ✯  🥷 ( roubar figurinha sem prefixo )
┃╎ ✯  miwa + pergunta (chat gpt)
┃╎ ✯  o miwa ( ela vai interagir )
┃╰━━─ ≪ •❈• ≫ ─━━╯
┗═•✭･ﾟ✧*･ﾟ| ⊱✿⊰ |*✭˚･ﾟ✧･ﾟ•═┛
> NAO UTILIZE O PREFIXO ≫ ${prefix} ≪ OU OS COMANDO NÃO IRA FUNCIONAR`
};




fs.watchFile(require.resolve(__filename), () => {
    fs.unwatchFile(require.resolve(__filename));
    console.log(colors.cyan(`Alterações salvas - '${__filename}'`));
    delete require.cache[require.resolve(__filename)]
    require(require.resolve(__filename))
})
