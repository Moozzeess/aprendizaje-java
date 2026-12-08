package UNIDAD_1.operaciones;

public class Concatenacion {
    static void main(String[] args) {
        var nombre = "Oscar";
        var apellido = "Garcia";
        var nombreCompleto = nombre + " " + apellido;
        System.out.println("nombreCompleto = " + nombreCompleto);

        // concat permite concatenar de otra forma
        var cadena1 = "Hola";
        var cadena2 = "mundo ";
        var cadena3 = cadena1.concat(" ").concat(cadena2);
        System.out.println("La UNIDAD_1.Introduccion.cadena 3 es: " + cadena3.concat(nombreCompleto));

        // StringBuilder permite concatenar como un constructor mutable
        var cosntructor = new StringBuilder();
        cosntructor.append(cadena1);
        cosntructor.append(" ");
        cosntructor.append(cadena2);
        var resultado = cosntructor.toString();
        System.out.println("resultado StringBuilder = " + resultado);

        // StringBuffer permite ejecutarse mediante hilos
        var StringBuffer = new StringBuffer();
        StringBuffer.append(nombre).append(" ").append(apellido);
        System.out.println("StringBuffer = " + StringBuffer);

        //join
        resultado = String.join(" ", cadena1,nombre,apellido);
        System.out.println("resultado join= " + resultado);
    }
}
