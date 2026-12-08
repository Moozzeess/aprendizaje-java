package UNIDAD_2.Funciones;

public class Recursividad {
    //Imprimir 1 al 5 una funcion recursiva
    //funcion recursiva
    static void funcionRecursiva(int numero){
        if (numero==1)
            System.out.print(numero+" ");
        else {
            //caso recursivo
            funcionRecursiva(numero-1);
            System.out.print(numero+" ");
        }
    }

    static void main(String[] args) {
        funcionRecursiva(5);
    }
}
