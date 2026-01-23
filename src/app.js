import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

 
  //write your code here
  
 function generarExcusa() {
  let excusa = "";
      const sujetos = [
        "Mi perro",
        "El tráfico",
        "Mi jefe",
        "La alarma",
        "El internet",
        "Un extraterrestre"
      ];

      const acciones = [
        "se comió",
        "rompió",
        "bloqueó",
        "borró",
        "destruyó",
        "secuestró"
      ];

      const tiempos = [
        "hoy",
        "ayer",
        "ahora",
        "la semana pasada",
        "el mes pasado",
        "hace tiempo"
      ];

      const objetos = [
        "mi tarea",
        "mi coche",
        "mi teléfono",
        "el informe",
        "mi computadora",
        "mis llaves"
      ];


      const sujeto = sujetos[Math.floor(Math.random() * sujetos.length)];
      const accion = acciones[Math.floor(Math.random() * acciones.length)];
      const tiempo = tiempos[Math.floor(Math.random() * tiempos.length)];
      const objeto = objetos[Math.floor(Math.random() * objetos.length)];

      return excusa = `${sujeto} ${accion} ${tiempo} ${objeto}.`;

      
    }
    
     
     document.getElementById("excusa").textContent = generarExcusa() ;

     




 