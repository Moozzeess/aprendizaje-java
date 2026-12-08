package UNIDAD_1.operaciones;

public class ReemplazarSubcadenas {
    static void main(String[] args) {
        //reeemplazar subcadenas
        var cadena = "Hola Mundo";
        System.out.println("UNIDAD_1.Introduccion.cadena = " + cadena);

        //remplazar mundo
        var nuevaCadena = cadena.replace("Mundo"," a todos");
        System.out.println("nuevaCadena = " + nuevaCadena);

        // remplazar "mundo por Adios
        nuevaCadena = cadena.replace("Hola", "Saludos");
        System.out.println("nuevaCadena = " + nuevaCadena);



    }
}
