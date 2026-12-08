package UNIDAD_1.Introduccion;

public class cadena {
    static void main(String[] args) {
        //Las cadenas son objetos de la clase String
        var cadena1 = "Hola";

        // new permite reservar en un espacio de memoria
        var cadena2 = new String("Mundo");

        //concatenacion de cadenas
        var cadena3 = cadena1 + " " + cadena2;

        //UNIDAD_1.Introduccion.cadena con m´pukltiples lineas o text block
        var cadena4 = """
                Este valor permite
                agregar bloques 
                de texto""";

        System.out.println("La UNIDAD_1.Introduccion.cadena 1 tiene el mensaje: " + cadena1);
        System.out.println("La UNIDAD_1.Introduccion.cadena 2 tiene el mensaje: " + cadena2);
        System.out.println("La concatenacion de cadenes es: " + cadena3);
        System.out.println("El bloque de la UNIDAD_1.Introduccion.cadena 4 tiene el valor: " + cadena4);


        //comparacion de cadenas
        System.out.println("\nComparacion de cadenas");
        var mensaje1 = "Java";
        var mensaje2 = "Java";
        //comparación de cadenad (==)
        System.out.print("mensaje 1 es igual a referencia a mensaje 2: ");
        System.out.println(mensaje1 == mensaje2);

        //comparar contenido con equals
        var mensaje3 = new String("javaa");
        System.out.print("Comprando mensaje 1 con 3: ");
        System.out.println(mensaje1.equals(mensaje3));
    }
}
