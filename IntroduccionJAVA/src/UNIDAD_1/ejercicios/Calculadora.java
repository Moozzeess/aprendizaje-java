package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class Calculadora {
    static void main(String[] args) {
        System.out.println("Sistema de calculadora");

        var salida = false;
        var resultado = 0.0;
        var num1=0.0; var num2 =0.0;
        var entrada = new Scanner(System.in);

        while (!salida){

            System.out.printf("""
                %n Calculadora
                \t 1. Suma
                \t 2. Resta
                \t 3. Multiplicacion
                \t 4. Division
                \t 5. Modulo
                \t 6. Salir
                Opcion:\s""");

            var opcion = entrada.nextInt();
            if (opcion !=6) {
                System.out.print("\nIntroduce un numero: ");
                num1= entrada.nextDouble();
                System.out.print("Introduce un numero: ");
                num2= entrada.nextDouble();
            }

            switch (opcion){
                case 1:
                    System.out.println("Opcion suma");
                    resultado = num1 + num2;
                    System.out.println("la suma de " +num1 + " + " + num2 + " = " +resultado);
                    break;

                case 2:
                    System.out.println("Opcion Resta");
                    resultado = num1 - num2;
                    System.out.println("la resta de " +num1 + " - " + num2 + " = " +resultado);
                    break;

                case 3:
                    System.out.println("Opcion multiplicacion ");
                    resultado = num1 * num2;
                    System.out.println("El producto de " +num1 + " * " + num2 + " = " +resultado);
                    break;

                case 4:
                    System.out.println("Opcion division");
                    if(num2!=0){
                        resultado = num1 / num2;
                        System.out.println("la division de " +num1 + " / " + num2 + " = " +resultado);
                    }else {
                        System.out.println("No es posible realizar division con 0.");
                    }
                    break;

                case 5:
                    System.out.println("Opcion modulo");
                    resultado = num1 % num2;
                    System.out.println("El modulo de " +num1 + " % " + num2 + " = " +resultado);
                    break;

                case 6:
                    salida=true;
                    System.out.println("Saliendo de la calculadora.");
                    break;

                default:
                    System.out.println("Opcion invalida.");
                    break;
          }
        }
    }
}
