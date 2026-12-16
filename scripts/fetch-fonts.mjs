import { mkdir, writeFile } from 'node:fs/promises'
const out = 'assets/fonts'
await mkdir(out,{recursive:true})
for (const [name,family] of [['manrope','Manrope:wght@400..700'],['instrument','Instrument+Serif:ital@0;1']]) {
  const response = await fetch(`https://fonts.googleapis.com/css2?family=${family}&display=swap`,{headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36'}})
  if (!response.ok) throw new Error(`Font CSS ${response.status}`)
  const css = await response.text()
  const faces = [...css.matchAll(/\/\* latin \*\/\s*(@font-face\s*\{[^}]+\})/g)].map(x=>x[1])
  if (!faces.length) throw new Error('No latin font faces')
  for (const face of faces) {
    const url = face.match(/url\(([^)]+)\)/)[1]
    const italic=face.includes('font-style: italic')
    const file=await fetch(url)
    if (!file.ok) throw new Error(`Font file ${file.status}`)
    await writeFile(`${out}/${name}${italic?'-italic':''}.woff2`,Buffer.from(await file.arrayBuffer()))
  }
  const license=await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${name==='instrument'?'instrumentserif':'manrope'}/OFL.txt`)
  if (!license.ok) throw new Error('Font license unavailable')
  await writeFile(`${out}/${name}-OFL.txt`,await license.text())
}
console.log('Local fonts and OFL licenses saved')
