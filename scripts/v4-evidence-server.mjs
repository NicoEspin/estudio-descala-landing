import {createServer} from 'node:http'
import {readFile,stat} from 'node:fs/promises'
import path from 'node:path'
const root=path.resolve('evidence')
createServer(async(req,res)=>{try{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!file.startsWith(root+path.sep))throw Error();const info=await stat(file);if(!info.isFile())throw Error();const types={'.html':'text/html','.jpg':'image/jpeg','.webm':'video/webm','.json':'application/json'};res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');res.end(await readFile(file))}catch{res.writeHead(404);res.end('Not found')}}).listen(3002,'127.0.0.1',()=>console.log('Evidence http://localhost:3002/v4/comparison.html'))
