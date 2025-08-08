import { pool } from "../database/connection.js";
import format from 'pg-format';

const prepareHateoas = async ( data) => {
  console.log(data)
  const results = data.map((item) => {
    return{
      link: [
        { 
          name: item.nombre,
          href: `/joyas/joya/${item.id}`
        }
      ]
    }
  }).slice(0, 4);

  const totalJoyas = data.length;
  const dataHATEOAS = {
    totalJoyas,
    results,
  };
   return dataHATEOAS;
}

const obtenerJoyas = async({ limits = 10, order_by="id_ASC", page=1 }) =>{
  try{
      const offset = Math.abs((page-1)*limits)
      const [campo, direccion] = order_by.split("_")
      let consulta = "SELECT * FROM inventario ORDER BY %s %s LIMIT %s OFFSET %s"
      const consultaFormateada = format(consulta,campo,direccion,limits,offset)
      const {rows: joyas} = await pool.query(consultaFormateada)
      return joyas
  }catch(error){
      console.log('Error al obtener joyas:', error);
      throw error;
  }

}

const obtenerJoyasPorFiltro = async({precio_max,precio_min,categoria,metal})=>{
  try{
      let filtros = []
      if(precio_max) filtros.push(`precio <= ${precio_max}`)
      if(precio_min) filtros.push(`precio > ${precio_min}`)
      if(categoria) filtros.push(`categoria = '${categoria}'`)
      if(metal) filtros.push(`metal = '${metal}'`)
  
      let consulta = "SELECT * FROM inventario"
  
      if(filtros.length > 0){
          filtros = filtros.join(" AND ")
          consulta += ` WHERE ${filtros}`
      }
      console.log(consulta)
      const { rows: joyas } = await pool.query(consulta)
      return joyas
  }catch(error){
      console.log('Error al obtener joyas por filtro:', error);
      throw error;
  }

}

export {
  obtenerJoyas, 
  obtenerJoyasPorFiltro, 
  prepareHateoas
};