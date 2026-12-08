package UNIDAD_1.operaciones;

public class operadoresLogicos  {
    static void main(String[] args) {
        //operadores lógicos AND OR NOT

        /// OPERADOR AND
        System.out.println("\t Operador AND \'&&\'");
        boolean a = true, b = false;
        var resultado = a && b;
        System.out.printf("La comparacion entre a(%s) y b(%s) es: %s\n",a,b,resultado);
        b=true; resultado = a &&b;
        System.out.printf("La comparacion entre a(%s) y b(%s) es: %s\n\n",a,b,resultado);

        /// OPERADOR OR
        System.out.println("\t Operador OR \'||\'");
        boolean c = false, d = false;
        var resultado1 = c || d;
        System.out.printf("La comparacion entre c(%s) o d(%s) es: %s\n",c,d,resultado1);
        d=true; resultado1 = c || d;
        System.out.printf("La comparacion entre c(%s) o d(%s) es: %s\n\n",c,d,resultado1);

        /// OPERADOR NOT
        System.out.println("\t Operador NOT \'!\'");
        boolean resultado2, resultado3;
        a=true; b=false; c=true; d=false;
        resultado = !a;  resultado2=!c;
        resultado1 = !b;    resultado3=!d;

        System.out.printf("""
                El valor NOT de a(%s) es: %s
                El valor NOT de b(%s) es: %s
                El valor NOT de c(%s) es: %s
                El valor NOT de d(%s) es: %s
                """, a,resultado,b,resultado1,c,resultado2,d,resultado3);
    }
}