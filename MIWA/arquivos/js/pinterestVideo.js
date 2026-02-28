const axios = require('axios')
const cheerio = require('cheerio')

function pinterestVideo(text) { // By Smoke San
return new Promise(async (resolve, reject) => {
if (text.includes('https://pin.it')) {
axios.get(text)
.then(async res => {
const $ = cheerio.load(res.data)
let videoInfo
try {
videoInfo = JSON.parse($('script[data-test-id="video-snippet"]').text())
} catch (e) { // By Smoke San
videoInfo = null
}
if (videoInfo && videoInfo.contentUrl) {
resolve([{
type: 'video',
titulo: videoInfo.name,
thumb: videoInfo.thumbnailUrl,
link: videoInfo.contentUrl
}]);
} else { // By Smoke San
const images = []
let title = $('title').text().trim()
title = title.replace(/ in \d{4}.*$/, '').trim()
$('link[rel="preload"][as="image"]').each((_, element) => {
const href = $(element).attr('href')
images.push({ // By Smoke San
href,
title
})
})
if (images.length > 0) {
resolve([{
type: 'image',
titulo: images[0].title,
link: images[0].href
}])
} else { // By Smoke San
reject(new Error('Nenhuma mídia encontrada.'))
}
}
})
.catch(e => {
reject(e)
})
} else { // By Smoke San
axios.get('https://id.pinterest.com/search/pins/?autologin=true&q=' + text, {
headers: {
"cookie": "_auth=1; _b=\"AVna7S1p7l1C5I9u0+nR3YzijpvXOPc6d09SyCzO+DcwpersQH36SmGiYfymBKhZcGg=\"; _pinterest_sess=TWc9PSZHamJOZ0JobUFiSEpSN3Z4a2NsMk9wZ3gxL1NSc2k2NkFLaUw5bVY5cXR5alZHR0gxY2h2MVZDZlNQalNpUUJFRVR5L3NlYy9JZkthekp3bHo5bXFuaFZzVHJFMnkrR3lTbm56U3YvQXBBTW96VUgzVUhuK1Z4VURGKzczUi9hNHdDeTJ5Y2pBTmxhc2owZ2hkSGlDemtUSnYvVXh5dDNkaDN3TjZCTk8ycTdHRHVsOFg2b2NQWCtpOWxqeDNjNkk3cS85MkhhSklSb0hwTnZvZVFyZmJEUllwbG9UVnpCYVNTRzZxOXNJcmduOVc4aURtM3NtRFo3STlmWjJvSjlWTU5ITzg0VUg1NGhOTEZzME9SNFNhVWJRWjRJK3pGMFA4Q3UvcHBnWHdaYXZpa2FUNkx6Z3RNQjEzTFJEOHZoaHRvazc1c1UrYlRuUmdKcDg3ZEY4cjNtZlBLRTRBZjNYK0lPTXZJTzQ5dU8ybDdVS015bWJKT0tjTWYyRlBzclpiamdsNmtpeUZnRjlwVGJXUmdOMXdTUkFHRWloVjBMR0JlTE5YcmhxVHdoNzFHbDZ0YmFHZ1VLQXU1QnpkM1FqUTNMTnhYb3VKeDVGbnhNSkdkNXFSMXQybjRGL3pyZXRLR0ZTc0xHZ0JvbTJCNnAzQzE0cW1WTndIK0trY05HV1gxS09NRktadnFCSDR2YzBoWmRiUGZiWXFQNjcwWmZhaDZQRm1UbzNxc21pV1p5WDlabm1UWGQzanc1SGlrZXB1bDVDWXQvUis3elN2SVFDbm1DSVE5Z0d4YW1sa2hsSkZJb1h0MTFpck5BdDR0d0lZOW1Pa2RDVzNySWpXWmUwOUFhQmFSVUpaOFQ3WlhOQldNMkExeDIvMjZHeXdnNjdMYWdiQUhUSEFBUlhUVTdBMThRRmh1ekJMYWZ2YTJkNlg0cmFCdnU2WEpwcXlPOVZYcGNhNkZDd051S3lGZmo0eHV0ZE42NW8xRm5aRWpoQnNKNnNlSGFad1MzOHNkdWtER0xQTFN5Z3lmRERsZnZWWE5CZEJneVRlMDd2VmNPMjloK0g5eCswZUVJTS9CRkFweHc5RUh6K1JocGN6clc1JmZtL3JhRE1sc0NMTFlpMVErRGtPcllvTGdldz0=; _ir=0"
}
}).then(({ data }) => {
const $ = cheerio.load(data)
const result = []
const hasil = []
const videoPromises = []
$('div[data-test-id="pinWrapper"]').each((i, el) => { // By Smoke San
const pinLink = $(el).find('a[aria-label]').attr('href')
const imageSrc = $(el).find('img').attr('src')
const fullPinLink = pinLink ? `https://br.pinterest.com${pinLink}` : null
if (!imageSrc.includes('thumbnails')) { // By Smoke San
const link = $(el).find('img').attr('src')
const title = $(el).find('a').attr('aria-label')
result.push({ link, title })
}
if (imageSrc.includes('thumbnails') && fullPinLink) {
videoPromises.push( // By Smoke San
axios.get(fullPinLink).then(async res => {
const $ = cheerio.load(res.data)
let videoInfo
try {
videoInfo = JSON.parse($('script[data-test-id="video-snippet"]').text())
} catch (e) {
videoInfo = null
}
if (videoInfo && videoInfo.contentUrl) {
return { // By Smoke San
type: 'video',
titulo: videoInfo.name || 'Sem título',
thumb: videoInfo.thumbnailUrl,
link: videoInfo.contentUrl
}
}
}).catch(e => { // By Smoke San
reject(e)
})
)
}
})
Promise.all(videoPromises).then(videoResults => {
videoResults.forEach(videoData => { // By Smoke San
if (videoData) {
hasil.push(videoData)
}
})
result.forEach(v => {
if (!v.link) return
hasil.push({ // By Smoke San
type: 'image',
link: v.link.replace(/236/g, '736'),
titulo: v.title || 'Sem título'
})
})
if (hasil.length > 0) { // By Smoke San
resolve(hasil)
} else {
reject(new Error('Nenhuma mídia encontrada.'))
}
}).catch(e => { // By Smoke San
reject(e)
})
}).catch(e => { // By Smoke San
reject(e)
})
} // By Smoke San
})
}

module.exports = pinterestVideo