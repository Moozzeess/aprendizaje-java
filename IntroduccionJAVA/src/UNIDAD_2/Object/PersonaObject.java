package UNIDAD_2.Object;

public class PersonaObject extends claseObject{

        private static int contadorPersonas = 0;
        private int idPersona;

        private String nombre;
        private String apelllido;
        private String email;
        private long celular;


        public PersonaObject(String nombre, String apelllido, String email, long celular){
            this.nombre=nombre;
            this.apelllido=apelllido;
            this.email=email;
            this. celular = celular;

            // Incrementar atributo estático de idUnico
            this.idPersona=++PersonaObject.contadorPersonas;
        }

        @Override
        public String toString(){
            return "Id: " + this.idPersona+
                    "\nNombre: "+this.nombre +
                    "\nApellido: " + this.apelllido
                    +"\nDireccion de memoria: "+super.toString() ;
        }

    public int getIdPersona() {
        return this.idPersona;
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

        public static int getContadorPersonas(){
            return PersonaObject.contadorPersonas;
        }
}
