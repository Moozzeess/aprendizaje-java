package UNIDAD_1.ejercicios;

import java.util.Random;
import java.util.Scanner;

public class NumeroRandom {
    static void main(String[] args) {
        System.out.println("Juego de adivinanzas. Intentos 4");
        var entrada = new Scanner(System.in);
        var aleatorio = new Random();

        System.out.println("Generando número magico...");
        var numeroSecreto = aleatorio.nextInt(20);

        for (int intentos = 0; intentos <= 4; intentos++) {
            System.out.println("\nIntento " + (intentos + 1));
            System.out.print("Introduce un numero entre 0 y 20: ");
            var miNumero = entrada.nextInt();

            if (miNumero <= 20) {
                if (numeroSecreto == miNumero) {
                    System.out.println("¡Adivinaste! Buen Intento");
                    System.out.println("Numero de intentos realizados: " + intentos);
                } else {
                    System.out.println("\nNumero incorrecto. Vuelve a intentarlo");
                    if (miNumero > numeroSecreto) {
                        System.out.println("El numero ingresado es MAYOR al numero magico");
                    } else
                        System.out.println("El numero ingresado es MENOR al numero magico");

                    if (intentos >= 4) {
                        System.out.println("\nHas superado el numero de intentos disponibles. Suerte para la proxima");
                        System.out.println("El numero es " + numeroSecreto);
                        return;
                    }
                }
            } else
                System.out.println("Numero fuera de rango");
        }
    }
}