package UNIDAD_1.operaciones;

import java.util.Scanner;

public class operadorTernario {
    static void main(String[] args) {
        System.out.println("Operador ternario ");
        System.out.println("La sintaxis es: condicion ? expresion1 : expresion2");
        System.out.println("si expresion1 es verdadera, expresion2 es falsa");

        //determinar si un numero es par
        var entrada = new Scanner(System.in);
        System.out.print("\nIntroduce un número: ");
        var numero = Integer.parseInt(entrada.nextLine());
        var resultado  = (numero%2 ==0) ? "Par" : "Impar";
        System.out.printf("El número es %s", resultado);

        // es mayor de edad
        System.out.print("\n\nIntroduce tu edad: ");
        var edad = Integer.parseInt(entrada.nextLine());
        var resultado1  = (edad >18) ? "MAYOR" : "MENOR";
        System.out.printf("Eres %s de edad", resultado1);

        // mayor de dos numeros
        var resultado2 = (numero>edad) ? numero : edad;
        System.out.printf("\n\nEl numero mayor entre %s y %s es %s",numero,edad,resultado2);

        //aplicar descuento
        System.out.print("\n\nTienes membresia (true/false): ");
        var membresia = Boolean.parseBoolean(entrada.nextLine());
        var descuento = membresia ? "DESCUENTO" : "SIN DESCUENTO";
        System.out.printf("¿Aplica descuento?"+descuento);

        // evaluar condiciones anidadas
        System.out.print("\n\nIntroduce tu calificacion: ");
        var calificacion = Integer.parseInt(entrada.nextLine());
        var nota = (calificacion >= 90) ? "A":
                (calificacion >=80)  ? "B":
                        (calificacion >=70) ? "C":
                                (calificacion>=60) ? "D" : "F";
        System.out.println("La Calificacion es: "+nota);


        // determinar si es positivo, negativo o cero
         resultado  = (numero>0) ? "Positivo" : (numero==0) ? "Cero" : "Negativo";
        System.out.printf("%nEl número es %s", resultado);

    }
}
