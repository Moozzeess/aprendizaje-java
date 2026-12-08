package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class Positivos {
    static void main(String[] args) {
        System.out.println("Sistema para validar números positivos");

        var entrada = new Scanner(System.in);
        System.out.print("Introduce un número: ");
        var numero1 = Integer.parseInt(entrada.nextLine());

        if(numero1>0){
            System.out.printf("El numero %s es positivo", numero1);
        } else if (numero1==0){
            System.out.println("Es cero");
        }
            else {
            System.out.printf("El numero %s es negativo", numero1);
        }


    }
}
