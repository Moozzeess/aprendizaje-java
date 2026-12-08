package UNIDAD_3;

public class ForEach {
    static void main(String[] args) {
        int edades[]={1,2,4,8,9};

        for(int edad : edades){
            System.out.println("edad = " + edad);
        }

        String[] nombres={"Moises","Oscar","Dulce","Ivonne","Daniel"};
        for(String nombre : nombres)
            System.out.print(nombre+" ");

        Double[] constantes = {3.1415,9.81,8.504,704.5};
        for (double numeros : constantes)
            System.out.println("numeros = " + numeros);
    }
}
