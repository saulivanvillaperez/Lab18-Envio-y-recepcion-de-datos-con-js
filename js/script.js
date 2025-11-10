// declaramos la función asíncrona que se ejecutará al dar clic en el botón
async function buscarEmpleado() {

    // obtenemos el valor ingresado por el usuario en la caja de texto
    const clave = document.getElementById('clave').value.trim();

    // validamos que el campo no esté vacío
    if(!clave){
        document.getElementById('demo').textContent = "Proporciona una clave.";
        return; // Terminamos la función si no hay clave
    }

    // creamos una promesa que realizará la solicitud al servidor
    let myPromise = new Promise(function (resolve, reject){

        //creamos el objeto XMLhttpRequest para enviar y recibir datos del servidor
        let req = new XMLHttpRequest();

        //abrimos la conexión con el método POST y la URL del archivo PHP que recibirá los datos
        req.open('POST', 'https://dawcampusjalpa2025.duckdns.org/ejercicio18/api/empleado.php'); // modifica la ruta según tu conveniencia

        // Indicamos que enviaremos los datos en formato JSON
        req.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');

        // Evento que se ejecuta cuando el servidor responde
        req.onload = function () {
            // Si la respuesta del servidor tiene un código 200, significa que fue exitosa
            if (req.status >= 200 && req.status < 300){
                try{
                    // convertimos la respuesta (texto) a un objeto JSON y resolvemos la promesa
                    resolve(JSON.parse(req.responseText));
                }catch (e){
                    reject(new Error('La respuesta JSON no es válida'));
                }//fin del catch
            } else {
                reject(new Error('Error HTTP ' + req.status));
            } // fin del req.status
        } // fin de la función onload

        // Evento que se ejecuta si hay un error de red o CORS
        req.onerror = function () {
            reject(new Error('Error de red o CORS'));
        }

        //Enviamos los datos al servidor en formato JSON con la clave del empleado
        req.send(JSON.stringify({ clave: clave }));

    }); //fin de la promesa

    // Esperamos la resolución de la promesa con await 
    try {
        // Esperamos la respuesta del servidor
        const data = await myPromise;

        //Mostramos los datos obtenidos en el elemento con id="demo"
        //Si existe el campo 'nombre', mostramos toda la información del empleado
        //Si no, mostramos el mensaje devuelto por el servidor (p. ej., "Empleado no encontrado")
        //La respuesta ya viene en objeto JSON no es necesario utilizar JSON.parse
        console.log(data);

        if(data.clave === undefined){
            document.getElementById('respuesta').innerHTML = `<span style='color: red;'> ${data.mensaje} </span>`;    
        }else{
            document.getElementById('respuesta').innerHTML = `
            Clave del cliente: ${data.clave}<br>
            Nombre: ${data.nombre}<br>
            Puesto: ${data.puesto}<br>
            Salario: ${data.salario}`;
        }
    } catch (err) {
        // si ocurre un error en la conexión o en la respuesta
        document.getElementById('respuesta').innerHTML = "Error: " + err.message;
    }
}//fin de la función async