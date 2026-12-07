const express = require("express");
const cors = require("cors");
const { randomUUID } = require("crypto");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors(process.env.FRONTEND_URL ? { origin: process.env.FRONTEND_URL } : { origin: "*" }));
app.use(express.json());

// Armazenamento em memória: didático e temporário.
let tasks = [
 { id: randomUUID(), title: "Conhecer Front-end e Back-end", description: "Entender as responsabilidades de cada camada.", completed: true },
 { id: randomUUID(), title: "Publicar a API", description: "Disponibilizar o servidor Node.js.", completed: false }
];
app.get("/", (req,res)=>res.json({message:"API Gerenciador de Tarefas",health:"/health",tasks:"/api/tasks"}));
app.get("/health",(req,res)=>res.json({status:"ok",service:"aula-fullstack-api",timestamp:new Date().toISOString()}));
app.get("/api/tasks",(req,res)=>res.json(tasks));
app.post("/api/tasks",(req,res)=>{
 const title=String(req.body.title||"").trim();
 const description=String(req.body.description||"").trim();
 if(!title) return res.status(400).json({error:"Informe o título da tarefa."});
 const task={id:randomUUID(),title,description,completed:false}; tasks.unshift(task); res.status(201).json(task);
});
app.put("/api/tasks/:id",(req,res)=>{
 const task=tasks.find(t=>t.id===req.params.id);
 if(!task) return res.status(404).json({error:"Tarefa não encontrada."});
 if(typeof req.body.title==="string"){const title=req.body.title.trim();if(!title)return res.status(400).json({error:"O título não pode ficar vazio."});task.title=title;}
 if(typeof req.body.description==="string")task.description=req.body.description.trim();
 if(typeof req.body.completed==="boolean")task.completed=req.body.completed;
 res.json(task);
});
app.delete("/api/tasks/:id",(req,res)=>{
 const i=tasks.findIndex(t=>t.id===req.params.id);
 if(i<0)return res.status(404).json({error:"Tarefa não encontrada."});
 const [removed]=tasks.splice(i,1);res.json({message:"Tarefa removida.",task:removed});
});
app.use((req,res)=>res.status(404).json({error:"Rota não encontrada."}));
app.listen(PORT,"0.0.0.0",()=>console.log(`API ouvindo na porta ${PORT}`));
