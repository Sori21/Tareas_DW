const express= require ('express')
const app = express()
const port=3000
const fs =require('fs')

app.listen(port, ()=>{
    console.log('Bienvenido a la API de clientes, puerto: '+ port)
})

app.get ('/creditos', (req, res)=>{
    const contenido= fs.readFileSync('clientes.json');
    const data=JSON.parse(contenido);
    res.send(data);
})

app.get ('/creditos/:importe', (req, res)=>{
    const {importe}= req.params;
    const contenido= fs.readFileSync('clientes.json');
    const data=JSON.parse(contenido);
    const encontrado=data.filter((art)=>art.credito > importe);
    if(!encontrado){
        res.status(404).json({mensaje:'Importe no encontrado'})
    }else{
        res.send(encontrado);
    }
})
app.get ('/creditos-cliente/:id', (req, res)=>{
    const {id}= req.params;
    const contenido= fs.readFileSync('clientes.json');
    const data=JSON.parse(contenido);
    const encontrado=data.find((art)=>art.id == id);
    if(!encontrado){
        res.status(404).json({mensaje:'Cliente no encontrado'})
    }else{
        res.send(encontrado);
    }
})