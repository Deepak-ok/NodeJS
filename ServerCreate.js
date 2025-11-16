const h=require('http')
// console.log(h)
h.createServer((req,res)=>{
    res.write("Weicome Node js your server is running")
    res.end()
}).listen(3000,console.log("server starts localhost:3000"))
