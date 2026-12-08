package UNIDAD_1.ejercicios;

public class AcumuladorSuma {
    static void main(String[] args) {
        System.out.println("Ejercicio de acumulador suma WHILE");
        final var LIM_MAXIMO = 10;
        var acumuladorSuma =0;
        var incremento =1;

        while (incremento <= LIM_MAXIMO){
            // acumuladorSuma=acumuladorSuma+incremento
            System.out.print(acumuladorSuma+" + "+incremento);
            acumuladorSuma+=incremento++;
            System.out.println(" = "+ acumuladorSuma);
        }
        System.out.println("La suma de los primeros "
                + LIM_MAXIMO +" numeros es "+acumuladorSuma);

        System.out.println("\nEjercicio de acumulador suma doWHILE");

        var acumulador = 0;
        var numero=1;

        do {
            System.out.print(acumulador+" + "+numero);

            acumulador+=numero;
            numero++;

            System.out.println(" = "+ acumulador);
        } while (numero<=LIM_MAXIMO);

        System.out.println("La suma de los primeros "
                + LIM_MAXIMO +" numeros es "+acumulador);



        System.out.println("\nEjercicio de acumulador suma FOR");
        var suma =0;
        for (int i=1; i<=LIM_MAXIMO; i++){
            //suma=suma+i;
            System.out.print(suma+" + "+i);
            suma+=i;
            System.out.println(" = "+suma);
        }
        System.out.println("La suma de los primeros "
                + LIM_MAXIMO +" numeros es "+suma);


    }
}
