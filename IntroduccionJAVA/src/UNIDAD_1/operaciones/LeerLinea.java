package UNIDAD_1.operaciones;

import java.util.Scanner;

public class LeerLinea {
    static void main(String[] args) {
        var entrada = new Scanner(System.in);
//       System.out.print("Introduce tu nombre: ");
//       var nombre = entrada.nextLine();
//       System.out.println("nombre = " + nombre);

        System.out.println("\nLeer tipos de dato");
        System.out.print("Introduce tu edad: ");
        var edad = entrada.nextInt();
        System.out.println("edad = " + edad);
        System.out.print("Introduce tu altura: ");
        var altura = entrada.nextDouble();
        System.out.println("altura = " + altura);

//        System.out.println("Proporciona un valor flotante: ");
//        var flotante = Float.parseFloat(entrada.nextLine());
//        System.out.println("flotante = " + flotante);
    }
}