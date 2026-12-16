import { createRequire } from 'node:module'
import { mkdir, readdir, writeFile } from 'node:fs/promises'
const requireNext = createRequire(import.meta.resolve('next/package.json'))
const sharp = requireNext('sharp')
const sources = 'assets/architecture'
const out = 'public/images/v2'
await mkdir(out,{recursive:true})
const manifest=[]
for (const file of await readdir(sources)) {
  if (!/\.(png|jpe?g|webp)$/.test(file)) continue
  const name=file.replace(/\.[^.]+$/,'')
  const input=`${sources}/${file}`
  const meta=await sharp(input).metadata()
  const variants=[]
  for (const width of [320,480,640,960,1280,1536]) {
    const result=await sharp(input).rotate().resize({width,withoutEnlargement:true}).webp({quality:82,effort:5}).toFile(`${out}/${name}-${width}.webp`)
    variants.push({requestedWidth:width,width:result.width,height:result.height,bytes:result.size})
  }
  manifest.push({name,width:meta.width,height:meta.height,variants})
}
await writeFile('docs/evidence/v2/media-manifest.json',JSON.stringify(manifest,null,2))
console.log(JSON.stringify(manifest.map(x=>({name:x.name,largest:x.variants.at(-1).bytes,mobile:x.variants[2].bytes}))))
