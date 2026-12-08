package UNIDAD_2.Arreglos;

import java.util.Scanner;

public class CalificacionesArreglo {
    static void main(String[] args) {
        System.out.println("Calificaciones y Promedio");
        var entrada = new Scanner(System.in);
        System.out.print("Introduce la cantidad de calificaciones a ingresar: ");
        var calificaciones = Integer.parseInt(entrada.nextLine());

        var arreglo = new int[calificaciones];
        for(int i =0; i<calificaciones; i++){
            System.out.print("Introduce la calificicacion "+i+": ");
            arreglo[i] = Integer.parseInt(entrada.nextLine());
        }
        var sumaPromedio = 0;
        for (var i=0; i<calificaciones; i++)
            sumaPromedio += arreglo[i];
        double promedio= (double) sumaPromedio/calificaciones;

        System.out.println("El promedio de las calificaciones es: "+promedio);
    }
}
