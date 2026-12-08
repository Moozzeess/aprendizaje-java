package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class reservacionHotel {
    static void main(String[] args) {
        System.out.println("Reservacion de HOTEL");

        var entrada = new Scanner(System.in);
        final double PRECIO_MAR = 150.50;
        final double PRECIO_NORMAL = 190.50;

        System.out.print("Introduce tu nombre: ");
        var nombre = entrada.nextLine();

        System.out.print("Dias de estancia en el hotel: ");
        var estancia = Integer.parseInt(entrada.nextLine());

        System.out.print("Vista el mar (true/false): ");
        var vistaMar = Boolean.parseBoolean(entrada.nextLine());

        System.out.println("--------------------");

        double precioFinal;

        if (vistaMar == true){
            precioFinal = estancia*PRECIO_MAR;
        } else {
            precioFinal = estancia*PRECIO_NORMAL;
        }

        System.out.printf("""
                Bienvenido %s
                ¿La habitación tiene vista al mar? %s
                El preio a pagar por tus %d días de estancia es: $%.2f
                """, nombre,vistaMar,estancia,precioFinal);
    }
}
