const middleware = (req, res, next) => {
  try {
    const query = req.query
    const url = req.url
    
    console.log(
      `Hoy ${new Date()} 
      se ha recibido una consulta de la ruta ${url}
      con datos de query ${JSON.stringify(query)}`,   
    )
    next()
  } catch (error) {
    console.log(error)
  }
};


export { middleware };