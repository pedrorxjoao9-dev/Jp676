const fs = require(`fs`)

const { proto, prepareWAMessageMedia, generateWAMessageFromContent, generateMessageIDV2 } = require(`@whiskeysockets/baileys`)

const identArroba = (txt) => {return txt.includes('@') ? txt.split('@')[1].replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net" : txt.replace(new RegExp("[()+-/ +/]", "gi"), "") + "@s.whatsapp.net"}

var botoes = JSON.parse(fs.readFileSync("./configs/nescessario.json")).botoes

const sendButton2 = async(from, dados, miwa, buttons2, info) => {
  try {
    if(botoes) {
      but = []
      for(i of buttons2) {
        if(i.type == `copy_url`) but.push({name: "cta_url", buttonParamsJson: JSON.stringify({display_text: i.text, url: i.url, merchant_url: i.url})})
        if(i.type == `copy_text`) but.push({name: "cta_copy", buttonParamsJson: JSON.stringify({display_text: i.text, copy_code: i.url})})
        if(i.type == `call`) but.push({name: "cta_call", buttonParamsJson: JSON.stringify({display_text: i.text, id: i.url})})
        if(i.type == `cmd`) but.push({name: "quick_reply", buttonParamsJson: JSON.stringify({display_text: i.text, id: i.command, disabled: false})})
        if(i.type == `list` || i.type == `lista`) {
          caixa = []
          for(a of i.rowId) {
            lista = []
            for(b of a.options) {
              lista.push({header: b?.name || ``, title: b?.title || ``, description: b?.body, id: b?.command || ``, disabled: false})
            }
            caixa.push({title: a?.title || ``, highlight_label: a?.body || ``, rows: lista})
          }
          but.push({name: "single_select", buttonParamsJson: JSON.stringify({title: i.title, sections: caixa})})
        }
      }
      if(dados?.image) {
        midia = await prepareWAMessageMedia({image: dados?.image}, {upload: miwa.waUploadToServer})
      } else if(dados?.video) {
        midia = await prepareWAMessageMedia({video: dados?.video}, {upload: miwa.waUploadToServer})
      } else { midia = undefined }
      vom = {
        viewOnceMessage: {
          message: {
            interactiveMessage: {
              header: dados?.image ? {
                hasMediaAttachment: false,
                imageMessage: midia.imageMessage
              } : dados?.video ? {
                hasMediaAttachment: false,
                videoMessage: midia.videoMessage
              } : undefined,
              body: {
                text: dados?.caption ? dados?.caption : dados?.text
              },
              footer: {
                text: dados?.footer
              },
              contextInfo: {
                participant: info ? info.key.id : ``,
                mentionedJid: dados?.mentions,
                quotedMessage: info ? info.message : undefined,
                forwardingScore: dados?.contextInfo?.forwardingScore || undefined,
                isForwarded: dados?.contextInfo?.isForwarded || undefined,
                forwardedNewsletterMessageInfo: dados?.contextInfo?.forwardedNewsletterMessageInfo || undefined
              },
              nativeFlowMessage: {
                messageVersion: 1,
                buttons2: but,
                messageParamsJson: ""
              },
            }
          }
        }
      }
      gwafc = generateWAMessageFromContent("0", vom, {userJid: miwa.user?.id})
      miwa.relayMessage(from, gwafc.message, {messageId: generateMessageIDV2(miwa.user?.id)})
    } else {
      return miwa.sendMessage(from, dados, {quoted: info})
    }
  } catch(e) {console.log(e)}
}

const sendConfigButton = (lista) => {
  but = []
  for(i of lista) {
    but.push({
      buttonId: i.command,
      buttonText: {
        displayText: i.text,
      }
    })
  }
  return but
}

const EnvButton2 = async(from, dados, miwa, buttons2, info) => {
  try {
    isVid = dados.length >= 4 && dados[3]
    isImg = dados.length >= 3
    isFt = dados.length >= 2
    menc = []
    for(i of dados[0].split(" ")) {
      if(i.includes("@")) menc.push(identArroba(i))
    }
    if(botoes) {
      if(isVid) return miwa.sendMessage(from, {video: {url: dados[2]}, caption: dados[0], footer: dados[1], mentions: menc, buttons2: sendConfigButton(buttons2), viewOnce: true, headerType: 6}, {quoted: info})
      if(isImg) return miwa.sendMessage(from, {image: {url: dados[2]}, caption: dados[0], footer: dados[1], mentions: menc, buttons2: sendConfigButton(buttons2), viewOnce: true, headerType: 6}, {quoted: info})
      return miwa.sendMessage(from, {text: dados[0], footer: isFt ? dados[1] : undefined, contextInfo: {mentionedJid: menc}, buttons2: sendConfigButton(buttons2), viewOnce: true, headerType: 6}, {quoted: info})
    } else {
      if(isVid) return miwa.sendMessage(from, {video: {url: dados[2]}, caption: dados[0], footer: dados[1], mentions: menc}, {quoted: info})
      if(isImg) return miwa.sendMessage(from, {image: {url: dados[2]}, caption: dados[0], footer: dados[1], mentions: menc}, {quoted: info})
      return miwa.sendMessage(from, {text: dados[0], footer: isFt ? dados[1] : undefined, mentions: menc}, {quoted: info})
    }
  } catch(e) {console.log(e)}
}

const sendRoulette3 = async(from, miwa, dados) => {
  try {
    if(botoes) {
      let cards = []
      while(cards.length < dados.length) {
        i = dados[cards.length]
        if(i?.image) {
          let imageBuffer = await fetch(i.image.url).then(res => res.arrayBuffer());
          let imageBufferData = Buffer.from(imageBuffer);
          const imageinfo = await prepareWAMessageMedia({image: imageBufferData}, {upload: miwa.waUploadToServer})
          cards.push({
            header: {
              hasMediaAttachment: true,
              imageMessage: imageinfo.imageMessage
            }, headerType: 'IMAGE',
            body: {text: i?.caption || ""},
            footer: {text: i?.footer || ""},
            nativeFlowMessage: {buttons2: []}
          })
        } else if(i?.video) {
          let videoBuffer = await fetch(i.video.url).then(res => res.arrayBuffer());
          let videoBufferData = Buffer.from(videoBuffer);
          const videoinfo = await prepareWAMessageMedia({video: videoBufferData}, {upload: miwa.waUploadToServer})
          cards.push({
            header: {
              hasMediaAttachment: true,
              videoMessage: videoinfo.videoMessage
            }, headerType: 'IMAGE',
            body: {text: i?.caption || ""},
            footer: {text: i?.footer || ""},
            nativeFlowMessage: {buttons2: []}
          })
        }
      }
      return miwa.relayMessage(from, {
        interactiveMessage: {
          carouselMessage: {cards: cards}
        }
      }, {})
    } else {
      for(i of dados) {
        if(i?.image) {
          await atraso(1000)
          miwa.sendMessage(from, {image: i.image, caption: i?.caption || ``})
        } else if(i?.video) {
          await atraso(2500)
          miwa.sendMessage(from, {video: i.video, caption: i?.caption || ``})
        }
      }
    }
  } catch(e) {console.log(e)}
}

const sendRoulette3Button = async(from, dados, miwa, sender, butao, info) => {
  but = []
  for(i of butao) {
    if(i.type == `copy_url`) but.push({name: "cta_url", buttonParamsJson: JSON.stringify({display_text: i.text, url: i.url, merchant_url: i.url})})
    if(i.type == `copy_text`) but.push({name: "cta_copy", buttonParamsJson: JSON.stringify({display_text: i.text, copy_code: i.url})})
    if(i.type == `call`) but.push({name: "cta_call", buttonParamsJson: JSON.stringify({display_text: i.text, id: i.url})})
    if(i.type == `cmd`) but.push({name: "quick_reply", buttonParamsJson: JSON.stringify({display_text: i.text, id: i.command, disabled: false})})
    if(i.type == `list` || i.type == `lista`) {
      caixa = []
      for(a of i.rowId) {
        lista = []
        for(b of a.options) {
          lista.push({header: b?.name || ``, title: b?.title || ``, description: b?.body, id: b?.command || ``, disabled: false})
        }
        caixa.push({title: a?.title || ``, highlight_label: a?.body || ``, rows: lista})
      }
      but.push({name: "single_select", buttonParamsJson: JSON.stringify({title: i.title, sections: caixa})})
    }
  }
  cardImage = {
    header: proto.Message.InteractiveMessage.Header.create({
      ...(await prepareWAMessageMedia({image: dados?.image}, {upload: miwa.waUploadToServer})),
      hasMediaAttachment: true,
      title: dados?.caption + (dados?.footer ? `\n> ` + dados?.footer : ``)
    }),
    nativeFlowMessage: {
      buttons2: but,
      messageParamsJson: ""
    }
  }
  let miwazin_buttons2 = generateWAMessageFromContent(from, {
    interactiveMessage: {
      contextInfo: {
        participant: sender,
        mentionedJid: dados?.mentions,
        quotedMessage: info?.message
      },        
      carouselMessage: {
        cards: [cardImage],
        messageVersion: 1,
      }
    }
  }, {})
  return miwa.relayMessage(from, miwazin_buttons2.message, {messageId: miwazin_buttons2.key.id})
}

module.exports = { sendButton2, EnvButton2, sendRoulette3 }