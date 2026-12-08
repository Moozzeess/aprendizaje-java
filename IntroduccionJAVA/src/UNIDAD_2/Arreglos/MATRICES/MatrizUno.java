package UNIDAD_2.Arreglos.MATRICES;

public class MatrizUno {
    static void main(String[] args) {
        System.out.println("Construir matriz interactiva");
        final var COLUMNAS=3; final var FILAS=2;

        var matriz = new int [FILAS][COLUMNAS];
        matriz[0][0] =100; matriz[0][1]=200; matriz[0][2]=300;
        matriz[1][0] = 400; matriz[1][1]=500; matriz[1][2]=600;

        //Recorrido de matriz
        for(var reglon=0; reglon < FILAS; reglon++){
            for (var col=0; col<COLUMNAS; col++){
                System.out.println("Valor ["+reglon+"]["+col+"] = "+matriz[reglon][col]);
            }
        }

    }
}
