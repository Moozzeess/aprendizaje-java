package UNIDAD_2.Arreglos.MATRICES;

import java.util.Scanner;

public class DiagonalMatriz {
    static void main(String[] args) {
        System.out.println("Suma de diagonal Matriz");

        int filas,columnas;
        var entrada = new Scanner(System.in);

        //definir la matriz
        System.out.print("No. FILAS: ");
        filas = Integer.parseInt(entrada.nextLine());
        System.out.print("No. Columnas: ");
        columnas = Integer.parseInt(entrada.nextLine());
        var matriz = new int[filas][columnas];

        for(var renglones =0; renglones<filas; renglones++){
            for (var col=0; col<columnas;col++){
                System.out.print("Valor ["+renglones+"]["+col+"] =");
                matriz[renglones][col]=Integer.parseInt(entrada.nextLine());
            }
        }

        //suma de diagonal
        System.out.println();
        var sumaDaigonal =0;
        for(var renglones =0; renglones<filas; renglones++){
            for(var col=0; col<columnas; col++){
                if (renglones==col)
                    sumaDaigonal+=matriz[renglones][col];
            }
        }
        System.out.println("La suma diagonal de la matriz es: "+sumaDaigonal);
    }

}
