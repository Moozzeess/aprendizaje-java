package UNIDAD_2.Clases_Objetos.Persona;

import java.util.Scanner;

public class ObjetoPersona {
    static void main(String[] args) {
        System.out.println("Creacion de clases y objetos de Persona\n");
        var objeto1 = new Persona("Oscar", "Garcia", "correo.com",551234567);
        var objeto2 = new Persona("Moises", "Mendez", "segundocorreo@c.com",1234567890);
        var entrada = new Scanner(System.in);

        objeto1.mostrarPersona();
        objeto2.mostrarPersona();

        System.out.print("Introduce un nuevo nombre: ");
        objeto1.setNombre(entrada.nextLine());
        System.out.print("Introduce un nuevo apellido: ");
        objeto1.setApelllido(entrada.nextLine());
        System.out.print("Introduce un nuevo correo: ");
        objeto1.setEmail(entrada.nextLine());
        System.out.print("Introduce un nuevo celular: ");
        objeto1.setCelular(entrada.nextInt());
        objeto1.mostrarPersona();


    }
}
