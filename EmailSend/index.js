
// Email:- sender, password   receiver , 
// Subject 
// Text

const http=require("http");
const nodemailer=require("nodemailer");
const PORT= 5000;
const server=http.createServer((req,res)=>{
    if(req.url==='/send'){
        let sender=nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:"sender@gmail.com",
                pass:""
            }
        })
        const mailContent={
            from:"sender@gmail.com",
            to:"<recieve@gmail.com",
            subject:"This is mail from NodeMailer",
            text:"Hi This side Ved Prakash from NodeJs",
            html:  `<html>
                <head><title>this is html page</title></head>
                <body>
                <h1>Welcome to html page from node mailer</h1>
                </body>
            </html>`,
        }
        sender.sendMail(mailContent,(err,info)=>{
            if(err){
                res.writeHead(500,{"content-type":"text/plain"})
                res.end("Error send email")
            }
            else{
                res.writeHead(200,{"content-type":"text/plain"})
                res.end("Email Send Successfully:" + info.response)
            }
        })
    }
    else{
        res.end("Hello")
    }
})
server.listen(PORT,()=>console.log(`Server is runing on http://localhost:${PORT}`))

