package UNIDAD_1.operaciones;

import java.util.Random;

public class Aleatorios {
    static void main(String[] args) {
        var  aleatorio = new Random();

        //generar un numero aleatorio entre un rango
        var numero = aleatorio.nextInt(10);
        System.out.println("numero = " + numero);

        numero = aleatorio.nextInt(10)+1;
        System.out.println("numero  entre 1 y 10 = " + numero);

        var flotante = aleatorio.nextFloat(1);
        System.out.println("flotante = " + flotante);

        //dado
        var dado = aleatorio.nextInt(6)+1;
        System.out.println("dado = " + dado);

    }
}
