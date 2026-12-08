package UNIDAD_3;

public class ClaseAbstracta {
    static void main(String[] args) {
        FigurasGeomatricas figurasGeomatricas = new Rectangulo();
        figurasGeomatricas.dibujar();
        figurasGeomatricas.area();

        figurasGeomatricas = new Cuadrado();
        figurasGeomatricas.dibujar();
        figurasGeomatricas.area();

    }
}

// clase abstracta
//no se puede crear objetos de esta clase. NO se puede instancear
abstract class FigurasGeomatricas{
    public abstract  void dibujar();
    public abstract  void area();

}

class Rectangulo extends FigurasGeomatricas{
    public void dibujar() {
        System.out.println("Dibujando rectangungulo");
    }
    public void area() {
        System.out.println("El area es base x altura");
    }
}

class Cuadrado extends FigurasGeomatricas{
    @Override
    public void dibujar() {
        System.out.println("Dibujando cuadrado");
    }

    @Override
    public void area() {
        System.out.println("El area de un cuadraro es lado x lado");
    }
}