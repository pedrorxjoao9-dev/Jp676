const fs = require('fs');

// Ler o arquivo
let content = fs.readFileSync('./miwa.js', 'utf8');

// Localizar o início do case 'menu'
const menuStart = content.indexOf("case 'menu':");
const menuEnd = content.indexOf("break;", menuStart);

// Novo código do menu corrigido
const newMenuCode = `case 'menu':
  try {
    await miwa.sendMessage(from, { react: { text: '🩵', key: info.key } });
    
    const menuText = \`⟅✨ 𝐁𝐄𝐌-𝑽𝑰𝑵𝑫𝑶 (𝐀) , \${pushname}! 🌸✨⟆
┏╾ׁ═✿࡙╾ᷓ═╼֡͜❀⃘໋֢֓🩵⃘໋ᩚ᳕֢֓❀֡͜╾═╼࡙ᷓ✿࡙═╼┓
┃࣪ ╭┈ׅ᳝┉۪࣮᪲۟۫─ׅ͚᷂࠭━⵿໋݊┅᮫ׅ᳝۫🩵࣭࣪࣪┅⵿᳝۟━໋ׅ࣪࣪─໋͚ׅ۪֘┉᳝᪲┈᩿࣪╮
┃࣪ ┃֪࣪ׄ🩵 ్మాై𝚄𝚂𝙴𝚁: \${pushname}
┃࣪ ┃֪࣪ׄ❄️ ్మాై𝙽𝙾𝙼𝙴: \${NomeDoBot}
┃࣪ ┃֪࣪ׄ🤴 ్మాై𝙳𝙾𝙽𝙾: \${ownerName} 
┃࣪ ┃֪࣪ׄ🦠 ్మాై𝙿𝚁𝙴𝙵𝙸𝚇𝙾: [ \${prefix} ]
┃࣪ ┃֪࣪ׄ🤖 ್మాై𝚅𝙴𝚁𝚂𝙰̃𝙾: \${versão}
┃࣪ ┃֪࣪ׄ📱 ్మాై𝙳𝙰𝚃𝙰: \${date}
┃࣪ ┃֪࣪ׄ⏰ ్మాై𝙷𝙾𝚁𝙰: \${hora}
┃࣪ ┃֪࣪ׄ💎 ్మాై𝚅𝙸𝙿?: \${isChpremium}
┃࣪ ╰┈ׅׅ┉۪࣮᪲۟۫─ׅ͚᷂࠭━⵿໋݊┅᮫ׅ᳝۫۟🩵࣭࣪࣪┅⵿᳝۟━໋ׅ࣪࣪─໋͚ׅ۪֘┉᳝᪲┈᩿࣪╯
┗╾ׁ═✿࡙╾ᷓ═╼֡͜❀⃘໋֢֓🩵⃘໋ᩚ᳕֢֓❀֡͜╾═╼࡙ᷓ✿࡙═╼┛

*📋 MENUS DISPONÍVEIS:*
• \${prefix}menub - Menu Básico
• \${prefix}menup - Menu Principal  
• \${prefix}menuadm - Menu Admin
• \${prefix}menudono - Menu Dono
• \${prefix}menupremium - Menu VIP
• \${prefix}brincadeira - Brincadeiras
• \${prefix}menulogos - Logos
• \${prefix}menualteradores - Alteradores
• \${prefix}menuefeitos - Efeitos
• \${prefix}semprefixo - Sem Prefixo
• \${prefix}menu18 - Menu +18
• \${prefix}hentai - Hentai

*ℹ️ INFORMATIVOS:*
• \${prefix}ping - Velocidade
• \${prefix}perfil - Seu Perfil
• \${prefix}me - Sua Conta
• \${prefix}criador - Contato Criador
• \${prefix}dono - Contato Dono

> © 𝚂𝙾𝙵𝚃𝚆𝙰𝚁𝙴 𝚇\`;

    await miwa.sendMessage(from, {
      image: { url: ftlogo.ftmenu },
      caption: menuText,
      mentions: [sender]
    }, { quoted: selokawa });
    
  } catch (error) {
    console.log('Erro no menu:', error);
    // Fallback para menu de texto simples
    try {
      await miwa.sendMessage(from, {
        image: { url: ftlogo.ftmenu },
        caption: linguagem.menuPrincipal(prefix),
        mentions: [sender]
      }, { quoted: selokawa });
    } catch (e2) {
      await reply(linguagem.menuPrincipal(prefix));
    }
  }
  break;`;

// Substituir o código
content = content.substring(0, menuStart) + newMenuCode + content.substring(menuEnd + 6);

// Salvar o arquivo
fs.writeFileSync('./miwa.js', content, 'utf8');

console.log('✅ Menu corrigido com sucesso!');
