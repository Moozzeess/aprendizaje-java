package UNIDAD_1.ejercicios;

import java.util.Scanner;

public class casaEspejos {
    static void main(String[] args) {
        System.out.println("Casa de los espejos\n");

        /*
        * Criterios a cumplir:
        *   1. Tener mas de 10 años
        *   2. Sin miedo a la oscuridad
        * UTLIZAR operador NOT !
        * */

        var entrada = new Scanner(System.in);

        System.out.print("Introduce tu edad: ");
        var edad = Integer.parseInt(entrada.nextLine());

        System.out.print("¿Tienes miedo a la ooscuridad? (true/false): ");
        var miedo = Boolean.parseBoolean(entrada.nextLine());
        if (edad >10){
            System.out.println("Puedes pasar a la casa de los espejos.");
        } else if (!miedo){
            System.out.println("Puedes pasar a la casa de los espejos.");
        } else {
            System.out.println("No puedes pasar a la casa de los espejos");
        }

//        if (edad >10){
//            if (!miedo) {
//                System.out.println("Puedes pasar a la casa de los espejos.");
//            }
//        }else {
//            System.out.println("No puedes pasar a la casa de los espejos");
//        }

    }
}
