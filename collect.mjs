import {existsSync, readFileSync, writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
// Public endpoints only. No account data, search queries or credentials are sent.
const repos = ['openai/codex','anthropics/claude-code','google-gemini/gemini-cli','mistralai/mistral-vibe']
const products = ['Codex','Claude Code','Gemini CLI','Mistral Vibe']
const priceUrl = 'https://openrouter.ai/api/v1/models'
const priceId = /^(openai|anthropic|deepseek|google|mistralai|x-ai|perplexity)\/[a-z0-9._-]{1,105}$/
const sourcesList = [
  ...repos.map((repo,i)=>[products[i], 'https://api.github.com/repos/'+repo+'/releases/latest','https://github.com/'+repo+'/releases']),
  ['Modellpreise',priceUrl,'https://openrouter.ai/models'],
  ['OpenAI News','https://openai.com/news/rss.xml','https://openai.com/news/'],
  ['Anthropic News','https://www.anthropic.com/news'],
  ['Google Blog','https://blog.google/rss/','https://blog.google/innovation-and-ai/'],
  ['ChatGPT Updates','https://help.openai.com/en/articles/6825453-chatgpt-release-notes'],
  ['Perplexity API','https://docs.perplexity.ai/docs/resources/changelog.md','https://docs.perplexity.ai/docs/resources/changelog'],
  ['DeepSeek','https://api-docs.deepseek.com/updates/']
]
const official = [['openai.com','help.openai.com','www.openai.com'],['www.anthropic.com','anthropic.com'],['blog.google'],['mistral.ai','www.mistral.ai'],['api-docs.deepseek.com'],['www.perplexity.ai','perplexity.ai','docs.perplexity.ai']]
function allowed(i,link){
  try{
    const u=new URL(link)
    return Number.isInteger(i)&&official[i]&&u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&
      (official[i].includes(u.hostname)||(u.hostname==='github.com'&&repos[i]&&u.pathname.startsWith('/'+repos[i]+'/releases/tag/')))
  }catch{return false}
}
function validDate(s){
  if(typeof s!=='string'||!/^\d{4}-\d\d-\d\d$/.test(s))return false
  let t=Date.parse(s)
  return t>=Date.UTC(2020,0,1)&&t<Date.now()+86400000&&new Date(t).toISOString().slice(0,10)===s
}
function safe(d){return Array.isArray(d)&&d.length===7&&d.slice(1).every(s=>typeof s==='string'&&s.length<2100)&&d[3].trim().length>0&&validDate(d[1])&&allowed(d[0],d[6])}
function priceOK(m){return Array.isArray(m)&&m.length===4&&typeof m[0]==='string'&&priceId.test(m[0])&&m.slice(1).every(n=>Number.isFinite(n)&&n>=0&&n<1e10)&&Number.isInteger(m[3])&&m[3]>0}
function parsePrices(obj){
  const found=new Map()
  for(let m of obj?.data||[]){
    if(!priceId.test(m?.id)||m.pricing?.prompt==null||m.pricing?.completion==null) continue
    if(m.architecture?.output_modalities&&!m.architecture.output_modalities.includes('text'))continue
    let row=[m.id,...[m.pricing.prompt,m.pricing.completion].map(p=>Number(String(p).trim()||'NaN')*1e6).map(n=>Number(n.toFixed(7))),Number(m.context_length)]
    if(priceOK(row))found.set(m.id,row)
  }
  return [...found.values()].slice(0,400)
}
function releaseRecord(json,i){
  if(!json||json.draft||json.prerelease||!repos[i]||!json.tag_name||!json.html_url?.startsWith('https://github.com/'+repos[i]+'/releases/tag/'))return []
  const tag=String(json.tag_name).replace(/^rust-/,'').slice(0,80)
  const summary=String(json.body||'').slice(0,5000).replace(/!\[.*?\]\(.*?\)/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith('#')&&!x.startsWith('<')&&!x.startsWith('http')).slice(0,3).join(' · ').replace(/[*#\x60]/g,'').replace(/^[-\s]+/,'').slice(0,410)
  let d=[i,String(json.published_at||'').slice(0,10),'Entwicklung',products[i]+' · '+tag,summary||'Eine neue Version wurde veröffentlicht. Details stehen in den Versionshinweisen.','',json.html_url]
  return safe(d)?[d]:[]
}
// Production entry point. The build inlines the UI and src/feeds.js.
function clean(s=''){
 return s.replace(/<!\[CDATA\[|\]\]>/g,'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/&#(?:39|8217);|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&(?:lt|gt);/g,' ').replace(/&#(\d{1,6});/g,(_,n)=>String.fromCodePoint(+n)).replace(/\s+/g,' ').trim()
}
const datesUS=/[A-Z][a-z]{2,8} \d{1,2}, \d{4}/
function topicOf(t){
 for(const [re,tg] of [[/agent|cowork/i,'Agents'],[/plugin|connector/i,'Plugins'],[/skills?/i,'Skills'],[/video/i,'Video'],[/image|photo/i,'Bild'],[/audio|voice|speech/i,'Audio'],[/research|science/i,'Forschung'],[/code|sdk|developer/i,'Entwicklung'],[/model|gpt|gemini|claude/i,'Modelle']])if(re.test(t))return tg
 return 'Sonstiges'
}
export function parse(s,i){
 const brand=[0,1,2,0,5,4][i-5],base=sourcesList[i][1],list=[]
 s=s.slice(0,4800000).replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi,' ')
 function add(title,link,dt){
   // Calendar dates from changelogs must not shift to yesterday outside UTC.
   const dayOnly=/^(?:[A-Za-z]+ \d{1,2}, \d{4}|\d{1,2}\/\d{1,2}\/\d{4})$/.test(dt)
   const t=Date.parse(dayOnly?dt+' 00:00:00 UTC':dt)
   if(!Number.isFinite(t)||!title||!link)return
   let url;try{url=new URL(link,base)}catch{return}
   if(url.searchParams.has('utm_source'))url.search=''
   let row=[brand,new Date(t).toISOString().slice(0,10),topicOf(title),title.slice(0,185),'Originalmeldung von '+['OpenAI','Anthropic','Google','ChatGPT','Perplexity','DeepSeek'][i-5]+'. Öffne die Quelle für den vollständigen Beitrag.','',url.href]
   if(safe(row)&&!list.some(x=>x[6]===row[6]))list.push(row)
 }
 if(i===5||i===7){
   for(let [item] of s.matchAll(/<item\b[^>]*>[\s\S]*?<\/item>/gi)){
     let get=k=>clean(item.match(new RegExp('<'+k+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+k+'>','i'))?.[1])
     if(i===7&&!/gemini|deepmind|notebooklm|artificial intelligence|ai mode|google ai|\bveo\b|antigravity/i.test(get('title')+' '+get('link')))continue
     add(get('title'),get('link'),get('pubDate'))
   }
 }else if(i===8){
   let dt
   for(let [,no,html] of s.matchAll(/<h([12])\b[^>]*>([\s\S]*?)<\/h\1>/gi)){
     const title=clean(html)
     if(datesUS.test(title))dt=title.match(datesUS)[0]
     else if(no==='2'&&dt&&title&&!/helpful|related|feedback/i.test(title))add(title,base+'#:~:text='+encodeURIComponent(title),dt)
   }
 }else if(i===10){
   for(let block of s.split(/<h2\b[^>]*>/i).slice(1)){
     const dt=clean(block.split(/<\/h2>/i)[0]).match(/\d{4}-\d\d-\d\d/)?.[0]
     const headline=block.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1]||block.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1]
     const h=clean(headline).replace(/\u200b|&#8203;/g,'').trim()
     if(dt&&h)add(h,base+'#:~:text='+dt,dt)
   }
 }else if(i===9 && s.includes('**')){
   const pattern=/^\*\*([A-Za-z]+ \d{4})\*\*\s+^\*\*([^\r\n]+?)\*\*\s+([^\r\n]+)/gm
   for(const [,month,title,body] of s.matchAll(pattern)){
     const dt=body.match(/^(?:As of|On|Starting|Effective) ([A-Za-z]+ \d{1,2}, \d{4})/)?.[1]
     if(!dt||dt.replace(/ \d{1,2},/,'')!==month)continue
     const h=title.replace(/\x60/g,'').trim()
     add(h,sourcesList[i][2]+'#:~:text='+encodeURIComponent(h),dt)
   }
 }else{
   const re=/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi
   for(const hit of s.matchAll(re)){
     let [,link,html]=hit
     if(i===9&&!/\/changelog\/[\w-]+/.test(link))continue
     if(i===6&&(!/^\/(?!\/)|^https:\/\/www\.anthropic\.com\//.test(link)||/\/news\/?$/.test(link))) continue
     const before=s.slice(Math.max(0,hit.index-370),hit.index)
     const txt=clean(html)
     let dt=html.match(/datetime=["']([^"']+)/i)?.[1]||txt.match(datesUS)?.[0]
     if(i===9){
       const m=(clean(before)+' '+txt).match(/(\d\d)\/(\d\d)\/(\d{2,4})\b/)
       if(m)dt=m[3].padStart(4,'20')+'-'+m[1]+'-'+m[2]
     }else if(!dt&&/\/news\/|\/claude-/.test(link)) dt=clean(before).match(datesUS)?.[0]
     const title=clean(html.match(/<h[1-5]\b[^>]*>([\s\S]*?)<\/h[1-5]>/i)?.[1]||html).replace(dt||'','').replace(/^(Announcements|Product|Research|Policy|Science|Safeguards)\s*/,'').replace(/See changes$/i,'').trim()
     if(dt&&title.length>5&&!/^(Security|Partnerships|Company|Products|Business|Society|Economics|Research|Policy|Science)$/i.test(title))add(title.replace(/&#x27;/gi,"'"),link,dt)
   }
 }
 return list.sort((a,b)=>b[1].localeCompare(a[1])).slice(0,24)
}

const file='archive.json'
const old=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{rows:[],lastOK:{}}
if(!Array.isArray(old.rows)||!old.rows.every(safe))throw Error('Invalid archive')
const lastOK={...old.lastOK}
const isArticle=row=>!/^https:\/\/www\.anthropic\.com\/news\/(security|partnerships)\/?$/.test(row[6])
const all=new Map(old.rows.filter(isArticle).map(row=>[row[6],row]))
let prices=Array.isArray(old.prices)?old.prices.filter(priceOK):[]
const now=Date.now()
const results=await Promise.all(sourcesList.map(async ([name,url],i)=>{
 try{
   const response=await fetch(i<4?url.replace('/latest','?per_page=50'):url,{signal:AbortSignal.timeout(22000),headers:{'User-Agent':'KI-Radar-Feed/1.0'}})
   if(!response.ok)throw Error('HTTP '+response.status)
   if(i===4){
     const parsed=parsePrices(await response.json())
     if(parsed.length<3)throw Error('No matching prices')
     prices=parsed
     lastOK[i]=now
     console.log(name,prices.length)
     return prices.length
   }
   const rows=i<4?(await response.json()).flatMap(item=>releaseRecord(item,i)):parse(await response.text(),i)
   if(!rows.length)throw Error('No matching items')
   for(const d of rows){
     if(!safe(d)||!isArticle(d)||d[1]<'2026-09-01')continue
     if(i<4)d[4]='Stabile Version von '+products[i]+'. Die Änderungen stehen in den verlinkten Versionshinweisen.'
     if(d[2]==='Sonstiges'&&/\bAPI\b|\bSDK\b/i.test(d[3]))d[2]='Entwicklung'
     if(d[2]==='Sonstiges'&&/deepseek|sonnet|inference|context window/i.test(d[3]))d[2]='Modelle'
     all.set(d[6],d)
   }
   lastOK[i]=now
   console.log(name,rows.length)
   return rows.length
 }catch(e){console.warn(name,e.message);return 0}
}))
if(!results.some(Boolean))throw Error('No valid feeds. Previous archive unchanged.')
const rows=[...all.values()].sort((a,b)=>b[1].localeCompare(a[1])||a[6].localeCompare(b[6]))
// Translate only public headlines. The isolated process cannot read the checkout or GitHub credentials.
// OPUS-MT en-de by Helsinki-NLP (CC BY 4.0), ONNX version by Xenova.
// https://huggingface.co/Helsinki-NLP/opus-mt-en-de · https://creativecommons.org/licenses/by/4.0/
async function translatePublicTitles(){
 const {pipeline,env}=await import('@huggingface/transformers')
 env.allowLocalModels=false
 env.cacheDir='/tmp/mt'
 const mt=await pipeline('translation','Xenova/opus-mt-en-de',{dtype:'q8',device:'cpu'})
 let input=''
 for await(const part of process.stdin)input+=part
 for(const title of JSON.parse(input)){
   const [r]=await mt(title,{max_new_tokens:88,num_beams:2})
   console.log(JSON.stringify(r.translation_text))
 }
 await mt.dispose()
}
const checkedTitles={
  "DeepSeek V4.1 Flash 1214 has a 1,048,576-token context window": "DeepSeek V4.1 Flash 1214 verarbeitet bis zu 1.048.576 Token im Kontextfenster",
  "flex service tier on Google Gemini models": "Perplexity bietet die Tarifstufe „Flex“ für Gemini-Modelle an",
  "Higher token limits for DeepSeek V4.1 Flash and GLM 5.3 Flash": "Höhere Tokenlimits für DeepSeek V4.1 Flash und GLM 5.3 Flash",
  "Image and video search endpoints": "Perplexity erweitert seine API um Bild- und Videosuche",
  "Orchestrator API: thinking.display accepts updates on /messages": "Die Orchestrator API akzeptiert „updates“ für thinking.display unter /messages",
  "Seedance 2.6 on the Orchestrator API": "Seedance 2.6 ist über die Orchestrator API verfügbar",
  "Add sound to your projects in ChatGPT and Codex": "ChatGPT und Codex können Projekte mit Ton ergänzen",
  "Animating worlds": "OpenAI über die Animation virtueller Welten",
  "A Sonnet for Another Machine": "Ein Sonett für eine andere Maschine",
  "GM is building its new in-car OnStar assistant with Google Cloud and Gemini": "General Motors entwickelt seinen OnStar-Assistenten mit Google Cloud und Gemini",
  "How we got Gemini back to the frontier": "Wie Google Gemini wieder an die Spitze bringen wollte",
  "Bringing real-time security oversight to AI agents": "Die Sicherheit von KI-Agenten in Echtzeit überwachen",
  "Agent API: medium effort uses medium@2026-11-11.0 again": "Die Agent API nutzt bei mittlerem Denkaufwand wieder medium@2026-11-11.0",
  "Your dot can follow along in meetings": "Ein Dot kann Besprechungen mitverfolgen",
  "The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra": "ChatGPT für die Finanzbranche erhält GPT-6.3 Astra",
  "An update on OpenAI’s approach to safety cases": "Wie OpenAI die Sicherheit seiner Modelle begründet",
  "Opening an OpenAI Office in Canada": "OpenAI eröffnet ein Büro in Kanada",
  "Claude Opus 5.6 and Claude Sonnet 5.6 on the Agent API and Orchestrator API": "Claude Opus 5.6 und Sonnet 5.6 sind über die Agent API und die Orchestrator API verfügbar",
  "Hebbia gets the right answer in 40% fewer steps with GPT-6.3": "Laut OpenAI findet Hebbia mit GPT-6.3 die richtige Antwort in 40 % weniger Schritten",
  "GPT-Ada helps physicists make progress on decades-old problems": "GPT-Ada hilft bei seit Jahrzehnten offenen Fragen der Physik",
  "Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak": "OpenAI stellt GPT-6.2 Cyber und weitere Modelle für Daybreak vor",
  "The next generation of game development": "Wie sich die Entwicklung von Spielen verändert",
  "Introducing OpenAI Voyager": "OpenAI stellt Voyager vor",
  "Introducing Claude Opus 5.6 and Claude Sonnet 5.6": "Anthropic stellt Claude Opus 5.6 und Claude Sonnet 5.6 vor",
  "Piloting a speed limit on AI self-improvement": "Anthropic erprobt ein Tempolimit für die Selbstverbesserung von KI",
  "Updating Claude’s constitution": "Anthropic überarbeitet die Grundsätze von Claude",
  "Introducing Gemini Helium": "Google stellt Gemini Helium vor",
  "Gemini Helium on the Agent API and Orchestrator API": "Gemini Helium ist in der Agent API und der Orchestrator API verfügbar",
  "Orchestrator API: none turns off reasoning on DeepSeek V4.1 Flash": "Die Orchestrator API kann den Denkmodus bei DeepSeek V4.1 Flash mit „none“ abschalten",
  "Live 1.2, video, and screen sharing in ChatGPT Voice": "ChatGPT Voice erhält Live 1.2, Video und Bildschirmfreigabe",
  "How a small wealth firm puts ChatGPT, Codex, and dots to work": "Wie eine kleine Vermögensverwaltung ChatGPT, Codex und Dots einsetzt",
  "Qodo reviews code 1.5x as fast with 50% fewer tokens": "Qodo berichtet von 1,5-fachem Tempo bei Codeprüfungen mit 50 % weniger Token",
  "From better models to faster inference with Etched": "Wie Etched die Ausführung von KI-Modellen beschleunigen soll",
  "How we built Intelligent UI in ChatGPT": "Wie OpenAI die intelligente Bedienoberfläche von ChatGPT entwickelt hat",
  "Staying in the loop: Measuring human oversight of agent-mediated AI research": "Wie sich menschliche Aufsicht bei der KI-Forschung mit Agenten messen lässt",
  "Introducing GPT-Live-1.2 with full-duplex video": "OpenAI stellt GPT-Live-1.2 für Video in beide Richtungen vor",
  "Market beyond your means": "Marketing mit begrenzten Mitteln",
  "Expanding our safeguards on AI research": "Anthropic erweitert die Schutzmaßnahmen für die KI-Forschung",
  "Use Reminders, Contacts, Home and Alarms on iPhone": "Erinnerungen, Kontakte, Home und Wecker auf dem iPhone nutzen",
  "Your dot on Apple Watch": "Der persönliche Dot kommt auf die Apple Watch",
  "PerfectTed is making AI everyone’s advantage": "Wie PerfectTed KI im gesamten Team einsetzt",
  "Global post-election report": "Weltweiter Bericht nach den Wahlen",
  "Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1": "Natürlichere Gespräche mit Gemini Live 1 und Gemini Live Duplex 1",
  "Make learning more engaging with Immersive Audio Overviews in Gemini Notebook.": "Gemini Notebook bietet Audioüberblicke zum Lernen",
  "Decisions requests in the Batch API": "Die Batch API verarbeitet jetzt auch Anfragen an Decisions",
  "List prices for DeepSeek V4.1 Flash and GLM 5.3 Flash on the Orchestrator API": "Listenpreise für DeepSeek V4.1 Flash und GLM 5.3 Flash in der Orchestrator API",
  "Orchestrator API: default output limit for perplexity/ models is 32,000 tokens": "Perplexity setzt die Standardgrenze für Ausgaben eigener Modelle auf 32.000 Token",
  "Perplexity Hydra 1 Flash on the Agent API and Orchestrator API": "Perplexity Hydra 1 Flash ist in der Agent API und der Orchestrator API verfügbar",
  "How Brex is testing Daybreak to speed up security reviews": "Brex testet Daybreak für schnellere Sicherheitsprüfungen",
  "How Deutsche Telekom turns conversation into connection": "Wie die Deutsche Telekom Gespräche mit KI unterstützt",
  "Advancing the Model Hardware Standard with Arm": "Anthropic entwickelt mit Arm den Model Hardware Standard weiter",
  "Guardian 1 Decider on the Decisions API": "Die Decisions API unterstützt Guardian 1 Decider",
  "Email your dot on ChatGPT Plus": "ChatGPT Plus ermöglicht E-Mails an den eigenen Dot",
  "Updated voices in Read Aloud": "Neue Stimmen für die Vorlesefunktion",
  "Dynamic Weird Machine Programming": "Dynamische Programmierung von „Weird Machines“",
  "AI use is accelerating. So is the gap between companies.": "Die KI-Nutzung nimmt zu und die Unterschiede zwischen Unternehmen wachsen",
  "The judgement bubble": "Die Urteilsblase",
  "Disrupting the use of Claude in a deceptive recruitment operation for Russia’s war in Ukraine": "Anthropic geht gegen die missbräuchliche Nutzung von Claude zur Rekrutierung für Russlands Krieg in der Ukraine vor",
  "principles for embedding independent evaluators in frontier AI companies": "Grundsätze für unabhängige Prüfer in führenden KI-Unternehmen",
  "DeepSeek-V4.1-Flash-1214 Update": "DeepSeek aktualisiert V4.1 Flash auf die Version 1214",
  "DeepSeek V4.1 Flash 1214 on the Orchestrator API": "DeepSeek V4.1 Flash 1214 ist über die Orchestrator API verfügbar",
  "Orchestrator API: image and video generation": "Die Orchestrator API erzeugt Bilder und Videos",
  "Chat and Work are now in one place": "Chat und Work sind jetzt an einem Ort zu finden",
  "Skydive in ChatGPT for Mac": "Skydive in ChatGPT für den Mac",
  "Advanced and Standard Voice retired in ChatGPT": "ChatGPT stellt die bisherigen Sprachmodi Advanced und Standard ein",
  "Analyze uploaded audio with GPT-6.3 Astra": "GPT-6.3 Astra analysiert hochgeladene Audiodateien",
  "Analyze uploaded videos with GPT-6.3 Astra": "GPT-6.3 Astra analysiert hochgeladene Videos",
  "GPT-6.3 Astra in ChatGPT": "GPT-6.3 Astra kommt zu ChatGPT",
  "Shop your ChatGPT Images Designs and Merchandise": "Produkte mit eigenen ChatGPT-Bildern bestellen",
  "Updating the alignment and AI R&D risk assessments from our August Risk Report": "Anthropic aktualisiert die Risikobewertung zur Ausrichtung und Entwicklung von KI",
  "Connect your lab results and find healthcare appointments in ChatGPT": "Laborergebnisse verknüpfen und Arzttermine in ChatGPT finden",
  "Email your dot": "E-Mails an den eigenen Dot senden",
  "Real Estate Agent in ChatGPT": "Ein Immobilienagent in ChatGPT",
  "Joint statement from Anthropic and OpenAI on recent advances in cryptography": "Anthropic und OpenAI äußern sich zu Fortschritten in der Kryptografie",
  "Composer predictions for ChatGPT Pro": "ChatGPT Pro erhält Eingabevorschläge im Textfeld",
  "Edit plugins directly in ChatGPT": "Plugins direkt in ChatGPT bearbeiten",
  "Tax Checkup in ChatGPT": "ChatGPT führt Tax Checkup ein",
  "An updated ChatGPT mobile experience": "ChatGPT überarbeitet die mobile Bedienung",
  "Dots are now available on Plus in supported regions and on Pro in the EEA, UK, and Switzerland": "Dots für Plus in unterstützten Regionen und für Pro im EWR, in Großbritannien und der Schweiz",
  "Sign in to websites with 1Password in ChatGPT Work and dots": "Anmeldung auf Websites mit 1Password in ChatGPT Work und mit Dots",
  "Updated Salesforce workflows in ChatGPT (beta)": "Überarbeitete Salesforce-Abläufe in der ChatGPT-Beta",
  "Joint statement on transition to post-quantum cryptography": "Gemeinsame Erklärung zum Wechsel auf Post-Quanten-Kryptografie",
  "Anthropic announces closing of initial public offering, including full exercise of underwriters’ option to purchase additional shares, and closing of concurrent private placement": "Anthropic meldet den Abschluss des Börsengangs und der parallelen Privatplatzierung",
  "Anthropic prices initial public offering": "Anthropic legt den Ausgabepreis für den Börsengang fest",
  "Releasing the full suite of application APIs": "DeepSeek veröffentlicht alle Anwendungsschnittstellen",
  "Anthropic launches roadshow for proposed initial public offering": "Anthropic beginnt die Präsentationen für den geplanten Börsengang",
  "Introducing Claude Fable 5.2 and Claude Mythos 5.2": "Anthropic stellt Claude Fable 5.2 und Claude Mythos 5.2 vor",
  "AI for Science expands to foundations and research institutions": "AI for Science öffnet sich für Stiftungen und Forschungseinrichtungen",
  "Expanding our partnership with GSA to bring Claude to all levels of government": "Anthropic erweitert die Zusammenarbeit mit der US-Behörde GSA",
  "Anthropic files S-1 with the SEC for proposed initial public offering": "Anthropic reicht den Antrag für einen Börsengang bei der US-Börsenaufsicht ein",
  "Donating Agent Skills to the Agentic AI Foundation": "Anthropic übergibt Agent Skills an die Agentic AI Foundation",
  "Open call for guest investigators in the life sciences": "Gastforschende für die Lebenswissenschaften gesucht",
  "Physicist Christopher Stubbs joins Anthropic's Long-Term Benefit Trust": "Der Physiker Christopher Stubbs tritt dem Long-Term Benefit Trust von Anthropic bei",
  "Investing in the public benefit": "Investitionen für das Gemeinwohl",
  "Opening up the in-house search API": "DeepSeek öffnet die eigene Suchschnittstelle",
  "An update on independent evaluators": "Neues zur unabhängigen Prüfung von KI-Modellen",
  "Preparing for the 2026 US midterms": "Vorbereitung auf die US-Zwischenwahlen 2026",
  "DeepSeek-V4.1-Flash Release": "DeepSeek veröffentlicht V4.1 Flash"
}
const oldDe=new Map((old.de||[]).filter(pair=>Array.isArray(pair)&&pair.length===2))
for(const [title,de] of Object.entries(checkedTitles))oldDe.set(title,de)
const titles=[...new Set(rows.filter(d=>!d[6].startsWith('https://github.com/')).map(d=>d[3]))]
const todo=titles.filter(t=>!oldDe.has(t)).slice(0,100)
if(process.env.GITHUB_ACTIONS==='true'&&todo.length){
 try{
   const output=execFileSync('docker',['run','--rm','-i','--cap-drop=ALL','--security-opt=no-new-privileges',
    '--user=node','--workdir=/tmp','--memory=3g','--pids-limit=256','node:22-bookworm-slim',
    'sh','-c','npm install --ignore-scripts --no-audit --no-fund --no-save @huggingface/transformers@3.8.1 >&2 && exec node --input-type=module -e "$1"','mt',
    'await ('+translatePublicTitles.toString()+')()'],
    {input:JSON.stringify(todo),timeout:135000,encoding:'utf8',stdio:['pipe','pipe','inherit']})
   const translated=output.trim().split('\n').map(line=>JSON.parse(line))
   if(translated.length!==todo.length)throw Error('Missing responses')
   translated.forEach((v,i)=>{
     if(typeof v!=='string'||!v.trim()||v.length>300)return
     const numbers=s=>(s.match(/\d+(?:[.,]\d+)*/g)||[]).sort().join('|')
     const brands=todo[i].match(/\b(?:OpenAI|ChatGPT|Claude|Gemini|DeepSeek|Mistral|Perplexity|Codex|Sonnet|Opus|Dots?|Astra|Google|Anthropic|NotebookLM|Skydive|Orchestrator|1Password)\b/gi)||[]
     const valid=numbers(v)===numbers(todo[i])&&brands.every(b=>v.toLowerCase().includes(b.toLowerCase()))
       &&!/(.{6,})\1\1/i.test(v)&&!/[<>]/.test(v)
     oldDe.set(todo[i],valid?v.trim():'')
   })
   console.log('Translated titles:',translated.length)
 }catch{console.warn('Translation unavailable. Keeping original headlines.')}
}
const de=titles.filter(t=>oldDe.has(t)).map(t=>[t,oldDe.get(t)])
writeFileSync(file,JSON.stringify({version:1,ts:now,lastOK,rows,prices,de})+'\n')
console.log(rows.length,'items in archive')
