const http = require('http')
const setting = require('./config/setting')
const os = require('os')

const PORT = setting.port || 10500

const app = http.createServer((req,res)=>{
    // res.writeHead(200,{"content-type":"plane-text"})
    res.end("Hello World")
})

console.log(os.platform)
console.log(os.homedir)

const path = require('path')
const fs = require('fs')


fs.writeFileSync('temp.txt','This is first line')
dt = fs.readFileSync('temp.txt','utf-8')

console.log('--------New Data Added----------')
console.log(dt)
fs.appendFileSync('temp.txt','\n This is second line')


app.listen(PORT, ()=>{
console.log("Server Started");
console.log(`http://localhost:5000`);
})
