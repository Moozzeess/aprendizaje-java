package UNIDAD_1.Introduccion;

public class indices {
    static void main(String[] args) {

        /*Los UNIDAD_1.Introduccion.indices de una UNIDAD_1.Introduccion.cadena nos permite interactuar con cada elemento
        * */
        var cadena1="Hola Mundo";

        // recuperar carateres
        var primerCaracter = cadena1.charAt(0);
        System.out.println("El primer caracter es: " + primerCaracter);
        var ultimoCaracter = cadena1.charAt(9);
        System.out.println("ultimoCaracter = " + ultimoCaracter);

        //inmutabilidad de cadenas
        var cadena2 = "Holaa";
        var cadena3 = cadena2;
        cadena2="Adios";
        System.out.println("cadena2 modificada= " + cadena2);
        System.out.println("cadena3 = " + cadena3);
    }
}
