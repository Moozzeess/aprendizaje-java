package UNIDAD_1.Introduccion;

import java.util.Scanner;

public class SentenciaSwitch {
    static void main(String[] args) {
        System.out.println("Sentencia switch/case");

        var entrada = new Scanner(System.in);

        System.out.println("Intoduce un número (1 al 7)");
        var dia = Integer.parseInt(entrada.nextLine());
        String nombreDia;

//        switch (dia){
//            case 1:
//                System.out.println("Es lunes");
//                break;
//            case 2:
//                System.out.println("Es martes");
//                break;
//            case 3:
//                System.out.println("Es miercoles");
//                break;
//            case 4:
//                System.out.println("Es jueves");
//                break;
//            case 5:
//                System.out.println("Es viernes");
//                break;
//            case 6:
//                System.out.println("Es sabado");
//                break;
//            case 7:
//                System.out.println("Es domingo");
//                break;
//            default:
//                System.out.println("Error, numeor fuera de rango");
//        }

        nombreDia = switch (dia){
            case 1 -> "Lunes";
            case 2 -> "Martes";
            case 3 -> "Miercoles";
            case 4 -> "Jueves";
            case 5 -> "VIernes";
            case 6 -> "Sabado";
            case 7 -> "Domingo";
            default -> "Dia inv[alido";
        };
        System.out.println(nombreDia);

    }
}
