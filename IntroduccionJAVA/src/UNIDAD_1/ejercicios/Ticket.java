package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class Ticket {
    static void main(String[] args) {
        System.out.println("\tGenerador de tickets");

        var entrada = new Scanner(System.in);
        double precio1, precio2, precio3, suma, total, impuesto;
        final var IMPUESTO =0.16;
        final var DESCUENTO_PRECIO=1200;


        System.out.print("¿cuentas con mebresia? (true/false) ");
        var membresia = Boolean.parseBoolean(entrada.nextLine());

        System.out.print("Introduce el precio del producto 1: ");
        precio1 = entrada.nextDouble();

        System.out.print("Introduce el precio del producto 2: ");
        precio2 = entrada.nextDouble();

        System.out.print("Introduce el precio del producto 3: ");
        precio3 = entrada.nextDouble();

        suma = precio1+precio2+precio3;
        impuesto=suma*IMPUESTO;
        total = impuesto+suma;

        System.out.printf("\n\tSubtotal: $%.2f",suma);
        System.out.printf("\n\tIVA: $%.2f", impuesto);
        System.out.printf("\n\tTotal: $%.2f\n",total);

        var descuento = total*0.05;
        if(total >= DESCUENTO_PRECIO && membresia==true){
            System.out.println("\n\nSe ha aplicado un descuento del 5%");
            total=total-descuento;
            System.out.printf("\tTotal a pagar: $%.2f\n",total);
        }

    }
}
