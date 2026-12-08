package UNIDAD_1.Introduccion;

public class CicloWhile {
    static void main(String[] args) {
        System.out.println("Ciclo while. Sirve cuando se conoce la condici[on");
        var contadorWhile = 1;
        while (contadorWhile<=5){
            System.out.println(contadorWhile++);
        }

        System.out.println("Ejercicio para conocer numeros pares");
        var contador = 1;
                while(contador<=20){
                    if (contador%2==0) {
                        System.out.println(contador + " ");
                    }
                }
    }
}
