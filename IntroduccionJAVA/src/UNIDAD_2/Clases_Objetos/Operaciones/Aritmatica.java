package UNIDAD_2.Clases_Objetos.Operaciones;

public class Aritmatica {
   public int operando1;
   public int operando2;

    //Contructor vacio
    public Aritmatica(){
        System.out.println("Ejecutando contructor...\n");
    }

    void suma() {
        var suma = operando1 + operando2;
        System.out.printf("%nLa suma de %d + %d = %d", operando1, operando2, suma);
        System.out.println();
    }

    void resta() {
        var resta = operando1 - operando2;
        System.out.printf("La resta de %d - %d = %d", operando1, operando2, resta);
        System.out.println();
    }

    public void multiplicaion() {
        var multiplicacion = operando1 * operando2;
        System.out.printf("El producto de %d * %d = %d", operando1, operando2, multiplicacion);
        System.out.println();
    }


    public void division() {
        if (operando2!=0){
            int division = (operando1 / operando2);
            System.out.printf("La division de %d / %d = %d", operando1, operando2, division);
            System.out.println();
        } else {
            System.out.println("Error. Division entre 0 no valida");
        }
    }

    public void modulo() {
        var modulo = operando1 % operando2;
        System.out.printf("El modulo de %d %% %d = %d", operando1, operando2, modulo);
        System.out.println();
    }

    public int getOperando1(){
        return this.operando1;
    }

    public void setOperando1(int operando1){
    }

    public int getOperando2(){
        return this.operando2;
    }

    public void setOperando2(int operando1){
    }
}