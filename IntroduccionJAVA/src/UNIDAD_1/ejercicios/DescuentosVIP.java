package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class DescuentosVIP {
    static void main(String[] args) {
        System.out.println("Descuentos VIP con operador OR");

        final var NO_PRODUCTOS_DESCUENTO=10;

        var entrada = new Scanner(System.in);
        System.out.print("¿Cuantos productos compraste hoy? ");

        var cantidad = Integer.parseInt(entrada.nextLine());

        System.out.print("¿cuentas con mebresia? (true/false) ");
        var membresia = Boolean.parseBoolean(entrada.nextLine());

        var descuento = cantidad >= NO_PRODUCTOS_DESCUENTO || membresia==true;
        System.out.println("Descuento:" + descuento);

    }
}
