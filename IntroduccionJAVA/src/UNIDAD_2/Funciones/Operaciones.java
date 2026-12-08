package UNIDAD_2.Funciones;

 public class Operaciones {

     static int suma(int a, int b) {
         var resultado = a + b;
         return resultado;
     }

     static int resta(int a, int b) {
         var resultado = a - b;
         return resultado;
     }

     static int mult(int a, int b) {
         var resultado = a * b;
         return resultado;
     }

     static int division(int a, int b) {
         if (b !=0){
            var resultado = a / b;
         } else {
             System.out.println("Divison /0 no es valida");
         }
         return a;
     }

    static void main(String[] args) {
        int arg1=3,arg2=5;
        var resultadoFuncion=suma(arg1,arg2);
        System.out.println("La suma de "+arg1+"+"+arg2+ " es: "+resultadoFuncion);
        System.out.println("La resta de "+arg1+"-"+arg2+ " es: "+(resultadoFuncion=resta(arg1,arg2)));
        System.out.println("La multiplicacion de "+arg1+"*"+arg2+ " es: "+(resultadoFuncion=mult(arg1,arg2)));
        System.out.println("La division de "+arg1+"/"+arg2+ " es: "+(resultadoFuncion=division(arg1,arg2)));
    }
}
