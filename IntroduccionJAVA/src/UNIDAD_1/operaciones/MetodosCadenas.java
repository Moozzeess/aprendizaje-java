package UNIDAD_1.operaciones;

public class MetodosCadenas {
    static void main(String[] args) {
        //Metodo de cadenas
        var cadena1="hola mundo";

        //longitud de una UNIDAD_1.Introduccion.cadena
        var longitud = cadena1.length();
        System.out.println("La longitud de " +cadena1 +" es: " + longitud);

        //Remplazar caracteres
        var nuevaCadena = cadena1.replace('o','a');
        System.out.println("La UNIDAD_1.Introduccion.cadena modificada es:  = " + nuevaCadena);

        //convertir a mayusculas
        var mayusculas = cadena1.toUpperCase();
        System.out.println(mayusculas);

        //convertir en minusculas
        System.out.println(cadena1.toLowerCase());

        // Eliminar espacios al inicio y al final
        var cadena2 = "   Oscar ";
        System.out.println("cadena2 con espacios= " + cadena2);
        System.out.println("cadena2 sin espacios = " + cadena2.trim());

        //Subcadenas
        System.out.println("\n\nSubcadenas \n");
        var subcadena1 = cadena1.substring(0,4);
        System.out.println("subcadena1 = " + subcadena1);
        var subcadena2= cadena1.substring(5,9);
        System.out.println("subcasdena2 = "+subcadena2);

        //buscar subcadenas indexof devuelve el indice de la preimera aparicion de la subcadena
        var indice1 = cadena1.indexOf("hola");
        System.out.println("indice1 = " + indice1);
        var indice2 = cadena1.lastIndexOf("mundo");
        System.out.println("indice2 = " + indice2);
        var indice3 = cadena1.indexOf("Java");
        System.out.println("indice3 = " + indice3);
    }
}
