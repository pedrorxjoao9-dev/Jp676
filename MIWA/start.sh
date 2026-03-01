#!/bin/sh

# Cores
NOCOLOR='\033[0m'
PURPLE='\033[1;35m'
BLUE='\033[1;34m'
GREEN='\033[1;32m'

# Loop infinito
while true; do
    export TZ=America/Sao_Paulo

    # Mensagem de início
    echo "${PURPLE}🌟 𝙸𝚗𝚒𝚌𝚒𝚊𝚗𝚍𝚘 𝚘 𝚜𝚒𝚜𝚝𝚎𝚖𝚊 𝚘𝚙𝚎𝚛𝚊𝚌𝚒𝚘𝚗𝚊𝚕... ${NOCOLOR}"

    # Executando o programa
    node miwa-call.js sim

    # Mensagem de fechamento
    echo "${BLUE}🔄 𝙾̂ 𝚙𝚛𝚘𝚐𝚛𝚊𝚖𝚊 𝚏𝚎𝚌𝚑𝚘𝚞! 𝚁𝚎𝚒𝚗𝚒𝚌𝚒𝚊𝚗𝚍𝚘... ⏳${NOCOLOR}"

    sleep 1
done