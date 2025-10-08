const express = require('express')
const app = express()
const port = 3000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
    res.send(user)
})

let user = {
    name: 'Jean',
    edad: 25,
    email: 'paralelepipedo@gmail.com'
}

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

    const maskedList = users.map((user) => {
        return {
          ...user,
          email: emailMask(user.email)
        };
    });
    res.send(maskedList)
    
})

const emailMask = ( correo ) => {
    
    let separamos = correo.split('@') // aquí crea un array con 2 posiciones, antes y despues del @
    let prefijo = separamos[0].slice(0, -3) // separa todo (el principio) de los 3 ultimos caracteres
    let correoEnm = `${prefijo}***@${separamos[1]}`
    
    return correoEnm
}

// La lista enmascarada se calcula bajo demanda en la ruta GET

app.get('/users/:id', (req,res) =>{

    let id = req.params.id
    const userId = users.find( u => u.id == id )
    
    userId ? res.send(userId) : res.send(`El id: ${id} no existe, prueba del 1 al 3`)
})

app.post('/users', (req,res) =>{

    let emptyName = req.body.hasOwnProperty('name')
    let emptyEmail = req.body.hasOwnProperty('email')

    if ( !emptyName || req.body['name'].length <= 0 ) {

        res.send( "Falta el nombre" )

    }else if( !emptyEmail || req.body['email'].length <= 0 ){

        res.send( "Falta el email" )

    }

    
   

    let idAux = users.length + 1

    let newUser = {
        id: idAux,
        ...req.body
    }

    
    const emailExiste = users.filter( nuevo => nuevo.email == newUser.email )   
    
    if (emailExiste.length > 0 ) {
        
        res.send("El correo ya está registrado")
        
    }else{
        users.push(newUser)
        let mensaje = `El usuario ${newUser.name} ha sido creado correctamente`
        res.send(mensaje)
    }

})


app.listen(port, () => {
    //console.log(`Ejemplo de app escuchando el puerto: ${port}`)
})