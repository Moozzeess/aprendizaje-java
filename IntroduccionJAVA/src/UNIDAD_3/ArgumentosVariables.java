package UNIDAD_3;

public class ArgumentosVariables {
    static void main(String[] args) {
        imprimirNumeros(1,2); //argumentos variables
        variosParametros("Moises",45,2);
        
    }

    private static void variosParametros(String nombre, int... numeros) {
        System.out.println();
        imprimirNumeros(numeros);
    }

    private static void imprimirNumeros(int... numeros) {
        for(int i=0; i<numeros.length; i++)
            System.out.println(numeros[i]+" ");
    }
}
