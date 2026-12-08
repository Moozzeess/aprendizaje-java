package UNIDAD_1.operaciones;

public class operadores {
    static void main(String[] args) {
        // UNIDAD_1.operaciones.operadores matematicos
        System.out.println("Operadores aritméticos");
        int num1=10, num2=5, resultado;
        resultado = num1 + num2;
        System.out.println("la suma de " +num1 + " + " + num2 + " = " +resultado);
        resultado = num1 - num2;
        System.out.println("la diferencia de " +num1 + " - " + num2 + " = " +resultado);
        resultado = num1 * num2;
        System.out.println("El producto de " +num1 + " x " + num2 + " = " +resultado);
        resultado = num1/num2;
        System.out.println("El cociente de " +num1 + " / " + num2 + " = " +resultado);
        resultado = num1%num2;
        System.out.println("El módulo de " +num1 + " % " + num2 + " = " +resultado);

        //UNIDAD_1.operaciones.operadores unarios
        System.out.println("\n\tOperadores unarios");
        int a = 5, b=-2;
        boolean c = true;
        resultado = +a;
        System.out.println("Unario positivo +a= " + resultado);
        resultado = -b;
        System.out.println("Unario negativo -b = " + resultado);
        System.out.println("Incremento/decremento");
        a=3; resultado=++a;
        System.out.println("El preincremento de a es = " + resultado);
        a=10; resultado=b++;
        System.out.println("El postincremento de a es = " + resultado);
        System.out.println("a = " + a);
        b=-2; resultado=--b;
        System.out.println("El preDECREMENTO de b es= " + resultado);
        System.out.println("b ya se decremento = " + b);
        b=-5; resultado= b--;
        System.out.println("El postDecremento de b = " + resultado);
        System.out.println("b  ya = " + b);

        System.out.println("\n \tOperadores de asignación");
        var miNumero =10;
        int miNumero2; miNumero2=15;
        System.out.println("Asiganción simple = ");
        miNumero +=5;
        System.out.println("Suma 5 y asignación += "+miNumero);
        miNumero -=5;
        System.out.println("Resta 5 y asignación -= "+miNumero);
        miNumero *=1;
        System.out.println("Multiplicación *1 y asignación *= "+miNumero);
        miNumero /=2;
        System.out.println("Division 2 y asignación /= "+miNumero);
        miNumero %=1;
        System.out.println("Módulo 1 y asiganción %= "+miNumero);

        System.out.println("\n\t Operadores de Comparacion (TRUE-FALSE)");
        a =1; b= 5;
        var comparacion = (a==b);
        System.out.printf("comparacion igual: %s = %s = %s",a,b,comparacion);

        comparacion = (a!=b);
        System.out.printf("\ncomparacion diferente: %s != %s = %s",a,b,comparacion);

        comparacion = (a>b);
        System.out.printf("\ncomparacion mayor que: %s > %s = %s",a,b,comparacion);

        comparacion = (a<b);
        System.out.printf("\ncomparacion menor que: %s < %s = %s",a,b,comparacion);

        comparacion = (a>=b);
        System.out.printf("\ncomparacion mayor o igual que: %s >= %s = %s",a,b,comparacion);

        comparacion = (a<=b);
        System.out.printf("\ncomparacion menor o igual que: %s <= %s = %s",a,b,comparacion);
    }
}
