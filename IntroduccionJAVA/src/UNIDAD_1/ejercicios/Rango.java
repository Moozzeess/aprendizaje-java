package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class Rango {
    static void main(String[] args) {
        System.out.println("Valor en Rango con operador AND");

        final var MIN=0; final var MAX=5;

        System.out.print("Introduce un número entre 0 y 5: ");

        var entrada = new Scanner(System.in);
        var entrada1 = Integer.parseInt(entrada.nextLine());

        var estaEnRangp = entrada1>=MIN && entrada1<=MAX;

        System.out.printf("¿%s está dentro del rango (%s-%s)? %s", entrada1,MIN,MAX,estaEnRangp);

/// //////////////////////////////////////////////////////////////////////////////////////////////////

        System.out.println("\n\nValor en Rango con operador NOT");

        System.out.print("Introduce un numero: ");

        var entrada2 = Integer.parseInt(entrada.nextLine());
        var rango = entrada2 >=1 && entrada2 <=10;

        System.out.printf("¿El número %s está en rango (1-10)? %s ",entrada2,rango);
        System.out.printf("\n¿El número %s está fuera de rango? %s ",entrada2,!rango);

    }
}