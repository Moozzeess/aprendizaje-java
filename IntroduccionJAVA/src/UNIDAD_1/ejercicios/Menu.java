package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class Menu {
    static void main(String[] args) {
        System.out.println("Menu usando Bucles");
        var entrada = new Scanner(System.in);
        var salida = false;

        do {
            System.out.printf("""
                    %n
                    Menu:
                    1. Suma
                    2. Resta
                    3. Salir
                    Escoje una opcion:\s
                    """);
            var opcion = entrada.nextInt();

            switch (opcion){
                case 1 -> System.out.println("Creando cuenta ...");
                case 2 -> System.out.println("Eliminar cuenta");
                case 3 -> {
                    System.out.println("Saaliendo del sistema");
                    salida =true;
                }
                default -> System.out.println("Opcion Invalida");
            }

        }while (!salida);

    }
}
