import f from'fs'
let n=f.readdirSync('/input')[0];f.writeFileSync('/output/'+n.slice(0,-2)+'out',(''+f.readFileSync('/input/'+n)).slice(0,-1).split('\n').map((r,i)=>r.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))+'\0'+(i+1e4)+r).sort().map(x=>x.replace(/.*\0...../,'')).join('\n')+'\n')
