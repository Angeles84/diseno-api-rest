import express from "express";
import cors from "cors";

import { middleware } from "./middleware/middleware.js";

import "dotenv/config";

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json())
app.use(middleware) 

app.use(cors());

import { obtenerJoyas, obtenerJoyasPorFiltro, prepareHateoas } from "./models/model.js";

app.get("/joyas", async(req,res)=>{
  try{
    const joyas = await obtenerJoyas(req.query)
    const HATEOAS = await prepareHateoas(joyas)
    res.json(HATEOAS)
  }catch(error){
    console.log('Error en GET /joyas:', error);
    res.status(500).json({ error: 'Error al obtener joyas' });
  }
})

app.get("/joyas/filtros", async(req,res)=>{
  try{
    const queryStrings = req.query
    const joyas = await obtenerJoyasPorFiltro(queryStrings)    
    res.json(joyas)
  }catch(error){
    console.log('Error en GET /joyas/filtros:', error);
    res.status(500).json({ error: 'Error al obtener joyas por filtro' });
  }
})

app.listen(PORT, () => {
  console.log(`Server listening on port http://localhost:${PORT}`);
});

//Rutas que no existen, comentado porque me da error y explota
/*
app.get("*", (req, res)=>{
  res.send("Esta ruta no existe")
})
*/