package UNIDAD_1.ejercicios;

import java.util.Random;
import java.util.Scanner;

public class GeneradorID {
    static void main(String[] args) {
        System.out.println("*** Generador de ID ***");
        var entrada = new Scanner(System.in);
        var aleatorio = new Random();

        System.out.print("Introduce tu Nombre: ");
        var nombre = entrada.nextLine();
        var nombreNormalizado = nombre.trim().toUpperCase().substring(0,2);

        System.out.print("Introduce tu Apellido: ");
        var apellido = entrada.nextLine();
        var apellidoNormalizado = apellido.trim().toUpperCase().substring(0,2);

        System.out.print("Año de Nacimiento (YYYY): ");
        var fechaNacimiento = entrada.nextLine();
        var fechaNormalizada = fechaNacimiento.trim().substring(2);

        var id = aleatorio.nextInt(9999)+1;
        var ideEstandarizado = String.format("%04d", id);
        var ideUnico = nombreNormalizado+apellidoNormalizado+fechaNormalizada+ideEstandarizado;

        System.out.printf("""
                %n Hola %s,
                \t Tu nuevo Ide es:
                \t %s
                """, nombre, ideUnico);


    }
}
