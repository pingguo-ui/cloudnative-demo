const http = require('http');
const server = http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/plain'});
    res.end('Hello World 云原生应用实验!\n');
});
server.listen(8080,()=>{
    console.log("服务已经启动，监听8080端口");
})

