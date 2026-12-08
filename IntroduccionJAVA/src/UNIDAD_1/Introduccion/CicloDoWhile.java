package UNIDAD_1.Introduccion;

public class CicloDoWhile {
    static void main(String[] args) {
        System.out.println("Ciclo DO while ");
        var i=1;
        do {
            System.out.print(i+" ");
            i++;
        }while (i<3);

        System.out.println("\nEjercicios numeros inversos");
        var contador = 10;
        do {
            System.out.print(contador-- + " ");
        }while (contador>0);

        System.out.println("\nEjercicio numeros impares");
        var contadorImpar = 0;
        do {
            if(contadorImpar %2 !=0)
             System.out.print(contadorImpar+" ");
            contadorImpar++;
        }while (contadorImpar<20);

    }
}
