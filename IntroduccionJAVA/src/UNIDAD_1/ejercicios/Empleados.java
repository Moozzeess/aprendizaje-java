package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class Empleados {
    public static void main(String[] args) {
        var entrada = new Scanner(System.in);

        System.out.print("Nombre del empleado:");
        var Nombre = entrada.nextLine();

        System.out.print("  Edad del empleado: ");
        var edad = Integer.parseInt(entrada.nextLine());

        System.out.print("Salario empleado: ");
        var salario = Double.parseDouble(entrada.nextLine());

        System.out.print("¿Es jefe?");
        var cargo = Boolean.parseBoolean(entrada.nextLine());

        System.out.println("Nombre  \t" + Nombre);
        System.out.println("edad  \t\t" + edad);
        System.out.println("salario  \t" + salario);
        System.out.println("cargo  \t" + cargo);
    }
}