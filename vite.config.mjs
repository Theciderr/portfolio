import {readFile} from 'node:fs/promises'
import activity from './api/activity.js'
function endpoints(server){
  server.middlewares.use((req,res,next)=>{
    if(req.url?.split('?')[0]==='/api/activity')return activity(req,res)
    next()
  })
}
export default {
  plugins:[{
    name:'portfolio',
    configureServer(server){
      endpoints(server)
      server.middlewares.use(async(req,res,next)=>{
        if(!['/','/index.html'].includes(req.url?.split('?')[0]))return next()
        const html=(await readFile('src/shell.html','utf8'))
          .replace('<link rel="stylesheet" href="./assets/app.css">','')
          .replace('<script src="./assets/app.js" defer>', '<script type="module" src="/src/main.tsx">')
          .replace('<!--app-->','')
        res.setHeader('Content-Type','text/html')
        res.end(await server.transformIndexHtml('/',html))
      })
    },
    configurePreviewServer:endpoints
  }]
}
