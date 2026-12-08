package UNIDAD_1.Introduccion;

public class caracteresEspeciales {
    static void main(String[] args) {
        /*
        carateres especiales
            \n salto de linea
            \t tabulacion
            \' Comilla simple
            \" Comilla doble
            \\ Diagonal inversa
        */

        System.out.println("\n\t Generador de correos\t");

        var Nombre = "Ubaldo Acosta Soto";
        System.out.println("Nombre = " + Nombre);

        var Empresa = "GlobalMentoring";
        System.out.println("Empresa = " + Empresa.strip() );

        var Dominio = "com.mx";
        System.out.println("Dominio = " + Dominio);

        var Nombre2=Nombre.replace(' ','.');
        Nombre2=Nombre2.toLowerCase();
        var correoNormalizado = "@"+Empresa.toLowerCase();
        System.out.println("Nombre2 = " + Nombre2);
        System.out.println("correoNormalizado = " + correoNormalizado);

        var email = "";
        email=String.join(".",Nombre2,correoNormalizado,Dominio);
        System.out.println("email = " + email);

    }
}
