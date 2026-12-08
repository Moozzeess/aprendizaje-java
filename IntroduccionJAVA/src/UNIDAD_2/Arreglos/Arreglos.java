package UNIDAD_2.Arreglos;

public class Arreglos {
    static void main(String[] args) {
        System.out.println("\tIntroduccion a los arreglos");
        System.out.println("\tSintaxis: tiposDato [];\n");
        // 1. DECLARAR UN ARREGLO:
        int[] enteros;
        // 2. Inicializar arreglo
        enteros = new int[3];
        // 3. Declarar e inicializar un arreglo
        var numerosPares = new int[3]; // agrear el tipo para declarar var

        // 4. Modificar valores en arreglos
        enteros[0]=1; enteros[1]=2; enteros[2]=3;
        // 5. Lectura de valores
        System.out.printf("""
                [%s, %s, %s]
                """,enteros[0],enteros[1],enteros[2]);
        numerosPares[0]=2; numerosPares[1]=4; numerosPares[2]=6;
        System.out.printf("""
                Arreglo de numeros pares: [%s, %s, %s]%n""",numerosPares[0],numerosPares[1],numerosPares[2]);

        // Sintaxis simplificada de arreglo
        System.out.println("\nArreglos inicializados directamente");
        int [] valores = {100,200,300,400,500};
        // var enteros = new int[]{100200,300,400,500};
        System.out.printf("""
                Arreglo simplificado con valores: [%s, %s, %s, %s, %s]
                """,valores[0],valores[1],valores[2],valores[3], valores[4]);

        //Interaccion de arreglos con un ciclo
        System.out.println("\nArreglos recorridos con un ciclo");
        for(var indice=0; indice<valores.length; indice++){
            System.out.println("["+valores[indice]+"]");
        }

    }
}
