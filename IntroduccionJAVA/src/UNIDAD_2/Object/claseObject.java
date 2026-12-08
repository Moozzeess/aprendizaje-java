package UNIDAD_2.Object;

public class claseObject {
    private static String[] args;

    static void main(String[] args) {
        System.out.println("Creacion de clases y objetos de Persona\n");

        System.out.println("Variable estática: " + PersonaObject.getContadorPersonas());

        var objeto1 = new PersonaObject("Oscar", "Garcia", "correo.com", 551234567);
        System.out.println(objeto1);
        System.out.println();

        System.out.println("Variable estática: "+ PersonaObject.getContadorPersonas());


        var objeto2 = new PersonaObject("Moises", "Mendez", "moises@cooreo.com", 551234567);
        System.out.println(objeto2);
        System.out.println();

        System.out.println("Variable estática: "+ PersonaObject.getContadorPersonas());

    }
}