package UNIDAD_2.Funciones;

public class Funciones {

    static void saludarDesdeJava(String mensaje){
        System.out.println("Mensaje: "+mensaje);
    }

   public static void main(String[] args) {
        saludarDesdeJava("Hola, esde una funcion");
        saludarDesdeJava("Bye");
    }
}
