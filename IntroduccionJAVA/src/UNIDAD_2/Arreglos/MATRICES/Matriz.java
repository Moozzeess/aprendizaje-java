package UNIDAD_2.Arreglos.MATRICES;

public class Matriz {
    static void main(String[] args) {
        System.out.println("Matrices");
         // definimos una matriz n*m
        int[][] matriz = new int[2][3];
        var matriz1 = new int[2][3];

        //modificar valores de la matriz
        matriz[0][0] =100; matriz[0][1]=200; matriz[0][2]=300;
        matriz[1][0] = 400; matriz[1][1]=500; matriz[1][2]=600;

        System.out.println("Valor 1 [0][0] = "+matriz[0][0]);
        System.out.println("Valor 2 [0][2] = "+matriz[0][2]);
        System.out.println("Valor 3 [1][1] = "+matriz[1][1]);
        System.out.println("Valor 4 [1][2] = "+matriz[1][2]);

    }
}
