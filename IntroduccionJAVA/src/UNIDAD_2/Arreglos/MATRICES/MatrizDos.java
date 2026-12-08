package UNIDAD_2.Arreglos.MATRICES;

public class MatrizDos {
    static void main(String[] args) {
        System.out.println("Construir matriz interactiva");

        var matriz = new int [][]{
                {10,20,30},
                {20,40,60}
        };

        //Recorrido de matriz
        for(var reglon=0; reglon < matriz.length; reglon++){
            for (var col=0; col<matriz[reglon].length; col++){
                System.out.println("Valor ["+reglon+"]["+col+"] = "+matriz[reglon][col]);
            }
        }
    }
}
