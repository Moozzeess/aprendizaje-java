package Ventas;

public class Ventas {
    static void main(String[] args) {
        System.out.println("Sistema de ventas");

        var producto1 = new Productos("Pantalón", 450.00);
        var producto2 = new Productos("Camisa", 350.50);
        var producto3 = new Productos("Zapatos", 150.0);


        var orden1 = new Orden();
        orden1.agregarProducto(producto1);
        orden1.agregarProducto(producto3);
        orden1.agregarProducto(producto2);
        orden1.mostrarOrden();

        var orden2 = new Orden();
        orden2.agregarProducto(producto1);
        orden2.agregarProducto(producto1);
        orden2.agregarProducto(producto1);
        orden2.agregarProducto(producto3);
        orden2.agregarProducto(producto2);
        orden2.agregarProducto(producto2);
        orden2.mostrarOrden();






    }
}
