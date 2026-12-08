package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class Receta {
    static void main(String[] args) {
        System.out.println("Recetas de cocina  \t");
        var entrada = new Scanner(System.in);

        System.out.print("Ingresa el nombre de la receta: ");
        var nombreReceta = entrada.nextLine();

        System.out.print("Ingredientes: ");
        var ingredientes = entrada.nextLine();

        System.out.print("Tiempo de preparación: ");
        var tiempo = Integer.parseInt(entrada.nextLine());

        System.out.print("Dificultad de receta (Fácil, Medio, Difícil): ");
        var dificultad = entrada.nextLine();

        System.out.println("\tUNIDAD_1.ejercicios.Receta de cocina");
        System.out.println("nombreReceta: " + nombreReceta);
        System.out.println("ingredientes: " + ingredientes);
        System.out.println("tiempo:  " + tiempo);
        System.out.println("dificultad: " + dificultad);
    }
}
