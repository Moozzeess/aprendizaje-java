package Ventas;

public class Productos {
    private final int idProducto;
    private String nombre;
    private double precio;
    private static int contadorProducto;

    public Productos(String nombre, double precio){
        this.idProducto = ++Productos.contadorProducto;
        this.nombre = nombre;
        this.precio = precio;
    }

    public int getIdProducto() {
        return this.idProducto;
    }

    public String getNombre() {
        return this.nombre;
    }

    public double getPrecio() {
        return this.precio;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setPrecio(double precio) {
        this.precio = precio;
    }

    @Override
    public String toString() {
        return "Producto= " + this.nombre+
                ", Precio= " + this.precio;
    }
}
