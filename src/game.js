const $ = id => document.getElementById(id)
const zh = document.documentElement.lang.startsWith('zh')
const t = (e,c) => zh ? c : e
const asset = name => typeof images === 'undefined' ? 'assets/images/'+name : images[name]
const book = new DOMParser().parseFromString(textNodesXml,'application/xml')
const scenes = new Map(Array.from(book.querySelectorAll('textNode'), n => [Number(n.id || n.getAttribute('id')),n]))
const flags = new Set()
const notes = []
const title = id => {
    const groups = [
        [[1,2,4],'The letter','匿名信'],
        [[3,13,14,22,26,27,77,78],'The old villa','老别墅'],
        [[6,7,8,9,10,11,12,15,16,18,19,24],'A visit to Benjamin','拜访本杰明'],
        [[31,32,41,42,47,69,79],'The accounts','阁楼里的账本'],
        [[28,29,35,37,38,39,40,44,50,51,52,53,61,62],'Below the stairs','地下室'],
        [[70,71,72,73,84],'The missing minutes','消失的时间'],
        [[80,81,82,83],'The alibi','不在场证明'],
        [[48,54,56,57,74,75],'Edward','爱德华的条件'],
        [[65],'The second envelope','第二封信'],
        [[66],'An open question','悬而未决'],
        [[85],'The whole picture','完整的照片'],
        [[5,46,55],'After the fire','余烬'],
        [[76],'On the record','录音为证']
    ]
    const g = groups.find(a => a[0].includes(id))
    return g ? t(g[1],g[2]) : t('A dead end','走入绝境')
}
let current = 0
const dialog = $('modal')
document.body.style.setProperty('--villa','url("'+asset('villa.png')+'")')
function reading(on){
    $('cover').hidden = on
    for(const id of ['game','journal','home']) $(id).hidden = !on
    document.body.classList.toggle('reading',on)
    window.scrollTo(0,0)
}
function show(id){
    current = id
    const n = scenes.get(id)
    const options = Array.from(n.querySelectorAll('option')).filter(o => {
        const r = o.querySelector('requiredState')
        return !r || Array.from(r.children).every(k => flags.has(k.tagName) === (k.textContent === 'true'))
    })
    const end = options.every(o => Number(o.getAttribute('nextText')) < 0)
    $('marker').textContent = end ? t('CASE ENDING','结局') : t('CASE 01    /    ENTRY ','案卷 01　/　记录 ')+String(notes.length+1).padStart(2,'0')
    $('heading').textContent = title(id)
    $('story').textContent = n.querySelector('text').textContent
    const img = asset(n.querySelector('img')?.textContent || 'envelope.png')
    $('picture').src = img
    $('picture').alt = title(id)
    $('inspect').style.setProperty('--still','url("'+img+'")')
    $('choices').replaceChildren()
    for(const o of options){
        const b = document.createElement('button')
        b.textContent = o.querySelector('text').textContent
        b.onclick = () => {
            $('click').currentTime = 0
            $('click').play().catch(()=>{})
            const next = Number(o.getAttribute('nextText'))
            if(next<0) return restart()
            notes.push([$('story').textContent,b.textContent])
            for(const k of o.querySelectorAll('setState > *')){
                if(k.textContent === 'true') flags.add(k.tagName)
                else flags.delete(k.tagName)
            }
            show(next)
        }
        $('choices').append(b)
    }
    $('story').focus({preventScroll:true})
    window.scrollTo(0,0)
}
function restart(){
    flags.clear()
    notes.length=0
    reading(true)
    show(1)
}
$('start').onclick = () => current ? (reading(true),$('story').focus({preventScroll:true})) : restart()
$('home').onclick = () => {
    reading(false)
    $('start').textContent=t('Resume','继续调查')
    $('reset').hidden=false
    $('start').focus({preventScroll:true})
}
$('reset').onclick = () => {
    if(confirm(t('Discard the current investigation and start over?','清除本轮调查记录并重新开始？'))) restart()
}
function openPanel(zoom){
    dialog.classList.toggle('zoom',zoom)
    $('caption').textContent=zoom?title(current):t('Detective’s notes','侦探手记')
    $('content').replaceChildren()
    if(zoom){
        const img=$('picture').cloneNode()
        img.removeAttribute('id')
        $('content').append(img)
    }else{
        for(const [body,choice] of [...notes,[$('story').textContent,null]].reverse()){
            const p=document.createElement('p')
            p.textContent=body
            const small=document.createElement('small')
            small.textContent=choice?'↳ '+choice:t('Current entry','当前记录')
            $('content').append(p,small)
        }
    }
    dialog.showModal()
    dialog.scrollTop=0
}
$('journal').onclick=()=>openPanel(false)
$('inspect').onclick=()=>openPanel(true)
$('close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog || e.target.tagName==='IMG') dialog.close()}
const music=$('bg')
music.volume=.36
function updateMusic(){
    $('music').setAttribute('aria-pressed',String(!music.paused))
    $('music').querySelector('span').textContent=music.paused?t('Play music','播放音乐'):t('Pause music','暂停音乐')
}
music.onplay=music.onpause=updateMusic
updateMusic()
$('music').onclick=()=>music.paused?music.play().catch(updateMusic):music.pause()
document.addEventListener('keydown',e=>{
    if(e.repeat || e.altKey || e.ctrlKey || e.metaKey || dialog.open || $('game').hidden)return
    if(/^[1-9]$/.test(e.key)) $('choices').children[Number(e.key)-1]?.click()
})
