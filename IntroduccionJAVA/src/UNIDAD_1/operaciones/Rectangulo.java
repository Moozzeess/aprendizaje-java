package UNIDAD_1.operaciones;

import java.util.Scanner;

public class Rectangulo {
    static void main(String[] args) {
        System.out.println("EjercicioCiclos");
        var entrada = new Scanner(System.in);
        System.out.print("Introduce el numeor de filas: ");
        var numeroFilas = entrada.nextInt();

        for (var fila =1; fila<=numeroFilas; fila++){
            var espacioBlanco = " ".repeat(numeroFilas-fila);
            var asterisco = "*".repeat(2*fila-1);
            System.out.println(espacioBlanco+asterisco);

        }

    }
}
