package UNIDAD_2.Clases_Objetos.Operaciones;

import java.util.Scanner;

public class Operandos {
    static void main(String[] args) {
        var resultado = new Aritmatica();
        var entrada = new Scanner(System.in);

        System.out.print("Introduce un numero:");
        resultado.operando1= entrada.nextInt();
        System.out.print("Introduce un segundo numero:");
        resultado.operando2= entrada.nextInt();

        resultado.suma();
        resultado.resta();
        resultado.multiplicaion();
        resultado.division();
        resultado.modulo();

        System.out.print("\nIntroduce un nuevo numero: ");
        resultado.setOperando1(entrada.nextInt());
        System.out.print("Introduce un nuevo numero: ");
        resultado.setOperando1(entrada.nextInt());

        resultado.suma();
        resultado.resta();
        resultado.multiplicaion();
        resultado.division();
        resultado.modulo();

    }

}