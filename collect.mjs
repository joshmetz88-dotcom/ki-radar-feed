import {existsSync, readFileSync, writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const documentation=["https://openai.com/business/plugins/canva/","https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt","https://openai.com/business/plugins/notion/","https://openai.com/business/plugins/google-drive/","https://openai.com/business/plugins/slack/","https://openai.com/business/plugins/microsoft-outlook-calendar/","https://openai.com/business/plugins/figma/","https://openai.com/business/plugins/gmail/","https://openai.com/business/plugins/dropbox/","https://openai.com/business/plugins/microsoft-teams/","https://openai.com/business/plugins/asana/","https://openai.com/business/plugins/linear/","https://openai.com/business/plugins/box/","https://openai.com/business/plugins/adobe/","https://help.openai.com/en/articles/20001530-getting-started-with-your-dot","https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt","https://support.claude.com/de/articles/13345190-erste-schritte-mit-claude-cowork","https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/","https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-get-started","https://help.make.com/create-your-first-ai-agent","https://docs.replit.com/features/agent/overview","https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/start-copilot-sessions","https://learn.microsoft.com/microsoft-365/copilot/extensibility/agent-builder-build-agents","https://help.zapier.com/hc/en-us/articles/24393442652557-Build-an-agent-in-Zapier-Agents","https://learn.chatgpt.com/docs/developer-commands?surface=app","https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt","https://artificialanalysis.ai/methodology/intelligence-benchmarking","https://artificialanalysis.ai/models/gpt-6-3-astra","https://artificialanalysis.ai/models/claude-opus-5-6","https://artificialanalysis.ai/models/gemini-4-neon","https://artificialanalysis.ai/models/claude-sonnet-5-6","https://artificialanalysis.ai/models/gpt-6-2-sol","https://artificialanalysis.ai/models/gpt-6-luna","https://artificialanalysis.ai/models/gpt-6-1-terra","https://artificialanalysis.ai/models/grok-4-7","https://artificialanalysis.ai/models/claude-haiku-5-5","https://artificialanalysis.ai/models/gemini-4-carbon","https://artificialanalysis.ai/models/mistral-5-0-flash","https://artificialanalysis.ai/models/deepseek-v4-1-flash","https://help.openai.com/en/articles/20001256-plugins-in-chatgpt","https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers","https://developers.google.com/machine-learning/crash-course/llm/transformers","https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent","https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them","https://openai.com/index/why-language-models-hallucinate/","https://www.anthropic.com/engineering/building-effective-agents","https://arxiv.org/abs/2311.02462","https://help.openai.com/en/articles/11487775-apps-in-chatgpt","https://help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt","https://help.openai.com/en/articles/8983778-chat-and-file-retention-policies-in-chatgpt","https://docs.ollama.com/quickstart","https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/KI/Generative_KI-Modelle.pdf?__blob=publicationFile&v=7","https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu","https://doi.org/10.1093/mind/LIX.236.433","https://ai.dartmouth.edu/founding-and-future-ai","https://www.ibm.com/history/deep-blue","https://papers.neurips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html","https://deepmind.google/research/breakthroughs/alphago/","https://arxiv.org/abs/1706.03762","https://openai.com/index/chatgpt/","https://openai.com/index/introducing-chatgpt-agent/","https://openai.com/index/meet-skydive/","https://www.adobe.com/de/products/firefly/plans.html","https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq","https://chatgpt.com/pricing/","https://runwayml.com/pricing","https://elevenlabs.io/pricing","https://github.com/OHF-Voice/piper1-gpl","https://azure.microsoft.com/en-us/pricing/details/speech/","https://github.com/features/copilot/plans","https://code.visualstudio.com/","https://www.perplexity.ai/hub","https://www.zotero.org/","https://elicit.com/pricing","https://www.semanticscholar.org/faq","https://gamma.app/pricing","https://www.libreoffice.org/discover/impress/","https://www.canva.com/de_de/praesentationen/","https://www.descript.com/pricing","https://www.audacityteam.org/","https://suno.com/pricing","https://plugins.audacityteam.org/ai-plugins/ai-plugins","https://www.make.com/en/pricing","https://docs.n8n.io/hosting/community-edition-features/","https://help.openai.com/en/articles/9125172-the-chatgpt-home-page","https://help.openai.com/de-de/articles/7730893-data-controls-in-chatgpt","https://help.openai.com/de-de/articles/20001708-analyze-uploaded-videos-with-video-understanding","https://epoch.ai/benchmarks/use-this-data","https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows","https://help.openai.com/en/articles/6825453-chatgpt-release-notes","https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex","https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects","https://support.claude.com/en/articles/10684626-enable-and-use-web-search","https://support.google.com/gemini/answer/15719111?hl=de","https://support.google.com/gemini/answer/17094296?hl=de","https://blog.google/intl/en-au/products/explore-get-answers/the-new-gemini-agent-australia/","https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6","https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/","https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/","https://www.anthropic.com/news/updating-claudes-constitution","https://www.anthropic.com/claude-fable-and-mythos-5-2","https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation","https://blog.google/innovation-and-ai/products/gemini-app/gemini-4-argon-availability/","https://blog.google/intl/de-de/produkte/suchen-entdecken/skills-starten-in-gemini/","https://blog.google/innovation-and-ai/products/gemini-app/new-connected-apps-gemini/","https://www.anthropic.com/institute/econ-scenarios","https://mistral.ai/news/mistral-5/","https://api-docs.deepseek.com/updates/","https://www.perplexity.ai/changelog/perplexity-for-engineering-gemini-helium-and-editing-in-google-workspace-and-office","https://github.com/openai/codex/releases/tag/rust-v0.180.0","https://github.com/mistralai/mistral-vibe/releases/tag/v3.2.9","https://github.com/anthropics/claude-code/releases/tag/v2.1.357","https://www.perplexity.ai/changelog/multiplayer-teammates-gpt-6-3-astra-and-security-teammates","https://www.perplexity.ai/changelog/multiagent-teammates-on-mobile-and-chrome-extension","https://www.perplexity.ai/changelog/teammates-fully-local-computer-on-mac-and-voice-mode","https://www.perplexity.ai/changelog/ultrafast-computer-models-decisions-api-and-connector-controls","https://www.perplexity.ai/changelog/automations-inline-visualizations-and-gpt-6-1-sol","https://www.perplexity.ai/changelog/effort-mode-gpt-6-astra-and-skills-marketplace","https://help.openai.com/en/articles/20001743-analyze-uploaded-audio-with-audio-understanding","https://openai.com/de-DE/business/plugins/presentations/","https://openai.com/business/plugins/spreadsheets/","https://agentskills.io/what-are-skills","https://www.ibm.com/think/topics/artificial-superintelligence"]
// Public metadata only. Never execute code from a feed, archive or deployment.
function firstSentence(body,wholeBullet=false){
 const cleanText=body.slice(0,1900).replace(/[\x60*#]/g,'').replace(/\s+/g,' ').trim()
 // Keep qualifications such as "Experimental. Off by default." with the change.
 const parts=wholeBullet?[cleanText]:cleanText.split(/(?<=[.!?])\s+(?=[A-Z])/).slice(0,5)
 for(let part of parts){
  const s=wholeBullet?part:part.replace(/^[-•\s]+/,'').replace(/\s+by @.*$/,'').trim()
  if(/^\W/.test(s)&&!(wholeBullet&&/^(?:\/|--)[a-z]/i.test(s)))continue
  if(!s||s.length<22||s.length>240||s.split(' ').length>36||/https?:|@|[<>{}]|^subscribe|^learn more|^read more|^follow us|^watch now|^sign up|^click here|^this video|^new video|^published by|^welcome to|^a new version|^Eine neue Version|\brm\s+-/i.test(s))continue
  return s
 }
 return ''
}
function detectMarkets(body){
 const markets={}
 const targets=[['DE',/\b(Germany|Deutschland|German market)\b/i],['EU',/\b(Europe|European Union|European Economic Area|EEA|EU|EWR|Europa)\b/i],['US',/\b(?:USA|US|United States)\b/]]
 const record=(key,val)=>{markets[key]=key in markets&&markets[key]!==val?0:val}
 const text=body.slice(0,3500).replace(/U\.S\.(?:A\.)?/g,'USA').replace(/E\.U\./g,'EU')
 for(const sentence of text.split(/[.!?\n;]/)){
  if(/\b(will|soon|later|coming|plan to|future|next|previewed|may|until|not yet|expected|before|could|wird|bald|demnächst|geplant|ab dem)\b/i.test(sentence))continue
  for(const clause of sentence.split(/\s*(?:\bbut\b|\baber\b|\bwhereas\b|\bjedoch\b)\s*/i)){
   if(!/\b(available|unavailable|availability|roll(?:ing|ed|s)? out|launch(?:ing|ed|es)?|access|expanding to|live in|verfügbar|freigeschaltet|can now use|can use|now supports|startet|Zugang|ausgerollt)\b/i.test(clause))continue
   if(!/\b(in|across|to|within|from|for|except|excluding|outside|für|außer|außerhalb)\b/i.test(clause))continue
   const regionalExclusion=/\b(?:except(?: for)?|excluding|outside(?: of)?|not in|unavailable in|außer|außerhalb|nicht in)\s+(?:the |der )?(?:Germany|Deutschland|EU|Europe|European Union|European Economic Area|EWR|EEA|Europa|USA|US|United States)\b/i.test(clause)
   const unavailable=/\b(?:not (?:currently )?available|unavailable|no longer available|nicht (?:mehr )?verfügbar)\b/i.test(clause)
   const restricted=regionalExclusion||unavailable
   if(!restricted&&/\b(?:not|except|excluding|outside|nicht|excluded|without|no longer|außer|außerhalb)\b/i.test(clause)&&!/\b(?:rolling out|available|launching|live) (?:gradually |now )?in (?:the )?(?:US|USA|United States|Europe|Germany)\b/i.test(clause))continue
   const found=targets.filter(([,re])=>re.test(clause))
   if(restricted&&found.length!==1)continue
   for(const [code] of found)record(code,restricted?-1:1)
  }
 }
 return Object.fromEntries(Object.entries(markets).filter(([,v])=>v))
}
function signature(d){
 const h=d[3].normalize('NFKC').toLowerCase().replace(/[^\p{L}\d]+/gu,' ').trim()
 return h.length<14?d[6]:[d[0],d[1],h].join('|')
}
function collectorTests(){
 const notes=releaseCandidates([
   '## Added','- Changelog for a preview build','* chore(release): bump version to nightly',
   '- fix(patch): cherry-pick ab12345 to release/v1','- /release-notes searches all versions. (#12)',
   '* fix(cli): Restore the last active session by @dev in https://github.com/x/y/pull/42',
   '- Restore the last active session','~~~','Do not translate this code block.','~~~',
   '## New contributors','Thanks to everyone who contributed.'
 ].join('\n'))
 const german=new Map([[notes[0],'Der Befehl /release-notes durchsucht alle Versionen.'],[notes[1],'Die letzte aktive Sitzung wird wiederhergestellt.']])
 const setting='Added CLAUDE_CODE_RETRY_WATCHDOG for automatic retries.'
 const option='The sandbox.allowNewRepositories setting enables new repositories.'
 const assertions=[
   !releaseSummary([setting],new Map([[setting,'Der Schalter CLUDE_CODE_RETRY_WATCHDOG steuert Wiederholungen.']])),
   !releaseSummary([option],new Map([[option,'Die Einstellung sandbox.neueRepos erlaubt neue Repositorys.']])),
   !!releaseSummary([option],new Map([[option,'Die Einstellung sandbox.allowNewRepositories erlaubt neue Repositorys.']])),
   notes.length===2&&notes[0]==='/release-notes searches all versions.',
   notes[1]==='Restore the last active session',
   releaseSummary(notes,german)===[...german.values()].join(' '),
   releaseSummary(notes,new Map([[notes[0],'Ein anderer Befehl /neu durchsucht alle Versionen.'],[notes[1],german.get(notes[1])]]))===german.get(notes[1]),
   !releaseSummary(notes,new Map([[notes[0],notes[0]]])),
   !releaseCandidates('**Full Changelog**: https://github.com/x/y\n- See https://example.com for details.').length,
   releaseCandidates('- /skills finds available tools. Experimental, off by default.')[0]?.endsWith('off by default.'),
   releaseCandidates('- --worktree opens a new directory.')[0]?.startsWith('--worktree '),
   !releaseCandidates('### Added\n- No change.\n- <div>Untrusted markup goes here</div>').length,
   !usableRelease('Änderungsprotokoll für v0.68.0-preview'),
   !usableRelease('Fix(Patch): Kirsche-Pick einer Änderung'),
   usableRelease('Mit /release-notes kannst du alle Versionshinweise durchsuchen.'),
   detectMarkets('Movie search is rolling out gradually in the United States on Free and when you are not signed in.').US===1,
   detectMarkets('Live event search is rolling out gradually in the United States for paid users, excluding Teams and Business.').US===1,
   detectMarkets('Now available outside the European Economic Area.').EU===-1,
   !detectMarkets('Not yet available in the USA.').US,
   linkStatus(403)==='unknown'&&linkStatus(404)==='missing'&&linkStatus(200)==='ok',
   detectMarkets('Jetzt in Deutschland verfügbar.').DE===1,
   !detectMarkets('Not yet available in Germany.').DE,
   !detectMarkets('Available in Germany. Not available in Germany.').DE,
   detectMarkets('Users in the U.S. can now use it.').US===1,
   detectMarkets('Available in Europe but not available in the US.').US===-1,
   !detectMarkets('Our new office is in Germany.').DE,
   firstSentence('Subscribe now. This feature adds precise subtitles to video clips.').startsWith('This feature'),

   parse('<item><title>A &amp; B</title><link>https://openai.com/test</link><pubDate>2026-09-10</pubDate></item>',5)[0]?.[3]==='A & B',
   !allowed(0,'https://openai.com.example.com/a'),
   !allowed(1,'https://www.youtube.com/redirect?x=1'),
   parse('<entry><yt:channelId>'+channels[0]+'</yt:channelId><yt:videoId>0123456789A</yt:videoId><title>Test</title><published>2026-09-10</published></entry>',11).length===1,
   !priceOK(['openai/test',-1,0,1]),
   detectMarkets('Now available in Germany and the US.').DE===1,
   !detectMarkets('Coming soon to Europe.').EU,
   detectMarkets('Available in Europe.').DE===undefined,
   detectMarkets('Not available in the US.').US===-1,
   signature([1,'x',0,'Test title for feed!'])===signature([1,'x',0,'test title for feed']),
   firstSentence('New title with words for the reader. Next line.')==='New title with words for the reader.'
 ]
 if(!assertions.every(Boolean))throw Error('Collector regression '+assertions.indexOf(false))
 return assertions.length
}
async function checkDashboard(){
 try{
  const response=await fetch('https://ki-radar-kompakt.netlify.app/',{signal:AbortSignal.timeout(15000)})
  if(!response.ok)return false
  const html=await response.text()
  return ['KI-Radar','id="content"','function ask(','function checkedArchive(','function compare('].every(s=>html.includes(s))
 }catch{return false}
}
// Read selected Epoch AI internal results from the ZIP in memory, without extracting files.
// Source: Epoch AI, Capabilities & benchmarking (CC BY 4.0), https://epoch.ai/benchmarks/use-this-data
const epochParser=String.raw`
import sys,io,csv,zipfile,json,re,math
data=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read()))
results={}
canon=lambda s:re.sub('[^a-z0-9]+','',s.lower())
for m in data.infolist():
 p=m.filename.lower()
 if 'external' in p or not p.endswith('.csv') or m.file_size>12000000:continue
 k=canon(p)
 test='GPQA Diamond' if 'gpqadiamond' in k else 'SimpleQA Verified' if 'simpleqaverified' in k else 'FrontierMath 1–3 v2' if 'frontiermath' in k and '13' in k and 'v2' in k else ''
 if not test:continue
 reader=csv.DictReader(io.TextIOWrapper(data.open(m),encoding='utf-8-sig'))
 print('Epoch schema',p[:120],str(reader.fieldnames)[:550],file=sys.stderr)
 for record in reader:
  r={canon(key):str(v or '').strip() for key,v in record.items() if key}
  def pick(*keys):
   return next((r[x] for x in keys if r.get(x)),'')
  name=pick('modelversion','modelname','model','modelversionname','modelid','name')
  score=pick('score','meanscore','accuracy','mean','scoremean','value')
  level=pick('reasoningeffort','reasoninglevel','effort')
  if not name or len(name)>140 or '<' in name or '>' in name:continue
  try:v=float(score)
  except ValueError:continue
  if not math.isfinite(v) or not 0<=v<=1:continue
  label=name+(' · '+level if level and level.lower() not in name.lower() else '')
  key=(test,label)
  results[key]=max(results.get(key,0),round(v*100,1))
if not results: print('Epoch files',str(data.namelist())[:1250],file=sys.stderr)
print(json.dumps([[name,score,test] for (test,name),score in results.items()]))
`
async function readBenchmark(previous,ts){
 try{
  const r=await fetch('https://epoch.ai/data/benchmark_data.zip',{signal:AbortSignal.timeout(35000)})
  if(!r.ok)throw Error('HTTP '+r.status)
  if(+r.headers.get('content-length')>135000000)throw Error('ZIP too large')
  const rows=JSON.parse(execFileSync('python3',['-I','-c',epochParser],{input:Buffer.from(await r.arrayBuffer()),encoding:'utf8',timeout:20000,stdio:['pipe','pipe','inherit']}))
  if(rows.length<3||rows.length>2500)throw Error('Unexpected scores')
  console.log('Epoch AI scores',rows.length,JSON.stringify(rows.slice(0,2)))
  return {ts,rows,source:'https://epoch.ai/benchmarks/use-this-data',credit:'Epoch AI, Capabilities & benchmarking · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · percent, best per named configuration'}
 }catch(e){console.warn('Epoch AI unavailable',e.message.slice(0,60));return previous||null}
}


// Rotate through public references. A redirect or a blocked bot is not a broken link.
function targetLinks(rows){
 const targets=new Set(documentation)
 for(const row of rows){
   if(!safe(row))continue
   const u=new URL(row[6])
   if(!u.search||u.hostname==='www.youtube.com')targets.add(u.href.split('#')[0])
 }
 return [...targets].filter(url=>url.length<480)
}
function linkStatus(code){
 return code===404||code===410?'missing':code>=200&&code<300?'ok':code>=300&&code<400?'redirect':'unknown'
}
async function inspectLinks(rows,previous,ts){
 const list=targetLinks(rows)
 const state=new Map((Array.isArray(previous?.state)?previous.state:[]).filter(r=>Array.isArray(r)&&list.includes(r[0])&&Number.isSafeInteger(r[1])&&r[1]<=ts).map(r=>[r[0],r]))
 const checkedAt=url=>state.get(url)?.[1]||0
 const pending=list.filter(u=>ts-checkedAt(u)>(state.get(u)?.[3]===1?5*3600000:6*86400000)).sort((a,b)=>(state.get(b)?.[3]===1)-(state.get(a)?.[3]===1)||checkedAt(a)-checkedAt(b))
 const hosts=new Map(),batch=[]
 for(const url of pending){
  const host=new URL(url).hostname
  if((hosts.get(host)||0)>=6)continue
  hosts.set(host,(hosts.get(host)||0)+1);batch.push(url)
  if(batch.length>=22)break
 }
 async function inspect(url){
  let code=0
  try{
   const options={redirect:'manual',headers:{'User-Agent':'KI-Radar-Feed/1.1 (public reference check)'}}
   let r=await fetch(url,{...options,method:'HEAD',signal:AbortSignal.timeout(4000)})
   if([404,405,410].includes(r.status)){
    r=await fetch(url,{...options,method:'GET',signal:AbortSignal.timeout(4500)})
    await r.body?.cancel()
   }
   code=r.status
  }catch{}
  const missed=linkStatus(code)==='missing'?1+Math.min(1,Number(state.get(url)?.[3])||0):0
  state.set(url,[url,ts,code,missed])
 }
 for(let i=0;i<batch.length;i+=5)await Promise.all(batch.slice(i,i+5).map(inspect))
 const recent=[...state.values()].filter(r=>ts-r[1]<7*86400000)
 const failures=recent.filter(r=>r[3]>=2)
 const unknown=recent.filter(r=>linkStatus(r[2])==='unknown'||r[3]===1).length
 const redirected=recent.filter(r=>linkStatus(r[2])==='redirect').length
 if(failures.length)console.warn('::warning::Repeated missing links. Check the link report in archive.json.')
 return {total:list.length,checked:recent.length,failed:failures.length,unknown,redirected,state:[...state.values()]}
}
// Public endpoints only. No account data, search queries or credentials are sent.
const repos = ['openai/codex','anthropics/claude-code','google-gemini/gemini-cli','mistralai/mistral-vibe']
const products = ['Codex','Claude Code','Gemini CLI','Mistral Vibe']
const priceUrl = 'https://openrouter.ai/api/v1/models'
const priceId = /^(openai|anthropic|deepseek|google|mistralai|x-ai|perplexity)\/[a-z0-9._-]{1,105}$/
const channels=['UCXZCJLdBC09xxGZ6gcdrc6A','UCrDwWp7EBBv4NwvScIpBDOA']
const sourcesList = [
  ...repos.map((repo,i)=>[products[i], 'https://api.github.com/repos/'+repo+'/releases/latest','https://github.com/'+repo+'/releases']),
  ['Modellpreise',priceUrl,'https://openrouter.ai/models'],
  ['OpenAI News','https://openai.com/news/rss.xml','https://openai.com/news/'],
  ['Anthropic News','https://www.anthropic.com/news'],
  ['Google Blog','https://blog.google/rss/','https://blog.google/innovation-and-ai/'],
  ['ChatGPT Updates','https://help.openai.com/en/articles/6825453-chatgpt-release-notes'],
  ['Perplexity API','https://docs.perplexity.ai/docs/resources/changelog.md','https://docs.perplexity.ai/docs/resources/changelog'],
  ['DeepSeek','https://api-docs.deepseek.com/updates/'],
  ...channels.map((id,i)=>['YouTube · '+(i?'Anthropic':'OpenAI'),'https://www.youtube.com/feeds/videos.xml?channel_id='+id,'https://www.youtube.com/@'+(i?'anthropic-ai':'OpenAI')+'/videos'])
]
const official = [['openai.com','help.openai.com','www.openai.com'],['www.anthropic.com','anthropic.com'],['blog.google'],['mistral.ai','www.mistral.ai'],['api-docs.deepseek.com'],['www.perplexity.ai','perplexity.ai','docs.perplexity.ai']]
function allowed(i,link){
  try{
    const u=new URL(link)
    return Number.isInteger(i)&&official[i]&&u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&
      (i<2&&/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(link)||official[i].includes(u.hostname)||(u.hostname==='github.com'&&repos[i]&&u.pathname.startsWith('/'+repos[i]+'/releases/tag/')))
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
// Read release notes as text. Never send code blocks, attribution or release
// automation to the translator. Try several entries even after a valid first one.
function releaseCandidates(body){
 const choices=new Set()
 let fence='',skipSection=false
 const lines=body.slice(0,16000).split(/\r?\n/)
 if(body.length>16000)lines.pop() // never translate a cut-off sentence
 for(const raw of lines){
   let s=raw.trim()
   const marker=s.match(/^(?:\x60{3,}|~{3,})/)?.[0]
   if(marker){
     if(!fence)fence=marker
     else if(s.startsWith(fence))fence=''
     continue
   }
   if(!s||fence||s.length>1000||/^[ \t]{4}/.test(raw))continue
   if(/^#{1,6}\s/.test(s)){
     skipSection=/^#+\s*(?:new contributors|contributors|credits|thanks|full changelog|checksums|installation)\b/i.test(s)
     continue
   }
   if(skipSection||/^!\[/.test(s))continue
   if(s.includes('/*'))continue // stripping Markdown would change a file glob
   s=s.replace(/^(?:[-*+•]|\d+[.)])\s+/,'')
     .replace(/\x60@\x60-mentioning\b/g,'using the at sign to mention').replace(/\x60@\x60/g,'the at sign')
     .replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/[*\x60]/g,'')
     .replace(/\s+by @.*$/i,'').replace(/\s*\(\s*#\d+(?:,\s*#\d+)*\s*\)\s*$/,'').trim()
   if(/^(?:chore|test|ci|build|docs|style|refactor)(?:\([^)]*\))?!?:/i.test(s))continue
   if(/^(?:(?:full )?changelog\b|(?:version )?bump\b|new contributors|release notes for|what.s (?:new|changed)|merge pull request)|\bcherry[- ]pick\b/i.test(s))continue
   s=s.replace(/^(?:fix|feat|perf)(?:\([^)]*\))?!?:\s*/i,'')
   const line=firstSentence(s,true)
   if(!line||/^(?:experimental,? (?:off|disabled) by default|see (?:the )?changelog|full details)\b/i.test(line))continue
   choices.add(line)
   if(choices.size===3)break
 }
 return [...choices]
}
// Keep the same exclusions as the dashboard, including old, unusable translations.
function usableRelease(text){
 return typeof text==='string'&&text.trim().length>20&&text.length<=300&&
   !/Kirsche.Pick|Änderungsprotokoll für|Experimentell, standardmäßig|&x27;|^Fix\(Patch\)|^Added |\brm\s+-|https?:|@[\w-]+|[<>\x00-\x1f]|(.{10,})\1\1/i.test(text)
}
function releaseSummary(choices,translations){
 const parts=[]
 // Reject translations that rename commands, environment variables or dotted settings.
 const identifiers=s=>s.match(/(?<![\w./-])(?:\/|--)[a-zA-Z][\w-]*|\b[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+\b|\b[a-zA-Z]\w*\.[a-zA-Z]\w*\b/g)?.sort().join(' ')||''
 for(const source of choices){
   const text=translations.get(source)?.trim()
   if(!usableRelease(text)||text.toLowerCase()===source.toLowerCase())continue
   if(identifiers(source)!==identifiers(text))continue
   const sentence=/[.!?]$/.test(text)?text:text+'.'
   if(!parts.includes(sentence)&&[...parts,sentence].join(' ').length<=300)parts.push(sentence)
   if(parts.length===2)break
 }
 return parts.join(' ')
}
// Some patch releases only reference a commit. Resolve its subject exclusively
// in the same allowlisted repository. This optional lookup cannot fail the feed.
async function patchCandidates(repo,sha){
 try{
   const r=await fetch('https://api.github.com/repos/'+repo+'/commits/'+sha,{redirect:'error',signal:AbortSignal.timeout(6000)})
   if(!r.ok)return []
   const c=await r.json()
   if(c.sha?.startsWith(sha))return releaseCandidates(c.commit.message.split('\n')[0])
 }catch{}
 return []
}
function releaseRecord(json,i,lead=()=>{}){
  if(!json||json.draft||json.prerelease||!repos[i]||!json.tag_name||!json.html_url?.startsWith('https://github.com/'+repos[i]+'/releases/tag/'))return []
  const tag=String(json.tag_name).replace(/^rust-/,'').slice(0,80)
  const d=[i,String(json.published_at||'').slice(0,10),'Entwicklung',products[i]+' · '+tag,'Stabile Version von '+products[i]+'. Die Änderungen stehen in den verlinkten Versionshinweisen.','',json.html_url]
  if(!safe(d))return []
  lead(d,String(json.body||''))
  return [d]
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
export function parse(s,i,lead=()=>{}){
 const brand=[0,1,2,0,5,4,0,1][i-5],base=sourcesList[i][1],list=[]
 s=s.slice(0,4800000).replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi,' ')
 function add(title,link,dt,description=''){
   // Calendar dates from changelogs must not shift to yesterday outside UTC.
   const dayOnly=/^(?:[A-Za-z]+ \d{1,2}, \d{4}|\d{1,2}\/\d{1,2}\/\d{4})$/.test(dt)
   const t=Date.parse(dayOnly?dt+' 00:00:00 UTC':dt)
   if(!Number.isFinite(t)||!title||!link)return
   let url;try{url=new URL(link,base)}catch{return}
   if(url.searchParams.has('utm_source'))url.search=''
   let row=[brand,new Date(t).toISOString().slice(0,10),topicOf(title),title.slice(0,185),'Originalmeldung von '+['OpenAI','Anthropic','Google','ChatGPT','Perplexity','DeepSeek','OpenAI auf YouTube','Anthropic auf YouTube'][i-5]+'. Öffne die Quelle für den vollständigen Beitrag.','',url.href]
   if(i>=11)row[2]='YouTube'
   if(safe(row)&&!list.some(x=>x[6]===row[6])){list.push(row);lead(row,description)}
 }
 if(i>=11){
   for(const [item] of s.matchAll(/<entry\b[^>]*>[\s\S]*?<\/entry>/gi)){
     const id=item.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1]
     if(!id||item.match(/<yt:channelId>([^<]+)<\/yt:channelId>/)?.[1]!==channels[i-11])continue
     add(clean(item.match(/<title>([\s\S]*?)<\/title>/)?.[1]),'https://www.youtube.com/watch?v='+id,item.match(/<published>([^<]+)/)?.[1],clean(item.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1]))
   }
 }else if(i===5||i===7){
   for(let [item] of s.matchAll(/<item\b[^>]*>[\s\S]*?<\/item>/gi)){
     let get=k=>clean(item.match(new RegExp('<'+k+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+k+'>','i'))?.[1])
     if(i===7&&!/gemini|deepmind|notebooklm|artificial intelligence|ai mode|google ai|\bveo\b|antigravity/i.test(get('title')+' '+get('link')))continue
     add(get('title'),get('link'),get('pubDate'),get('description'))
   }
 }else if(i===8){
   let dt
   for(let hit of s.matchAll(/<h([12])\b[^>]*>([\s\S]*?)<\/h\1>/gi)){
     const [,no,html]=hit, title=clean(html)
     if(datesUS.test(title))dt=title.match(datesUS)[0]
     else if(no==='2'&&dt&&title&&!/helpful|related|feedback/i.test(title))add(title,base+'#:~:text='+encodeURIComponent(title),dt,clean(s.slice(hit.index+hit[0].length,hit.index+hit[0].length+1900).split(/<h[12]\b/i)[0]))
   }
 }else if(i===10){
   for(let block of s.split(/<h2\b[^>]*>/i).slice(1)){
     const dt=clean(block.split(/<\/h2>/i)[0]).match(/\d{4}-\d\d-\d\d/)?.[0]
     const headline=block.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)?.[1]||block.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1]
     const h=clean(headline).replace(/\u200b|&#8203;/g,'').trim()
     if(dt&&h)add(h,base+'#:~:text='+dt,dt,clean(block.split(/<\/h3>/i)[1]))
   }
 }else if(i===9 && s.includes('**')){
   const pattern=/^\*\*([A-Za-z]+ \d{4})\*\*\s+^\*\*([^\r\n]+?)\*\*\s+([^\r\n]+)/gm
   for(const [,month,title,body] of s.matchAll(pattern)){
     const dt=body.match(/^(?:As of|On|Starting|Effective) ([A-Za-z]+ \d{1,2}, \d{4})/)?.[1]
     if(!dt||dt.replace(/ \d{1,2},/,'')!==month)continue
     const h=title.replace(/\x60/g,'').trim()
     add(h,sourcesList[i][2]+'#:~:text='+encodeURIComponent(h),dt,body)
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
     if(dt&&title.length>5&&!/^(Security|Partnerships|Company|Products|Business|Society|Economics|Research|Policy|Science)$/i.test(title))add(title.replace(/&#x27;/gi,"'"),link,dt,txt.replace(title,'').replace(dt,''))
   }
 }
 return list.sort((a,b)=>b[1].localeCompare(a[1])).slice(0,i===8?60:24)
}

const file='archive.json'
const old=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{rows:[],lastOK:{}}
if(!Array.isArray(old.rows)||!old.rows.every(safe))throw Error('Invalid archive')
const lastOK={...old.lastOK}
const isArticle=row=>!/^https:\/\/www\.anthropic\.com\/news\/(security|partnerships)\/?$/.test(row[6])
const all=new Map(old.rows.filter(isArticle).map(row=>[row[6],row]))
let prices=Array.isArray(old.prices)?old.prices.filter(priceOK):[]
const now=Date.now()
const tests=collectorTests()
const linksCheck=process.env.GITHUB_ACTIONS==='true'?inspectLinks(old.rows,old.health?.links,now):null
const siteCheck=checkDashboard(),benchmarkCheck=readBenchmark(old.benchmark,now)
const facts=new Map((old.briefs||[]).map(b=>[b[0],b]))
// One-time import for the original archive, including releases older than the
// retrieval window. Keep any usable brief already stored for the same URL.
const reviewedReleases={
  "https://github.com/mistralai/mistral-vibe/releases/tag/v3.2.6": "Mit /scratchpad lassen sich die Notizen des Agenten ohne weiteren Modellaufruf lesen. Während der Arbeit eingereihte Nachrichten verarbeitet Vibe nun einzeln.",
  "https://github.com/google-gemini/gemini-cli/releases/tag/v0.74.1": "Beim Kopieren von Erweiterungen überspringt Gemini CLI Dateien, die es selbst verwaltet. Außerdem erfasst es den Inhalt von Verzeichnissen über Signaturen.",
  "https://github.com/openai/codex/releases/tag/rust-v0.179.0": "Mit Strg+X und anschließend der Taste „o“ blendest du beide Seitenleisten aus, ohne den Entwurf zu verlieren. Cloud-Aufgaben lassen sich in der Agentenübersicht anheften.",
  "https://github.com/google-gemini/gemini-cli/releases/tag/v0.73.0": "Unter Windows setzt Gemini CLI den Pfad zum Startbefehl der Entwicklungsumgebung in Anführungszeichen. So bleiben Pfade mit Leerzeichen zusammen.",
  "https://github.com/google-gemini/gemini-cli/releases/tag/v0.72.1": "Die Websuche hat jetzt ein Zeitlimit. Brichst du die Suche ab, startet Gemini CLI keine weiteren Versuche.",
  "https://github.com/google-gemini/gemini-cli/releases/tag/v0.72.0": "Beim Fortsetzen öffnet Gemini CLI die zuletzt genutzte Sitzung. Bisher war entscheidend, welche Sitzung zuletzt gestartet wurde.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v3.2.0": "Über /hooks kannst du automatische Aktionen einer Sitzung direkt in Vibe anzeigen und bearbeiten. Bei abgebrochenen Teilaufgaben zeigt der Chat den Grund an.",
  "https://github.com/google-gemini/gemini-cli/releases/tag/v0.71.0": "Gemini CLI liest PowerShell-Befehle asynchron ein, damit die Fortschrittsanzeige währenddessen weiterläuft.",
  "https://github.com/google-gemini/gemini-cli/releases/tag/v0.71.1": "Der A2A-Server prüft bei Anfragen das Zugriffstoken und die übermittelten Eingaben.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v3.1.4": "Mit /mcp lassen sich Werkzeuge einer Quelle nach Name und Beschreibung filtern. Links in den Versionshinweisen sind jetzt anklickbar.",
  "https://github.com/google-gemini/gemini-cli/releases/tag/v0.70.0": "In der Sitzungsvorschau bleiben Sonderzeichen in Eingaben erhalten. Reste von Steuerzeichen für die Terminaldarstellung werden entfernt.",
  "https://github.com/anthropics/claude-code/releases/tag/v2.1.323": "Im experimentellen Code Mode kann Claude seine Werkzeuge über selbst geschriebenes JavaScript aufrufen. Der Modus muss ausdrücklich aktiviert werden.",
  "https://github.com/google-gemini/gemini-cli/releases/tag/v0.68.0": "Nach einer Änderung der Terminalbreite zeichnet Gemini CLI nur einen begrenzten Teil des Verlaufs neu. Beim Kürzen von Text bleiben zusammengehörige Zeichenpaare erhalten.",
  "https://github.com/anthropics/claude-code/releases/tag/v2.1.319": "Wenn ein MCP-Server einen Werkzeugaufruf als Aufgabe ausführt, lässt Claude Code ihn im Hintergrund laufen. Das Ergebnis erhält Claude nach Abschluss.",
  "https://github.com/google-gemini/gemini-cli/releases/tag/v0.67.0": "Gemini CLI verhindert, dass Agenten doppelt geladen werden, wenn das persönliche Benutzerverzeichnis zugleich das Arbeitsverzeichnis ist.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v3.1.0": "Der Befehl /context zeigt, wie viel Platz etwa der Gesprächsverlauf, Werkzeuge und Skills im Kontextfenster belegen und wie viel noch frei ist.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v3.0.4": "Mit /release-notes oder /whatsnew kannst du die Änderungen aller Vibe-Versionen in einer Vollbildansicht durchsuchen.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.25.0": "Mit /skills lassen sich die Skills der aktuellen Sitzung durchsuchen und filtern. Die Funktion ist experimentell und zunächst deaktiviert.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.24.5": "Die Suche nach MCP-Servern und Konnektoren findet auch ungefähre Treffer. Vibe lädt beim Start einige Komponenten erst dann, wenn sie gebraucht werden.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.24.4": "Nachrichten in der Warteschlange kannst du vor dem Absenden auswählen und bearbeiten. Ein Sprachmodell erzeugt Titel für Sitzungen und das Terminal.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.24.3": "Du kannst Kurzbefehle und die Auswahl für Einstellungen auch dann verwenden, wenn der Agent gerade arbeitet oder ein Befehl läuft.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.24.2": "Bei der Sitzungsauswahl siehst du vor dem Öffnen eine Live-Vorschau. Start und Wiederaufnahme von Sitzungen wurden beschleunigt.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.24.1": "Vibe schlägt Skills auch mitten in einer Eingabe vor. Nach dem Verdichten des Gesprächs bleibt der bisherige Verlauf erhalten.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.24.0": "In der Modellauswahl folgt die Einstellung „Default“ dem jeweils empfohlenen Modell, ohne dich auf eine bestimmte Modellvariante festzulegen.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.23.3": "Mit /retry kannst du eine unterbrochene Antwort erneut anfordern. Bei /rewind wählst du, ob du im selben Gespräch zurückgehst oder einen neuen Zweig anlegst.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.23.2": "Der integrierte Skill-Creator führt durch das Erstellen, Ändern und Löschen eigener Skills. Über /config kannst du die Einstellungen durchsuchen.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.23.0": "Mit vibe mcp add und vibe mcp remove verwaltest du entfernte MCP-Server direkt im Terminal, ohne die Konfigurationsdatei zu bearbeiten.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.23.1": "Vibe behebt einen Absturz, der beim Erwähnen einer Datei im Eingabefeld die laufende Anfrage abbrach.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.22.0": "Über Programme mit ACP-Unterstützung kannst du Änderungen des Agenten prüfen, annehmen oder rückgängig machen. Die Ansicht aktualisiert sich dabei automatisch.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.21.0": "Die Konfiguration automatischer Aktionen über hooks.toml gilt jetzt als stabil. Bestehende Konfigurationen müssen die neuen Ereignisnamen verwenden, etwa pre_tool statt before_tool.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.20.0": "Bei leerem Eingabefeld springst du mit zweimal Esc zurück. Rückfragen des Agenten lassen sich auch per Maus oder mit Freitext beantworten.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.19.1": "Mit der Option --disabled-tools kannst du einzelne Werkzeuge für einen Durchlauf abschalten. Die MCP-Übersicht aktualisiert sich im Hintergrund.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.19.0": "Mit der Option --worktree kannst du eine eigene Git-Arbeitskopie anlegen oder wiederverwenden und Vibe direkt darin starten.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.18.4": "Die Änderungsansicht zeigt ganze Zeilen. Beim Fortsetzen einer Sitzung mit --continue berücksichtigt Vibe den tatsächlich aufgelösten Pfad des Arbeitsverzeichnisses.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.18.3": "In Auswahllisten kannst du mit den Tasten „j“ und „k“ navigieren. Auf Wunsch fragt Vibe vor dem Beenden nach einer Bestätigung.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.18.1": "Mit /mcp add kannst du MCP-Server hinzufügen, die OAuth zur Anmeldung nutzen. Vibe erkennt auch exit und quit als Befehle zum Beenden.",
  "https://github.com/mistralai/mistral-vibe/releases/tag/v2.18.2": "Die Oberfläche zeigt behebbare Werkzeugfehler dezenter an. Außerdem wurde ein Absturz bei Werkzeugausgaben mit eckigen Klammern behoben."
}
for(const [url,text] of Object.entries(reviewedReleases)){
 if(all.has(url)&&!usableRelease(facts.get(url)?.[1])&&usableRelease(text))facts.set(url,[url,text,{}])
}
const firstImportDate='2026-09-01'
const leads=new Map(),patches=[]
function readRelease(d,body){
 const url=d[6]
 if(d[1]<firstImportDate&&!all.has(url))return
 if(usableRelease(facts.get(url)?.[1]))return
 const choices=releaseCandidates(body)
 if(choices.length)leads.set(url,choices)
 else{
   const sha=body.slice(0,2000).match(/\bfix\(patch\): cherry-pick ([0-9a-f]{7,40})\b/i)?.[1]
   if(sha&&patches.length<3)patches.push([url,repos[d[0]],sha.toLowerCase()])
 }
}
function readLead(d,body){
 const markets=d[2]==='YouTube'?{}:detectMarkets(d[3]+'. '+body)
 const lead=firstSentence(body)
 const saved=facts.get(d[6])?.[1]||''
 if(!saved&&lead&&lead!==d[3])leads.set(d[6],[lead])
 facts.set(d[6],[d[6],saved,markets])
}
const results=await Promise.all(sourcesList.map(async ([name,url],i)=>{
 try{
   let response=await fetch(i<4?url.replace('/latest','?per_page=50'):url,{signal:AbortSignal.timeout(22000),headers:{'User-Agent':'KI-Radar-Feed/1.0'}})
   if(i>=11&&!response.ok)response=await fetch(url.replace('/feeds/','/xml/feeds/'),{signal:AbortSignal.timeout(12000)})
   if(!response.ok)throw Error('HTTP '+response.status)
   if(i===4){
     const parsed=parsePrices(await response.json())
     if(parsed.length<3)throw Error('No matching prices')
     prices=parsed
     lastOK[i]=now
     console.log(name,prices.length)
     return prices.length
   }
   const rows=i<4?(await response.json()).flatMap(item=>releaseRecord(item,i,readRelease)):parse(await response.text(),i,readLead)
   if(!rows.length)throw Error('No matching items')
   for(const d of rows){
     if(!safe(d)||!isArticle(d)||d[1]<firstImportDate)continue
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
await Promise.all(patches.map(async([url,repo,sha])=>{
 const choices=await patchCandidates(repo,sha)
 if(choices.length)leads.set(url,choices)
}))
const unique=new Map()
for(const d of all.values())if(!unique.has(signature(d)))unique.set(signature(d),d)
const rows=[...unique.values()].sort((a,b)=>b[1].localeCompare(a[1])||a[6].localeCompare(b[6]))
// Translate public headlines and short extracts. The isolated process cannot read the checkout or GitHub credentials.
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
const summaries=rows.filter(d=>leads.has(d[6])).sort((a,b)=>Number(a[6].includes('github.com'))-Number(b[6].includes('github.com')))
// Give each item a first pass before filling the remaining budget with alternatives.
const excerpts=[0,1,2].flatMap(i=>summaries.map(d=>leads.get(d[6])[i]).filter(Boolean))
const todo=[...new Set([...titles.filter(t=>!oldDe.has(t)),...excerpts])].slice(0,88)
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
for(const d of summaries){
 const url=d[6],choices=leads.get(url)
 if(url.startsWith('https://github.com/')){
   const text=releaseSummary(choices,oldDe)
   if(text)facts.set(url,[url,text,{}])
 }else{
   const result=oldDe.get(choices[0])
   if(result&&result!==choices[0])facts.get(url)[1]=result
 }
}
const briefs=rows.map(d=>facts.get(d[6])).filter(b=>b&&(b[1]||Object.keys(b[2]).length))
const health={tests,site:await siteCheck,links:await linksCheck,missing:results.flatMap((n,i)=>n?[]:[i])}
const benchmark=await benchmarkCheck
health.outages=health.missing.filter(n=>old.health?.missing?.includes(n))
health.warning=!health.site||health.outages.length>0||health.links?.failed>0||!benchmark||now-benchmark.ts>86400000
if(health.warning)console.warn('::warning::Review availability, repeated source failures or invalid links under Quellen & Datenstand.')
if(!health.site||health.missing.length||benchmark?.ts!==now)console.warn('::warning::Some sources need attention. See status in archive.')
console.log('Health',JSON.stringify({...health,links:health.links?.checked}),'Briefs',briefs.length)
writeFileSync(file,JSON.stringify({version:1,ts:now,lastOK,rows,prices,de,briefs,health,benchmark})+'\n')
console.log(rows.length,'items in archive')
