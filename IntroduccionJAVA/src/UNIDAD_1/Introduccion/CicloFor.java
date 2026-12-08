package UNIDAD_1.Introduccion;

public class CicloFor {
    static void main(String[] args) {
        System.out.println("Ciclo for. Ayuda a repetir de forma especifica");
        for (int i=0; i<=10;i++){
            System.out.println("Hola mundo "+i);
        }

        System.out.println("\n Ejercicio");
        for (int contador =0; contador<5; contador++){
            System.out.print(contador+" ");
        }

        System.out.println("\n Ejercicio numero pares");
        for (int contadorPares =0; contadorPares<=20; contadorPares++){
            if (contadorPares%2==0)
                System.out.print(contadorPares+" ");
        }

        System.out.println("\n Ejercicio numero Impares");
        for (int contadorImpares =0; contadorImpares<=20; contadorImpares++){
            if (contadorImpares%2 !=0)
                System.out.print(contadorImpares+" ");
        }

    }
}
