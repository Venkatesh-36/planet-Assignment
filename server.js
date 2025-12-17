import http from 'http';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
const data = JSON.parse(
  fs.readFileSync('./data.json', 'utf-8')
);
const color = ["#419EBB","#EDA249","#6F2ED6","#D14C32","#D83A34","#CD5120","#1EC2A4","#2D68F0"];
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(express.json());
const server = http.createServer(app);
app.set('view engine','ejs');
app.use(express.static(path.join(__dirname,"public"))); //css,js,img
app.set('views',path.join(__dirname,"public","views")); //html file
app.get('/',(req,res)=>{
    res.render("index",{planetData:data[0],bColor:color[0]});
})
app.get('/mercury',(req,res)=>{
  res.render("index",{planetData:data[0],bColor:color[0]});
})
app.get('/venus',(req,res)=>{
  res.render("index",{planetData:data[1],bColor:color[1]});
})
app.get('/earth',(req,res)=>{
  res.render("index",{planetData:data[2],bColor:color[2]});
})
app.get('/mars',(req,res)=>{
  res.render("index",{planetData:data[3],bColor:color[3]});
})
app.get('/jupiter',(req,res)=>{
  res.render("index",{planetData:data[4],bColor:color[4]});
})
app.get('/saturn',(req,res)=>{
  res.render("index",{planetData:data[5],bColor:color[5]});
})
app.get('/uranus',(req,res)=>{
  res.render("index",{planetData:data[6],bColor:color[6]});
})
app.get('/neptune',(req,res)=>{
  res.render("index",{planetData:data[7],bColor:color[7]});
})
const port = 3041;
server.listen(port,()=>{
    console.log("Server running on the port ,"+port);
})