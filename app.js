const http = require('http');
const server = http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/plain'});
    res.end('Hello World！这是更新后的 v2 版本！\n');
});
server.listen(8080,()=>{
    console.log("服务已经启动，监听8080端口");
})
