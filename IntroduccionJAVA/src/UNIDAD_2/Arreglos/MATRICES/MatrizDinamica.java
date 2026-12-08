package UNIDAD_2.Arreglos.MATRICES;

import java.util.Scanner;

public class MatrizDinamica {
    static void main(String[] args) {
        System.out.println("Matriz dinamica");
        int filas,columnas;
        var entrada = new Scanner(System.in);

        //definir la matriz
        System.out.print("No. FILAS: ");
        filas = Integer.parseInt(entrada.nextLine());
        System.out.print("No. Columnas: ");
        columnas = Integer.parseInt(entrada.nextLine());
        var matriz = new int[filas][columnas];

        // Solicitar valores
        for(var renglon=0; renglon<filas; renglon++){
            for (var col=0; col<columnas; col++){
                System.out.print("Valor ["+renglon+"]["+col+"] = ");
                matriz[renglon][col] = Integer.parseInt(entrada.nextLine());
            }
        }
        System.out.println("\n Matriz creada");

        // Iterar valores de matriz
        for(var renglon=0; renglon<filas; renglon++){
            for (var col=0; col<columnas; col++){
                System.out.println("Matriz ["+renglon+"]["+col+"] = "
                + matriz[renglon][col]);
            }
        }
    }
}
