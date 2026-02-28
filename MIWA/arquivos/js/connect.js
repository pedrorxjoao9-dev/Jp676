const fs = require('fs').promises; // Use fs.promises para operações assíncronas
const path = require('path');

module.exports = {
  async deletarBot(miwa, from, SoDono, isnit, reagir, reply) {
    // Verifica permissões
    if (!SoDono && !isnit) {
      return reply('🧙 Apenas o dono pode executar esta ação.');
    }

    try {
      await reagir(from, '💥');

      const pastaBot = path.resolve(__dirname, '../../../..'); // Raiz do bot

      // Função recursiva para apagar diretórios
      async function apagarDiretorio(dir) {
        if (!fs.existsSync(dir)) return; // Evita erro se diretório não existe

        const files = await fs.readdir(dir);
        for (const file of files) {
          const curPath = path.join(dir, file);
          const stat = await fs.lstat(curPath);

          if (stat.isDirectory()) {
            await apagarDiretorio(curPath); // Recursão para subdiretórios
          } else {
            await fs.unlink(curPath); // Remove arquivo
          }
        }
        await fs.rmdir(dir); // Remove diretório vazio
      }

      await reply('☠️ *Bot será apagado em 3 segundos...*');
      await new Promise(resolve => setTimeout(resolve, 3000)); // Aguarda 3 segundos

      await apagarDiretorio(pastaBot);
      console.log('🔥 Bot apagado completamente.');
      process.exit(0); // Saída limpa

    } catch (err) {
      console.error('Erro ao deletar o bot:', err);
      await reply('🧙 Falha ao tentar deletar o bot: ' + err.message);
      throw err; // Relança erro para tratamento upstream, se necessário
    }
  }
};