import {preview} from 'vite'
import {spawn} from 'node:child_process'

const app = await preview({preview:{host:'127.0.0.1',port:5180,strictPort:false,open:false}})
try {
  const url = 'http://127.0.0.1:' + app.httpServer.address().port + '/'
  const response = await fetch(url,{signal:AbortSignal.timeout(4000)})
  if (!response.ok || !(await response.text()).includes('id="work"')) throw Error('Portfolio preview unavailable')
  console.log('Portfolio ready at ' + url + '  Keep this window open. Press Ctrl+C to stop.')
  if (process.platform === 'win32') {
    spawn('rundll32.exe',['url.dll,FileProtocolHandler',url],{windowsHide:true})
      .on('error',()=>console.log('Open ' + url + ' in your browser.'))
  }
} catch (error) {
  console.error('Local connection failed:',error.cause?.code ?? error.message)
  app.httpServer.close()
  process.exitCode=1
}
