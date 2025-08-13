const myPlayList = [
    {
        titulo: "Generando link de pago con API de mercado pago",
        url: "https://www.youtube.com/watch?v=yIRWzNIacJc",
        resumen: "En este video se va a generar un link de pago mediante la API de mercado pago, priemra parte",
        tags: ["JavaScript", "Arrays", "Programacion", "Apx", "API"],
        visto: true,
        dificultad: 3
    },

    {
        titulo: "Mi primer linea de codigo",
        url: "https://www.youtube.com/watch?v=IC4c_XOCDGw",
        resumen: "Este video explica sobre el nivel cero de la academia de apx school, esta buenisimo",
        tags: ["JavaScript", "Arrays", "Programacion", "Apx", "API"],
        visto: true,
        dificultad: 1
    },

      {
        titulo: "¿Que es un string?",
        url: "https://www.youtube.com/watch?v=lC9YaFXSAg0",
        resumen: "Este video explica todo lo relacionado al tipo de datos string",
        tags: ["JavaScript", "Arrays", "Programacion", "Apx", "API"],
        visto: false,
        dificultad: 1
    }
]


console.log("Cantidad de videos:", myPlayList.length)

console.log("Info del primer video - Titulo:", myPlayList[0].titulo);
console.log("Info del primer video - Url:", myPlayList[0].url);
console.log("Info del primer video - Resumen:", myPlayList[0].resumen);
console.log("Info del primer video - Dificultad:", myPlayList[0].dificultad);

const ultimoVideo = myPlayList[2]

console.log("Ultimo video - Titulo:", ultimoVideo.titulo);
console.log("Ultimo video - Url:", ultimoVideo.url);
console.log("Ultimo video - Resumen:", ultimoVideo.resumen);
console.log("Ultimo video - Dificultad:", ultimoVideo.dificultad)