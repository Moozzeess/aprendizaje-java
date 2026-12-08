package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class Biblioteca {
    static void main(String[] args) {
        System.out.println("Prestamista de libros");
        final var DISTANCA=3;
        var entrada = new Scanner(System.in);

        System.out.print("¿Tienes credencial de estudiante? (true/false) ");
        var credencial = Boolean.parseBoolean(entrada.nextLine());

        System.out.print("Introduce la distancia en KM de tu espacio a la Bibilioteca: ");
        var distancia = Integer.parseInt(entrada.nextLine());

        var prestamo = credencial || (distancia <= DISTANCA);
        System.out.println("Acceso al prestamo de libros: "+ prestamo);
    }
}
