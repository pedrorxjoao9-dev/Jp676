(async () => {
	const { Sticker } = require('../sticker.js');
	const st = new Sticker();
	st.options.edit = 'primas'
	st.addFile('https://i.stack.imgur.com/EMKmn.png')
	st.metadata = {pack: 'Sabrina-BOT', author: 'Vitinho', emojis: ['😶']}
	await await st.start().then(console.log).catch(error => st.error(error))
})()