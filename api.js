import express from "express";
const PORT = 3000;
const app = express();
app.get("/",(req , res)=>{
    res.send("CI-CD Project");
})

app.listen(PORT,()=>{
    console.log(`L'url d 'ecoute est : http://127.0.0.1:${PORT}`);
    
})