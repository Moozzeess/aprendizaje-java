package UNIDAD_1.ejercicios;

import javax.swing.plaf.synth.SynthOptionPaneUI;
import java.util.Scanner;

public class Salud {
    static void main(String[] args) {
        System.out.println("Aplicacion de salud y fitnes");

        var entrada = new Scanner(System.in);
        System.out.print("Introduce tu nombre: ");
        var nombre = entrada.nextLine();

        System.out.print("\n¿Cuantos pasos realizaste hoy? ");
        var pasos = Integer.parseInt(entrada.nextLine());

        final int META_PASOS_DIARIO = 10000;
        final double CALORIAS_POR_PASO = 0.04;

        var metaLograda = (pasos >= META_PASOS_DIARIO) ? "LOGRADO" : "NO LOGRADO";

        var caloriasQuemadas = pasos*CALORIAS_POR_PASO;
        System.out.printf("""
                Hola %s
                ¿Se logró la meta %s de pasos diaria? %s
                Haz quemado %s calorias el dia de hoy.
                """,nombre,META_PASOS_DIARIO,metaLograda,caloriasQuemadas);
    }
}
