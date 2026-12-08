package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class CajeroAutomatico {
    static void main(String[] args) {
        System.out.println("Cajero Automatico");
        var entrada = new Scanner(System.in);
        var salida = false;
        var saldoFinal = 1000.0;

        while (!salida){
            System.out.printf("""
                %n Sistema bancario
                \t 1. Consultar
                \t 2. Retirar
                \t 3. Depositar
                \t 4. Salir
                Opcion:\s""");
            var opcion = entrada.nextInt();

            switch (opcion){
                case 1:
                    System.out.println("Opcion 1. Consultar saldo de la cuenta");
                    System.out.printf("El saldo de tu cuenta es de: %.2f \n",saldoFinal);
                    break;

                case 2:
                    System.out.println("Opcion 2 Retiro de la cuenta. Saldo actual: "+saldoFinal);
                    System.out.print("Introduce la cantidad: ");
                    var retiro = entrada.nextDouble();
                    if (retiro<=saldoFinal){
                        saldoFinal-=retiro;
                        System.out.println("Se ha retirado de la cuenta $"+retiro);
                        System.out.println("El saldo actual de la cuenta es de: $"+saldoFinal);
                    } else {
                        System.out.println("No se puede retirar mas del saldo actual. Intentalo de nuevo");
                    }
                    break;

                case 3:
                    System.out.println("Opcion 3. Depositar a la cuenta");
                    System.out.print("Introduce la cantidad: ");
                    var deposito = entrada.nextDouble();
                    saldoFinal+=deposito;
                    System.out.println("Se ha retirado de la cuenta $"+deposito);
                    System.out.println("El saldo actual de la cuenta es de: $"+saldoFinal);
                    break;

                case 4:
                    salida=true;
                    System.out.println("Saliendo del banco.");
                    break;

                default:
                    System.out.println("Opcion incorrecta.");
            }


        }


    }
}