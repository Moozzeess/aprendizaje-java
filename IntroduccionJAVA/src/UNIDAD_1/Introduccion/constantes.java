package UNIDAD_1.Introduccion;

public class constantes {
    static void main(String args[]){

        //lAS CONSTANTES SE DEFINEN CON MAYUSCULAS Y CON final AL INICIO

        final long nombreConstante = 1;
        final int DIAZ_EN_SEMANA =7;
        final double PI = 3.14159;
        final var MENSAJE ="HOLA JAVA";

        System.out.println("UNIDAD_1.Introduccion.constantes en javs");
        System.out.println("PI = " + PI);
        System.out.println("nombreConstante = " + nombreConstante);
        System.out.println("La semana tiene  = " + DIAZ_EN_SEMANA + "dias");
        System.out.println("Math.PI"+Math.PI);
        System.out.println("El mensaje es: " +MENSAJE);


        System.out.println("Sistema de reserva de hoteles");
        final String nombreCliente = "Juan";
        var estancia = 2;
        final double tarifa = 1500.00;
        final boolean disponibilidad = true;

        System.out.println("Nombre Cliente = " + nombreCliente);
        System.out.println("Días de estancia:  = " + estancia);
        System.out.println("La tarifa por noche es: = " + tarifa);
        System.out.println("La ahabitación esta disponible = " + disponibilidad);


        System.out.println("Nueva Estancia");
        estancia = 5;
        System.out.println("estancia = " + estancia);


    }
}
