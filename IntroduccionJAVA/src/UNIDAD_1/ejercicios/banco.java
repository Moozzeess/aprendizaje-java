package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class banco {
    static void main(String[] args) {
        System.out.println("Sistema bancario\n");
        var entrada = new Scanner(System.in);

        System.out.printf("""
                %n Sistema bancario 17/07/2026
                \t saldo $1,000 USD
                \t adedudos: 0
                %n
                """);

        System.out.print("Salir (true/false): ");
        var salida = Boolean.parseBoolean(entrada.nextLine());

        //aplicando lógica inversa
        if (!salida){
            System.out.println("Banco activo");
        } else {
            System.out.println("Saliendo del sistema");
        }
    }

}
