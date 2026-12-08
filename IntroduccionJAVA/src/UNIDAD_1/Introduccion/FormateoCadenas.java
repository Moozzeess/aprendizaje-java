package UNIDAD_1.Introduccion;

import java.util.Scanner;

public class FormateoCadenas {
    static void main(String[] args) {
        var entrada = new Scanner(System.in);

        System.out.print("Nombre: ");
        var nombre = entrada.nextLine();
        var edad = 22;
        var salario = 2100.50;

        var mensaje = String.format("Nombre: %s, Edad: %d, salario: %.2f", nombre,edad, salario);
        System.out.println(mensaje);

        //farmatear bloques de texto

        mensaje = """
                %n Detalle Persona:  \s
                tNommbre: %s
               """.formatted(nombre);
        System.out.print (mensaje);


        System.out.printf("""
                \t Edad: %s
                \t Nombre: %s
                """, edad, nombre);
    }
}
