package UNIDAD_2.HERENCIA.Animal.animales;

public class Animal {
    public void hacerSonido(){
        System.out.println("El animal hace sonido");
    }
}

 class Perro extends Animal{
    @Override
    public void hacerSonido(){
        System.out.println("El perro hace wauf wauf");
    }
}

 class Gato extends Animal{
    @Override
    public void hacerSonido(){
        System.out.println("El ggato hace MIAUU");
    }
}

class Objeto {

    //Metodo Polimorfico
    static void imprimirSonido(Animal animal){
        animal.hacerSonido();
    }

    static void main(String[] args) {
        //Objeto padre (Animal)
        //var animal  = new Animal();

        var animal = new Perro();
        imprimirSonido(animal);

        System.out.println();

        var animal2 = new Gato();
        imprimirSonido(animal2);

    }
}

