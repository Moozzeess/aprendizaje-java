package UNIDAD_2.Arreglos;

import java.util.Scanner;

public class IntroducirValoresArreglo {
    static void main(String[] args) {
        System.out.println("Ejercicio para introducir valores en un arreglo\n");
        // Introducir valores en arreglo
        var entrada = new Scanner(System.in);
        System.out.print("Porporciona el tamaño del arreglo: ");
        var tamArreglo = Integer.parseInt(entrada.nextLine());

        // creamos el arreglo
        var enteros = new int[tamArreglo];
        //solicitar valores
        for(var i=0; i<tamArreglo; i++){
            System.out.print("Proporciona enteros en el indice [ "+i+" ]: ");
            enteros[i] = Integer.parseInt(entrada.nextLine());
        }

        System.out.println("\nEl arreglo es:");
        for (var i=0; i<tamArreglo; i++)
            System.out.println("enteros ["+i+"] = "+enteros[i]);

    }
}
