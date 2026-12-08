package UNIDAD_3;

public interface Traductor {
    // los metodos son publicos y abstractos
    void traducir();

    //  Metodos con implementacion con default
    default void iniciarTraductor() {
        System.out.println("Iniciando traductor...");
    }
}

class Ingles implements Traductor{
    @Override
    public void traducir() {
        System.out.println("Traduzco a ingles");
    }
}

class Frances implements Traductor{

    public void traducir() {
        System.out.println("Traduzco a frances");
    }
    @Override
    public void iniciarTraductor(){
        System.out.println("Iniciando traductor en Frances");
    }
}

class Aleman implements Traductor{
    @Override
    public void traducir() {
        System.out.println("Traduzco a Aleman");
    }
    @Override
    public void iniciarTraductor(){
        System.out.println("Iniciando traductor en Aleman");
    }
}

class PruebaTraductor{
    static void main(String[] args) {
        Traductor ingles = new Ingles();
        ingles.iniciarTraductor();
        ingles.traducir();
        System.out.println();

        Traductor idioma = new Frances();
        idioma.iniciarTraductor();
        idioma.traducir();
        System.out.println();

        idioma = new Aleman();
        idioma.iniciarTraductor();
        idioma.traducir();
        System.out.println();
    }
}