const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send(user)
})


const users = [
    {
        id:1,
        name:'Mabel',
        email: 'mabel@gmail.com'
    },
    {
        id:2,
        name:'jean',
        email: 'jean@gmail.com'
    },
    {
        id:3,
        name:'perlita',
        email: 'perlita@gmail.com'
    }
]

app.get('/users', (req,res)=>{

    res.send(users)
})

app.get('/users/:id', (req,res) =>{

    let id = req.params.id
    const usuario = users.find( u => u.id == id )
    
    usuario ? res.send(usuario) : res.send("Busca uno que exista")
}) 

app.listen(port, () => {
    //console.log(`Ejemplo de app escuchando el puerto: ${port}`)
})

let user = {
    name: 'Jean',
    edad: 25,
    email: 'paralelepipedo@gmail.com'
}

const correoOf = ( correo ) => {
    
    let separamos = correo.split('@') // aquí crea un array con 2 posiciones, antes y despues del @
    let prefijo = separamos[0].slice(0, -3) // separa todo (el principio) de los 3 ultimos caracteres
   
    let correoEnm = `${prefijo}***@${separamos[1]}`

    return correoEnm
}

console.log(correoOf(user.email))