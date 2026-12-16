let personas = [
    {
        nombre : "juan",
        apellido : "salvo",
        edad : "42",
        dni : "21167444",
    },
    {
        nombre : "jesus",
        apellido : "nazaret",
        edad : "33",
        dni : "1",
    },
    {
        nombre : "pepe",
        apellido : "lopez",
        edad : "12",
        dni : "59123912",
    }

]



// 1) mostrarPersonas
let MostrarPersonas = () => {
    personas.forEach(p => console.log(`nombre: ${p.nombre}, apellido: ${p.apellido}, edad: ${p.edad}, dni: ${p.dni}`))
}

MostrarPersonas();

//2)

let personaAgregar = 
    {
        nombre : "pipo",
        apellido : "pupo",
        edad : "12",
        dni : "59123912",
    }

let AgregarPersona = (personaAgregar) => {
    personas.push(personaAgregar);
   MostrarPersonas();
}

AgregarPersona (personaAgregar)

//3

let BuscarPersonaDni = (dni) => {
    let PersonaDni = personas.find(alfajor => dni == alfajor.dni);
    console.log(`persona: ${personas[PersonaDni]}` )   
}

BuscarPersonaDni = ("59123912")

let BuscarPersonaNombre = (nombre) => {
    let PersonaNombre = personas.filter(pepe => nombre != pepe.nombre)
    console.log(`persona: ${personas[PersonaNombre]}`)
}

BuscarPersonaNombre = ("jesus")

let EliminarPersona = (dni) => {
    let PersonaIndex = personas.findIndex(p => dni == p.dni)
    personas.splice(PersonaIndex, 1) 
    MostrarPersonas();
}

EliminarPersona ("21167444")

let Modificar = (dni3) => {
    let PersonaIndex = personas.findIndex(p => dni3 == p.dni)
    personas[PersonaIndex].nombre = "maria"
    personas[PersonaIndex].apellido = "juana"
    personas[PersonaIndex].edad = "420"
    personas[PersonaIndex].dni = "7642069"
    MostrarPersonas();
}

Modificar ("1")






