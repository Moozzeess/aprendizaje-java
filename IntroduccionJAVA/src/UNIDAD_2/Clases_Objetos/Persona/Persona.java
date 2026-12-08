package UNIDAD_2.Clases_Objetos.Persona;



public class Persona {
    private String nombre;
    private String apelllido;
    private String email;
    private long celular;


    public Persona(String nombre, String apelllido, String email, long celular){
        this.nombre=nombre;
        this.apelllido=apelllido;
        this.email=email;
        this. celular = celular;
    }

    void mostrarPersona(){
        System.out.println("Nombre = " + this.nombre);
        System.out.println("Apelllido = " + this.apelllido);
        System.out.println("Email = " + this.email);
        System.out.println("celular = " + this.celular);
        System.out.println();
    }

    public String getNombre() {
        return this.nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getApelllido() {
        return this.apelllido;
    }

    public void setApelllido(String apelllido) {
        this.apelllido = apelllido;
    }

    public String getEmail() {
        return this.email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public long getCelular() {
        return this.celular;
    }

    public void setCelular(long celular) {
        this.celular = celular;
    }
}
