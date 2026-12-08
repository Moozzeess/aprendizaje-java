package UNIDAD_1.Introduccion;

public class TiposDatos {
    static void main(String[] args) {
        //byte almacena 8 bits
        byte tipoByte = 127;
        System.out.println("tipoByte = " + tipoByte);

        // short almacena 16 bits
        short tipoShort = 32000;
        System.out.println("tipoShort = " + tipoShort);

        // int almacena 32 bits
        int tipoInt = 254486535;
        System.out.println("tipoInt = " + tipoInt);

        // long almacena 64 bits
        long tipoLong=1111111111111111111L;
        System.out.println("tipoLong = " + tipoLong);

        // Debe tener un f o F para iindicar que es flotante
        // Soporta 32 bits
        float tipoFloat = 3.1411254645F;
        System.out.println("tipoFloat = " + tipoFloat);

        // Soporta 64 bits
        double tipoDouble = 3.45646;
        System.out.println("tipoDouble = " + tipoDouble);

        //Carcateres del tipo UNICODE
        char tipoChar = 'A';
        System.out.println("tipoChar = " + tipoChar);
        tipoChar =65;
        System.out.println("tipoChar = " + tipoChar);

        boolean tipoBoolean = true;
        System.out.println("tipoBoolean = " + tipoBoolean);
        String nombre = null;
        System.out.println("nombre = " + nombre);

    }
}
