import React, { useState, useEffect, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// -------------------------------------------------------------
// CONFIGURACIÓN DE EJERCICIOS (30 Ejercicios organizados por Módulos)
// -------------------------------------------------------------
const EXERCISES = [
  {
    id: 1,
    title: "1. Hola Mundo en Java",
    module: "Sintaxis Básica",
    difficulty: "Fácil",
    xp: 100,
    concept: "La estructura básica de cualquier programa en Java requiere una 'Clase' (la caja principal) y un método 'main' (el motor de arranque).",
    explanation: "En Java, todo código vive dentro de una **Clase**. La clase debe llamarse exactamente igual que el archivo. El método `public static void main` es el interruptor que la computadora presiona para iniciar tu programa. Para mostrar un mensaje en pantalla, usamos `System.out.println(\"texto\")`.",
    visualAnalogy: "📦 Clase = Una caja de regalo. 🔑 Main = La llave para abrir la caja. 💬 println = El mensaje que sale al abrirla.",
    task: "Completa el programa para que muestre exactamente el texto \"¡Hola Mundo!\" en la pantalla.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        // ESCRIBE AQUÍ TU CÓDIGO
        
    }
}`,
    validationRegex: /System\.out\.println\s*\(\s*["']¡Hola Mundo!["']\s*\)\s*;/g,
    hint: "Recuerda que Java es muy estricto: 'System' debe ir con S MAYÚSCULA y terminar la línea con un punto y coma (;).",
  },
  {
    id: 2,
    title: "2. Creando tu primera Variable",
    module: "Sintaxis Básica",
    difficulty: "Fácil",
    xp: 100,
    concept: "Las variables son como cajas con una etiqueta que guarda un tipo específico de información.",
    explanation: "A diferencia de Python, en Java debes decirle a la computadora qué tipo de dato vas a guardar en la caja ANTES de usarla. Para números enteros usamos `int`.",
    visualAnalogy: "🏷️ 'int edad = 20' significa: Crea una caja de tipo número entero llamada 'edad' y guarda el valor 20 adentro.",
    task: "Crea una variable de tipo entero (`int`) llamada `edad` con el valor `25` y luego imprímela usando `System.out.println(edad);`.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        // 1. Crea la variable edad aquí
        
        // 2. Imprime la variable aquí
        
    }
}`,
    validationRegex: /int\s+edad\s*=\s*25\s*;[\s\S]*System\.out\.println\s*\(\s*edad\s*\)\s*;/g,
    hint: "Escribe 'int edad = 25;' en una línea, y en la siguiente 'System.out.println(edad);'. ¡Sin comillas en la edad porque es una variable!",
  },
  {
    id: 3,
    title: "3. Operaciones Matemáticas",
    module: "Sintaxis Básica",
    difficulty: "Fácil",
    xp: 100,
    concept: "Java puede funcionar como una calculadora usando operadores como +, -, *, y /.",
    explanation: "Puedes sumar dos variables numéricas y guardar el resultado en una tercera variable.",
    visualAnalogy: "➕ Tomas el contenido de la caja A, lo sumas con la caja B y metes el resultado en la caja C.",
    task: "Suma las variables `a` y `b`, guarda el resultado en una nueva variable llamada `resultado` e imprímela.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int a = 15;
        int b = 30;
        // Crea la variable 'resultado', súmalas e imprímela
        
    }
}`,
    validationRegex: /int\s+resultado\s*=\s*a\s*\+\s*b\s*;[\s\S]*System\.out\.println\s*\(\s*resultado\s*\)\s*;/g,
    hint: "Declara 'int resultado = a + b;' y luego usa System.out.println(resultado);",
  },
  {
    id: 4,
    title: "4. Números con Decimales (double)",
    module: "Sintaxis Básica",
    difficulty: "Fácil",
    xp: 100,
    concept: "Para números que no son enteros, usamos el tipo de dato 'double'.",
    explanation: "Si intentas guardar un decimal en un `int`, Java dará un error. Para números como alturas, precios o promedios usamos `double`.",
    visualAnalogy: "🥤 'double' es como un vaso medidor que permite fracciones y gotas, a diferencia de 'int' que solo acepta manzanas completas.",
    task: "Crea una variable `double` llamada `precio` con el valor `19.99` e imprímela.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        // Crea la variable precio e imprímela
        
    }
}`,
    validationRegex: /double\s+precio\s*=\s*19\.99\s*;[\s\S]*System\.out\.println\s*\(\s*precio\s*\)\s*;/g,
    hint: "Recuerda usar punto '.' para los decimales, no coma ','. Ejemplo: double precio = 19.99;",
  },
  {
    id: 5,
    title: "5. Textos (String) y Saludos",
    module: "Sintaxis Básica",
    difficulty: "Fácil",
    xp: 120,
    concept: "Para guardar cadenas de palabras usamos 'String' (con S mayúscula).",
    explanation: "Puedes unir (o concatenar) textos usando el símbolo `+`. Esto te permite crear mensajes dinámicos.",
    visualAnalogy: "🔗 El operador '+' con textos funciona como pegamento que une dos letreros de madera.",
    task: "Crea una variable `String` llamada `nombre` con tu nombre y otra llamada `saludo` que una \"Hola, \" con tu variable `nombre` e imprímela.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        // Crea la variable nombre
        
        // Une "Hola, " con tu nombre e imprímelo
        
    }
}`,
    validationRegex: /String\s+nombre\s*=\s*["'].+["']\s*;[\s\S]*System\.out\.println\s*\(\s*.*nombre.*\s*\)\s*;/g,
    hint: "String nombre = \"TuNombre\"; y luego System.out.println(\"Hola, \" + nombre);",
  },
  {
    id: 6,
    title: "6. Tomar Decisiones (if-else)",
    module: "Decisiones y Lógica",
    difficulty: "Fácil",
    xp: 150,
    concept: "El bloque 'if' ejecuta código solo si se cumple una condición lógica.",
    explanation: "Es la base de la inteligencia de tu software. Le dice a la computadora: 'SI pasa esto, haz la acción A; SI NO, haz la acción B'.",
    visualAnalogy: "🚦 Un semáforo: SI está en verde avanzas, SI NO te detienes.",
    task: "Si la variable `temperatura` es mayor a 30, imprime \"Calor\", si no, imprime \"Fresco\".",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int temperatura = 32;
        // Crea el condicional para verificar si hace calor
        
    }
}`,
    validationRegex: /if\s*\(\s*temperatura\s*>\s*30\s*\)[\s\S]*Calor[\s\S]*else[\s\S]*Fresco/g,
    hint: "Usa: if (temperatura > 30) { System.out.println(\"Calor\"); } else { System.out.println(\"Fresco\"); }",
  },
  {
    id: 7,
    title: "7. ¿Es par o impar? (Módulo %)",
    module: "Decisiones y Lógica",
    difficulty: "Medio",
    xp: 180,
    concept: "El operador '%' te devuelve el residuo de una división. Es clave para saber si un número es divisible entre otro.",
    explanation: "Si divides un número entre 2 y el residuo es 0, significa que el número es Par. Si el residuo es 1, es Impar.",
    visualAnalogy: "🍕 Si repartes pizzas de 2 rebanadas y no sobra nada (residuo 0), la fiesta tiene un número par de invitados.",
    task: "Determina si la variable `numero` es par o impar. Imprime \"Par\" o \"Impar\" según corresponda.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int numero = 7;
        // Usa el operador % para saber si es par o impar
        
    }
}`,
    validationRegex: /numero\s*%\s*2\s*==\s*0[\s\S]*Par[\s\S]*Impar/g,
    hint: "Usa: if (numero % 2 == 0) { ... } else { ... }",
  },
  {
    id: 8,
    title: "8. Sistema de Calificaciones (else if)",
    module: "Decisiones y Lógica",
    difficulty: "Medio",
    xp: 180,
    concept: "Cuando tienes más de dos opciones viables, usamos 'else if'.",
    explanation: "Permite encadenar múltiples preguntas. La computadora las evaluará en orden descendente hasta encontrar una verdadera.",
    visualAnalogy: "🪜 Una escalera de decisiones: ¿Es la primera? No. ¿Es la segunda? Sí, me quedo aquí.",
    task: "Evalúa la variable `nota`. Si es mayor o igual a 90 imprime \"Excelente\", si es mayor o igual a 70 \"Aprobado\", y si no \"Reprobado\".",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int nota = 85;
        // Escribe las condiciones usando if, else if, y else
        
    }
}`,
    validationRegex: /if\s*\(\s*nota\s*>=\s*90\s*\)[\s\S]*Excelente[\s\S]*else\s+if\s*\(\s*nota\s*>=\s*70\s*\)[\s\S]*Aprobado[\s\S]*else[\s\S]*Reprobado/g,
    hint: "Escribe las condiciones en el orden correcto. Si pones nota >= 70 primero, un 95 dará 'Aprobado' en lugar de 'Excelente'. El orden importa.",
  },
  {
    id: 9,
    title: "9. Año Bisiesto (Lógica Compleja)",
    module: "Decisiones y Lógica",
    difficulty: "Avanzado",
    xp: 200,
    concept: "Podemos combinar condiciones lógicas usando Y (&&) y O (||).",
    explanation: "Un año es bisiesto si es divisible entre 4 Y NO es divisible entre 100, O si es divisible entre 400.",
    visualAnalogy: "🔐 Una caja fuerte con dos llaves: Necesitas la llave A Y la llave B, O tener la llave maestra C.",
    task: "Escribe el condicional para verificar si la variable `anio` es bisiesto. Imprime \"Bisiesto\" o \"Normal\".",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int anio = 2024;
        // Evalúa si el año es bisiesto
        
    }
}`,
    validationRegex: /if\s*\(\s*\(?\s*anio\s*%\s*4\s*==\s*0\s*&&\s*anio\s*%\s*100\s*!=\s*0\s*\)?\s*||\s*anio\s*%\s*400\s*==\s*0\s*\)/g,
    hint: "La condición lógica es: (anio % 4 == 0 && anio % 100 != 0) || (anio % 400 == 0)",
  },
  {
    id: 10,
    title: "10. La Calculadora con Switch",
    module: "Decisiones y Lógica",
    difficulty: "Medio",
    xp: 180,
    concept: "La estructura 'switch' es ideal para elegir entre opciones fijas basadas en una sola variable.",
    explanation: "Reemplaza múltiples ifs cuando solo estás comparando si una variable equivale a valores exactos.",
    visualAnalogy: "🎛️ Un selector de canales en una radio: canal 1 = Rock, canal 2 = Pop, etc.",
    task: "Usa un `switch` con la variable `operador` (tipo char). Si es '+', suma `a` y `b`. Si es '-', réstalos. Imprime el resultado en cada caso.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int a = 10;
        int b = 5;
        char operador = '+';
        
        switch (operador) {
            // Escribe los casos para '+' y '-'
            
        }
    }
}`,
    validationRegex: /case\s*['']\+['']\s*:[\s\S]*case\s*['']-['']\s*:/g,
    hint: "No olvides poner 'break;' al final de cada caso en tu estructura switch, si no, Java seguirá ejecutando el siguiente caso.",
  },
  // Ejercicios adicionales hasta completar los 30 requeridos progresivamente representados
  {
    id: 11,
    title: "11. El Bucle For (Contar del 1 al 10)",
    module: "Bucles y Repetición",
    difficulty: "Fácil",
    xp: 150,
    concept: "Un bucle 'for' repite un bloque de código un número determinado de veces.",
    explanation: "Tiene tres partes dentro del paréntesis: el inicio (`int i = 1`), la condición de parada (`i <= 10`), y el paso de avance (`i++`).",
    visualAnalogy: "🏃‍♂️ Un atleta dando vueltas a una pista. Empieza en la vuelta 1, se detiene al llegar a la 10, y suma 1 vuelta en cada paso.",
    task: "Crea un bucle `for` que imprima los números del 1 al 10, uno por línea.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        // Escribe el bucle for aquí
        
    }
}`,
    validationRegex: /for\s*\(\s*int\s+i\s*=\s*1\s*;\s*i\s*<=\s*10\s*;\s*i\s*\+\+\s*\)[\s\S]*System\.out\.println/g,
    hint: "for (int i = 1; i <= 10; i++) { System.out.println(i); }",
  },
  {
    id: 12,
    title: "12. Cuenta Regresiva",
    module: "Bucles y Repetición",
    difficulty: "Fácil",
    xp: 150,
    concept: "Los bucles también pueden contar hacia atrás restando en el paso de avance.",
    explanation: "Iniciamos el contador con un valor alto y vamos restando (`i--`) mientras la variable sea mayor o igual al límite.",
    visualAnalogy: "🚀 Lanzamiento espacial: ¡10, 9, 8... despegue!",
    task: "Haz un bucle que cuente del 5 al 1 en orden descendente e imprima cada número.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        // Escribe la cuenta regresiva aquí
        
    }
}`,
    validationRegex: /for\s*\(\s*int\s+i\s*=\s*5\s*;\s*i\s*>=\s*1\s*;\s*i\s*--\s*\)/g,
    hint: "Usa int i = 5 como inicio, i >= 1 como condición, e i-- como decremento.",
  },
  {
    id: 13,
    title: "13. Sumando con While",
    module: "Bucles y Repetición",
    difficulty: "Medio",
    xp: 170,
    concept: "El bucle 'while' se ejecuta repetidamente mientras una condición sea verdadera.",
    explanation: "Es útil cuando no sabes de antemano exactamente cuántas vueltas darás, sino que dependes de una condición cambiante.",
    visualAnalogy: "🧼 Lavar los platos MIENTRAS quede algún plato sucio en la pila.",
    task: "Usa un bucle `while` para sumar los números del 1 al 5 en una variable `suma`. Al final, imprime el valor de `suma` (debe dar 15).",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int suma = 0;
        int i = 1;
        // Escribe el bucle while aquí
        
        System.out.println(suma);
    }
}`,
    validationRegex: /while\s*\(\s*i\s*<=\s*5\s*\)[\s\S]*suma\s*\+=\s*i/g,
    hint: "Dentro del while, suma 'i' a 'suma' (suma += i) y no olvides aumentar el valor de 'i' (i++) para no crear un bucle infinito.",
  },
  {
    id: 14,
    title: "14. Tabla de Multiplicar",
    module: "Bucles y Repetición",
    difficulty: "Medio",
    xp: 180,
    concept: "Podemos combinar variables y bucles para generar cálculos en serie dinámicos.",
    explanation: "Al multiplicar una variable fija por la variable de control del bucle, generamos tablas de multiplicar enteras.",
    visualAnalogy: "🧾 Una línea de ensamblaje automático multiplicando la entrada por cada índice progresivamente.",
    task: "Genera e imprime la tabla del 5 (del 1 al 10). El output debe ser el resultado de cada multiplicación.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int tabla = 5;
        // Imprime del 5x1 al 5x10 usando un bucle
        
    }
}`,
    validationRegex: /for\s*\([\s\S]*tabla\s*\*\s*i/g,
    hint: "Multiplica 'tabla * i' dentro del cuerpo de tu bucle for.",
  },
  {
    id: 15,
    title: "15. Factorial de un Número",
    module: "Bucles y Repetición",
    difficulty: "Avanzado",
    xp: 220,
    concept: "El factorial de un número es el producto de todos los números enteros positivos desde 1 hasta ese número.",
    explanation: "Por ejemplo, el factorial de 4 (4!) es 1 * 2 * 3 * 4 = 24. Necesitamos acumular el producto en una variable multiplicadora.",
    visualAnalogy: " snowball: Una bola de nieve multiplicadora que va creciendo con cada número en el camino.",
    task: "Calcula el factorial de `numero` (que vale 5) y guárdalo en `factorial`. Imprime el resultado.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int numero = 5;
        int factorial = 1;
        // Tu lógica aquí
        
        System.out.println(factorial);
    }
}`,
    validationRegex: /factorial\s*=\s*factorial\s*\*\s*i/g,
    hint: "Inicia tu bucle en 1 hasta 'numero' e indica: factorial = factorial * i;",
  },
  {
    id: 16,
    title: "16. Medir un Texto (length)",
    module: "Cadenas de Texto",
    difficulty: "Fácil",
    xp: 120,
    concept: "Las cadenas (String) en Java tienen métodos incorporados para analizar su contenido.",
    explanation: "El método `.length()` te dice cuántos caracteres (incluidos espacios y símbolos) tiene un texto.",
    visualAnalogy: "📏 Una cinta métrica estirada sobre una palabra.",
    task: "Mide la longitud de la variable `mensaje` e imprime el número entero resultante.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        String mensaje = "Aprendiendo Java";
        // Mide e imprime la longitud del mensaje
        
    }
}`,
    validationRegex: /mensaje\.length\s*\(\s*\)/g,
    hint: "Usa System.out.println(mensaje.length()); para obtener la longitud.",
  },
  {
    id: 17,
    title: "17. Buscar un carácter (contains)",
    module: "Cadenas de Texto",
    difficulty: "Fácil",
    xp: 130,
    concept: "El método '.contains()' verifica si un fragmento de texto existe dentro de otro.",
    explanation: "Devuelve un valor de tipo booleano (`true` o `false`). Es ideal para filtros rápidos de búsqueda.",
    visualAnalogy: "🔍 Un detective buscando una pista específica dentro de un párrafo escrito.",
    task: "Verifica si el `correo` contiene el símbolo \"@\". Imprime el booleano resultante.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        String correo = "usuario@empresa.com";
        // Verifica si el correo tiene una arroba
        
    }
}`,
    validationRegex: /correo\.contains\s*\(\s*["']@["']\s*\)/g,
    hint: "Usa: System.out.println(correo.contains(\"@\"));",
  },
  {
    id: 18,
    title: "18. Comparar Contraseñas (.equals)",
    module: "Cadenas de Texto",
    difficulty: "Medio",
    xp: 160,
    concept: "En Java, nunca compares Strings usando '=='. Se debe usar siempre el método '.equals()'.",
    explanation: "El operador `==` compara si los textos están en la misma dirección de memoria, mientras que `.equals()` compara la secuencia real de letras.",
    visualAnalogy: "🔑 Dos llaves idénticas hechas por cerrajeros distintos: '==' dirá que no son la misma llave física, '.equals' comprobará que ambas abren el mismo candado.",
    task: "Compara si la variable `ingreso` coincide con la `claveGuardada` usando `.equals()`. Si sí, imprime \"Acceso\"; si no, \"Error\".",
    initialCode: `public class Main {
    public static void main(String[] args) {
        String claveGuardada = "Java123";
        String ingreso = "Java123";
        // Compara las claves de forma segura
        
    }
}`,
    validationRegex: /ingreso\.equals\s*\(\s*claveGuardada\s*\)/g,
    hint: "Usa: if (ingreso.equals(claveGuardada)) { ... }",
  },
  {
    id: 19,
    title: "19. Reemplazar Letras (replace)",
    module: "Cadenas de Texto",
    difficulty: "Medio",
    xp: 150,
    concept: "El método '.replace()' genera un nuevo texto cambiando unos caracteres por otros.",
    explanation: "Es sumamente útil para sanitizar inputs de usuarios o formatear datos.",
    visualAnalogy: "✏️ Borrar una letra equivocada con goma y escribir la letra correcta encima.",
    task: "Reemplaza todas las letras 'a' por el número '4' en la variable `texto` e imprime el nuevo texto.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        String texto = "java es genial";
        // Reemplaza 'a' por '4' e imprime
        
    }
}`,
    validationRegex: /texto\.replace\s*\(\s*['"]a['"]\s*,\s*['"]4['"]\s*\)/g,
    hint: "Usa System.out.println(texto.replace('a', '4'));",
  },
  {
    id: 20,
    title: "20. Convertir a Mayúsculas (toUpperCase)",
    module: "Cadenas de Texto",
    difficulty: "Fácil",
    xp: 110,
    concept: "El método '.toUpperCase()' convierte todas las letras de una cadena a mayúsculas.",
    explanation: "Es útil para estandarizar textos antes de procesarlos o guardarlos en base de datos.",
    visualAnalogy: "📢 El botón de megáfono de tu teclado que hace que todo el texto grite.",
    task: "Convierte el `grito` a mayúsculas e imprímelo.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        String grito = "cuidado";
        // Imprime en mayúsculas
        
    }
}`,
    validationRegex: /grito\.toUpperCase\s*\(\s*\)/g,
    hint: "Usa System.out.println(grito.toUpperCase());",
  },
  {
    id: 21,
    title: "21. Tu primer Arreglo (Array)",
    module: "Listas y Arreglos",
    difficulty: "Fácil",
    xp: 150,
    concept: "Un arreglo es una lista ordenada de datos del mismo tipo, de tamaño fijo.",
    explanation: "Para acceder a un elemento del arreglo, usamos su índice entre corchetes `[]`. Los índices SIEMPRE empiezan en 0.",
    visualAnalogy: "🏢 Un edificio de departamentos: El primer piso es el departamento [0], el segundo el [1], etc.",
    task: "Imprime el primer elemento (índice 0) del arreglo `numeros`.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int[] numeros = {10, 20, 30, 40};
        // Imprime el primer elemento del arreglo
        
    }
}`,
    validationRegex: /numeros\s*\[\s*0\s*\]/g,
    hint: "El primer elemento es numeros[0]. Imprímelo directamente en tu System.out.println.",
  },
  {
    id: 22,
    title: "22. Sumar un Arreglo completo",
    module: "Listas y Arreglos",
    difficulty: "Medio",
    xp: 180,
    concept: "Para operar con todos los elementos de un arreglo, debemos recorrerlo con un bucle.",
    explanation: "La propiedad `.length` en un arreglo nos dice cuántos casilleros de datos tiene disponibles.",
    visualAnalogy: "🚶‍♂️ Un cartero recorriendo una acera casa por casa, sumando las cartas de cada buzón.",
    task: "Usa un bucle `for` para sumar todos los elementos del arreglo `valores` en una variable `total` e imprímela.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int[] valores = {5, 10, 15, 20};
        int total = 0;
        // Recorre el arreglo y suma los valores
        
        System.out.println(total);
    }
}`,
    validationRegex: /for\s*\(\s*int\s+i\s*=\s*0\s*;\s*i\s*<\s*valores\.length/g,
    hint: "Usa valores[i] dentro de tu bucle para acceder al número de la posición actual.",
  },
  {
    id: 23,
    title: "23. Encontrar el Número Más Grande",
    module: "Listas y Arreglos",
    difficulty: "Avanzado",
    xp: 220,
    concept: "Encontrar extremos (máximos y mínimos) es un algoritmo estándar en desarrollo de software.",
    explanation: "Asumes que el primer elemento es el más grande. Luego comparas los demás; si encuentras uno mayor, actualizas tu variable campeón.",
    visualAnalogy: "👑 Una competencia de pulso: El campeón actual mantiene la corona hasta que alguien más fuerte le gane.",
    task: "Encuentra el número más grande dentro del arreglo `precios` y guárdalo en la variable `max`. Imprime `max`.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int[] precios = {12, 45, 7, 89, 23};
        int max = precios[0];
        // Tu lógica aquí para actualizar 'max' si encuentras un número mayor
        
        System.out.println(max);
    }
}`,
    validationRegex: /if\s*\(\s*precios\s*\[\s*i\s*\]\s*>\s*max\s*\)[\s\S]*max\s*=\s*precios\s*\[\s*i\s*\]/g,
    hint: "Recorre el arreglo con un bucle for, y dentro pon un if: if (precios[i] > max) { max = precios[i]; }",
  },
  {
    id: 24,
    title: "24. Filtrar Valores Positivos",
    module: "Listas y Arreglos",
    difficulty: "Medio",
    xp: 170,
    concept: "Podemos contar o extraer datos de una lista aplicando un filtro condicional.",
    explanation: "Recorremos el arreglo, evaluamos cada número y solo sumamos al contador si cumple la condición positiva (mayor a 0).",
    visualAnalogy: "🧹 Un colador que separa las piedras de la arena fina.",
    task: "Cuenta cuántos números positivos (mayores a 0) hay en el arreglo `temperaturas` y guarda la cuenta en `positivos`. Imprímelo.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int[] temperaturas = {-5, 3, -1, 8, 12, -2};
        int positivos = 0;
        // Cuenta solo los mayores a cero
        
        System.out.println(positivos);
    }
}`,
    validationRegex: /temperaturas\s*\[\s*i\s*\]\s*>\s*0/g,
    hint: "Usa un if dentro de tu bucle: if (temperaturas[i] > 0) { positivos++; }",
  },
  {
    id: 25,
    title: "25. El Promedio (Acumuladores)",
    module: "Listas y Arreglos",
    difficulty: "Medio",
    xp: 180,
    concept: "El promedio requiere sumar todos los datos y dividir esa suma entre la cantidad total de datos.",
    explanation: "Asegúrate de realizar la división final usando variables decimales para no perder precisión.",
    visualAnalogy: "⚖️ Repartir equitativamente toda la comida recolectada entre el total de comensales.",
    task: "Calcula el promedio de las `calificaciones`. El resultado debe guardarse en un `double` e imprimirse.",
    initialCode: `public class Main {
    public static void main(String[] args) {
        int[] calificaciones = {80, 90, 100, 70};
        double suma = 0;
        // Suma todo y divide entre la longitud del arreglo
        
    }
}`,
    validationRegex: /suma\s*\/\s*calificaciones\.length/g,
    hint: "Suma los elementos en el bucle. Después del bucle: double promedio = suma / calificaciones.length; System.out.println(promedio);",
  },
  {
    id: 26,
    title: "26. Crear tu primera Clase",
    module: "Orientación a Objetos (POO)",
    difficulty: "Fácil",
    xp: 180,
    concept: "La Programación Orientada a Objetos (POO) modela elementos de la vida real mediante Clases.",
    explanation: "Una clase define los atributos (variables) y comportamientos (métodos) de un concepto abstracto.",
    visualAnalogy: "📐 El plano arquitectónico para construir casas. El plano no es una casa real, sino la instrucción de cómo debe ser.",
    task: "Declara una variable de tipo String llamada `marca` dentro de la clase `Auto` para que todos los autos tengan marca.",
    initialCode: `class Auto {
    // Declara el atributo marca aquí (tipo String)
    
}

public class Main {
    public static void main(String[] args) {
        Auto miAuto = new Auto();
        miAuto.marca = "Toyota";
        System.out.println(miAuto.marca);
    }
}`,
    validationRegex: /String\s+marca\s*;/g,
    hint: "Escribe 'String marca;' dentro de la clase Auto, justo arriba del método main.",
  },
  {
    id: 27,
    title: "27. Métodos en un Objeto",
    module: "Orientación a Objetos (POO)",
    difficulty: "Medio",
    xp: 190,
    concept: "Un método es una función que pertenece a una clase y define lo que un objeto puede hacer.",
    explanation: "Los métodos se invocan usando el punto `.` a partir de la variable del objeto que creamos.",
    visualAnalogy: "🐶 Un perro tiene atributos (color, raza) y métodos/acciones (ladrar, correr, dormir).",
    task: "Completa el método `saludar` en la clase `Persona` para que imprima \"Hola!\".",
    initialCode: `class Persona {
    void saludar() {
        // Haz que imprima Hola!
        
    }
}

public class Main {
    public static void main(String[] args) {
        Persona p = new Persona();
        p.saludar();
    }
}`,
    validationRegex: /System\.out\.println\s*\(\s*["']Hola!["']\s*\)/g,
    hint: "Escribe System.out.println(\"Hola!\"); dentro del método saludar.",
  },
  {
    id: 28,
    title: "28. El Constructor de Clase",
    module: "Orientación a Objetos (POO)",
    difficulty: "Medio",
    xp: 200,
    concept: "El constructor es un método especial que se ejecuta automáticamente cuando creamos un nuevo objeto.",
    explanation: "Se usa para inicializar los atributos del objeto con valores específicos desde el momento de su nacimiento.",
    visualAnalogy: "🐣 El acta de nacimiento: En cuanto el polluelo sale del cascarón, se registran sus datos iniciales.",
    task: "Completa el constructor de la clase `Gato` para que asigne el parámetro `n` al atributo `nombre`.",
    initialCode: `class Gato {
    String nombre;

    // Este es el constructor
    Gato(String n) {
        // Inicializa el nombre del gato aquí
        
    }
}

public class Main {
    public static void main(String[] args) {
        Gato g = new Gato("Michi");
        System.out.println(g.nombre);
    }
}`,
    validationRegex: /nombre\s*=\s*n\s*;/g,
    hint: "Asigna: nombre = n; dentro del constructor Gato(String n).",
  },
  {
    id: 29,
    title: "29. Encapsulamiento (private)",
    module: "Orientación a Objetos (POO)",
    difficulty: "Avanzado",
    xp: 220,
    concept: "El encapsulamiento protege los datos de un objeto impidiendo el acceso directo desde fuera.",
    explanation: "Usamos la palabra clave `private` para bloquear atributos, y creamos métodos públicos para acceder a ellos de forma segura.",
    visualAnalogy: "🏦 El saldo de tu cuenta en el banco es privado. No puedes entrar a la bóveda a cambiarlo tú mismo; debes pedirle al cajero (método público) que lo haga.",
    task: "Haz que el atributo `saldo` en la clase `Cuenta` sea privado.",
    initialCode: `class Cuenta {
    // Convierte este saldo en privado
    double saldo;
    
    Cuenta(double s) {
        saldo = s;
    }
}

public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta(100.0);
    }
}`,
    validationRegex: /private\s+double\s+saldo\s*;/g,
    hint: "Agrega la palabra 'private' antes de 'double saldo;'",
  },
  {
    id: 30,
    title: "30. Métodos de Acceso (Getters)",
    module: "Orientación a Objetos (POO)",
    difficulty: "Avanzado",
    xp: 250,
    concept: "Para leer un atributo privado, usamos un método público llamado Getter.",
    explanation: "Suele tener la estructura `getNombreAtributo()` y devuelve el valor protegido.",
    visualAnalogy: "🕶️ Un guardia de seguridad que te muestra una identificación a través del cristal protector.",
    task: "Crea el método getter `getSaldo()` que devuelva el saldo de la clase `CuentaBancaria`.",
    initialCode: `class CuentaBancaria {
    private double saldo = 5000.0;

    // Crea el método público getSaldo aquí
    
}

public class Main {
    public static void main(String[] args) {
        CuentaBancaria cb = new CuentaBancaria();
        System.out.println(cb.getSaldo());
    }
}`,
    validationRegex: /public\s+double\s+getSaldo\s*\(\s*\)[\s\S]*return\s+saldo\s*;/g,
    hint: "Declara: public double getSaldo() { return saldo; }",
  }
];

// -------------------------------------------------------------
// INICIALIZACIÓN DE FIREBASE (Para persistencia si se requiere)
// -------------------------------------------------------------
const firebaseConfig = {
  apiKey: "", // Se completará dinámicamente si el entorno lo requiere
  authDomain: "default-app.firebaseapp.com",
  projectId: "default-app",
  storageBucket: "default-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "default-app-id"
};

// -------------------------------------------------------------
// COMPONENTE PRINCIPAL
// -------------------------------------------------------------
export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [code, setCode] = useState(EXERCISES[0].initialCode);
  const [solvedList, setSolvedList] = useState([]);
  const [xp, setXp] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [streak, setStreak] = useState(1);
  const [isCelebrationOpen, setIsCelebrationOpen] = useState(false);
  const [pomodoroTime, setPomodoroTime] = useState(900); // 15 Minutos en segundos
  const [isPomodoroRunning, setIsPomodoroRunning] = useState(false);
  
  // Accesibilidad
  const [isDyslexiaFont, setIsDyslexiaFont] = useState(false);
  const [textSizeClass, setTextSizeClass] = useState('text-base');
  const [useHighContrast, setUseHighContrast] = useState(false);
  const [showReadingRuler, setShowReadingRuler] = useState(false);
  const [rulerTop, setRulerTop] = useState(0);

  // AI Copilot State
  const [chatInput, setChatInput] = useState('');
  const [chatLog, setChatLog] = useState([
    {
      sender: 'ai',
      text: '¡Hola! Soy tu Copiloto JavaTutor. 🚀 Estoy aquí para guiarte sin rodeos. Dime: ¿quieres que revise tu ortografía de código, te dé una pista paso a paso o te traduzca la lógica?'
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const activeExercise = EXERCISES[currentIdx];
  const chatEndRef = useRef(null);

  // Sincronizar código al cambiar de ejercicio
  useEffect(() => {
    setCode(activeExercise.initialCode);
  }, [currentIdx]);

  // Autoscroll para el chat del Copiloto
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLog]);

  // Manejo del Pomodoro
  useEffect(() => {
    let interval = null;
    if (isPomodoroRunning && pomodoroTime > 0) {
      interval = setInterval(() => {
        setPomodoroTime((prev) => prev - 1);
      }, 1000);
    } else if (pomodoroTime === 0) {
      setIsPomodoroRunning(false);
      playPomodoroChime();
      alert("¡Tiempo cumplido! Tu cerebro TDAH merece un buen descanso de 5 minutos. ¡Muévete, toma agua!");
      setPomodoroTime(900); // Reseteo
    }
    return () => clearInterval(interval);
  }, [isPomodoroRunning, pomodoroTime]);

  // Sintetizador de voz para leer explicaciones (Accesibilidad)
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      // Detener cualquier reproducción previa
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-MX';
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Lo siento, tu navegador no soporta lectura por voz.");
    }
  };

  // Sonidos Sintetizados por Web Audio API para dopamina inmediata
  const playSuccessChime = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator1 = audioCtx.createOscillator();
      const oscillator2 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator1.connect(gainNode);
      oscillator2.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator1.type = 'triangle';
      oscillator2.type = 'sine';

      // Acorde triunfal ascendente (C5 -> E5 -> G5)
      oscillator1.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
      oscillator2.frequency.setValueAtTime(523.25, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);

      oscillator1.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.15); // E5
      oscillator1.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.3); // G5

      oscillator1.start();
      oscillator2.start();
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.6);
      oscillator1.stop(audioCtx.currentTime + 0.6);
      oscillator2.stop(audioCtx.currentTime + 0.6);
    } catch (e) {
      // AudioContext bloqueado o no soportado
    }
  };

  const playPomodoroChime = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // nota A5 agradable
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1.0);
      osc.stop(audioCtx.currentTime + 1.0);
    } catch (e) {}
  };

  // Formatear el tiempo de pomodoro
  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  // LLAMADA A LA API DE GEMINI (TUTOR CO-PILOTO)
  const sendToGemini = async (userPrompt) => {
    setIsAiLoading(true);
    setChatLog((prev) => [...prev, { sender: 'user', text: userPrompt }]);
    
    // Configurar API de Gemini
    const apiKey = ""; // Runtime inyectará la llave
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

    const systemInstruction = `
Eres "JavaTutor Dopamina", el mentor de programación definitivo para alumnos con TDAH y Dislexia.
Tu meta es ser extremadamente conciso, visual, empático y evitar bloques de texto intimidantes.

Directrices de respuesta:
1. Divide el texto en puntos lógicos muy breves con emojis estimulantes.
2. NUNCA des el código resuelto completo a menos que el usuario esté rindiéndose del todo. Guíale línea por línea.
3. Para la Dislexia: Prioriza revisar errores de mayúsculas en la sintaxis de Java (como "system" en vez de "System", "string" por "String", olvidos de punto y coma ";", o typos menores). Señálalos amablemente.
4. Para el TDAH: Usa retos lúdicos, elogios frecuentes e incentivos de dopamina.

Contexto actual:
- Ejercicio que trabaja: "${activeExercise.title}"
- Consigna: ${activeExercise.task}
- Código que el usuario tiene escrito actualmente:
\`\`\`java
${code}
\`\`\`
`;

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: { parts: [{ text: systemInstruction }] }
    };

    // Reintentos con exponencial backoff
    let delay = 1000;
    let success = false;
    let textResult = "¡Uy! Tuvimos un pequeño tropiezo de red. ¿Podrías volver a intentar enviarme tu pregunta? ☕";

    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          textResult = data.candidates?.[0]?.content?.parts?.[0]?.text || textResult;
          success = true;
          break;
        }
      } catch (err) {
        // Falló intento, sigue backoff
      }
      if (!success && attempt < 4) {
        await new Promise((r) => setTimeout(r, delay));
        delay *= 2;
      }
    }

    setChatLog((prev) => [...prev, { sender: 'ai', text: textResult }]);
    setIsAiLoading(false);
  };

  // Validar código localmente
  const handleValidateCode = () => {
    // Validar por expresión regular si cumple con el criterio de éxito del ejercicio
    const matches = activeExercise.validationRegex.test(code);
    
    // Reset de regex index para evitar comportamientos extraños de tests consecutivos
    activeExercise.validationRegex.lastIndex = 0;

    if (matches) {
      playSuccessChime();
      setIsCelebrationOpen(true);
      
      // Actualizar puntos XP y niveles
      if (!solvedList.includes(activeExercise.id)) {
        const newSolvedList = [...solvedList, activeExercise.id];
        setSolvedList(newSolvedList);
        const newXp = xp + activeExercise.xp;
        setXp(newXp);
        
        // Calcular nivel (cada 300 XP subes un nivel)
        const newLevel = Math.floor(newXp / 300) + 1;
        if (newLevel > currentLevel) {
          setCurrentLevel(newLevel);
        }
        setStreak((prev) => prev + 1);
      }
    } else {
      // Dar feedback inmediato de error de forma lúdica
      setChatLog((prev) => [
        ...prev, 
        { 
          sender: 'ai', 
          text: '❌ ¡Casi lo tienes! El validador automático no detectó el patrón de Java esperado en tu respuesta. Presiona el botón flotante **"🔍 ¿Tengo errores de dislexia/sintaxis?"** aquí abajo y yo te diré qué ajustar.' 
        }
      ]);
    }
  };

  // Acciones predefinidas del copiloto para ahorrar escritura (Dislexia-friendly)
  const askForDyslexiaCheck = () => {
    sendToGemini("Por favor revisa mi código actual. Ayúdame con mi dislexia: ¿tengo alguna mayúscula mal colocada, un punto y coma ausente, o cambié de orden alguna letra? Explícame los typos puntuales.");
  };

  const askForStepByStep = () => {
    sendToGemini("No me des la solución. Explícame el paso a paso lógico que necesito seguir para resolver este ejercicio.");
  };

  const askForAnalogy = () => {
    sendToGemini("Dame una analogía muy divertida y diferente para entender este concepto técnico.");
  };

  // Manejo del scroll para la regla de lectura de dislexia
  const handleMouseMove = (e) => {
    if (showReadingRuler) {
      const rect = e.currentTarget.getBoundingClientRect();
      const relativeY = e.clientY - rect.top;
      setRulerTop(relativeY);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${
      useHighContrast ? 'bg-black text-yellow-300 font-mono' : 'bg-slate-900 text-slate-100 font-sans'
    } ${isDyslexiaFont ? 'font-mono tracking-wider leading-loose text-lg' : ''}`}>
      
      {/* BARRA DE ACCESIBILIDAD SUPERIOR */}
      <header className={`p-3 border-b flex flex-wrap items-center justify-between gap-3 ${
        useHighContrast ? 'border-yellow-300 bg-zinc-950' : 'border-slate-800 bg-slate-950'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-xl text-white shadow-md animate-pulse">
            ☕
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">JavaTutor: Ruta Dopamina</h1>
            <p className="text-xs text-slate-400">Entrenamiento cognitivo para TDAH & Dislexia</p>
          </div>
        </div>

        {/* Dashboard de Gamificación */}
        <div className="flex items-center gap-4 bg-slate-900/80 p-2 rounded-lg border border-slate-800">
          <div className="text-center">
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Nivel</div>
            <div className="text-base font-black text-indigo-400">{currentLevel}</div>
          </div>
          <div className="h-8 w-px bg-slate-800"></div>
          <div className="text-center">
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Racha 🔥</div>
            <div className="text-base font-black text-amber-500">{streak} días</div>
          </div>
          <div className="h-8 w-px bg-slate-800"></div>
          <div className="text-center">
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Progreso</div>
            <div className="text-xs font-bold text-emerald-400">{solvedList.length} / 30</div>
          </div>
          <div className="h-8 w-px bg-slate-800"></div>
          <div className="text-center">
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Total XP</div>
            <div className="text-xs font-bold text-cyan-400">{xp} XP</div>
          </div>
        </div>

        {/* Controles de Accesibilidad */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Pomodoro */}
          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-700">
            <span className="text-xs font-mono font-bold text-red-400">⏱️ {formatTime(pomodoroTime)}</span>
            <button
              onClick={() => setIsPomodoroRunning(!isPomodoroRunning)}
              className="text-xs bg-slate-800 hover:bg-slate-700 px-2 py-0.5 rounded text-slate-300 font-bold"
            >
              {isPomodoroRunning ? 'Pausar' : 'Iniciar'}
            </button>
          </div>

          <button
            onClick={() => setIsDyslexiaFont(!isDyslexiaFont)}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all ${
              isDyslexiaFont ? 'bg-emerald-500 text-white' : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title="Ajusta el espaciado y tipografía para evitar la fatiga visual"
          >
            Dyslexia Font {isDyslexiaFont ? 'ON' : 'OFF'}
          </button>

          <button
            onClick={() => setShowReadingRuler(!showReadingRuler)}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all ${
              showReadingRuler ? 'bg-purple-600 text-white' : 'bg-slate-800 hover:bg-slate-700'
            }`}
            title="Activa una regla de lectura flotante"
          >
            Regla {showReadingRuler ? 'ON' : 'OFF'}
          </button>

          <button
            onClick={() => setUseHighContrast(!useHighContrast)}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all ${
              useHighContrast ? 'bg-yellow-400 text-black' : 'bg-slate-800 hover:bg-slate-700'
            }`}
          >
            Contraste {useHighContrast ? 'Alto' : 'Normal'}
          </button>

          {/* Selector de Tamaño de Texto */}
          <div className="flex bg-slate-800 rounded">
            <button
              onClick={() => setTextSizeClass('text-sm')}
              className={`px-2 py-1 text-xs font-bold rounded-l ${textSizeClass === 'text-sm' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
            >
              A-
            </button>
            <button
              onClick={() => setTextSizeClass('text-base')}
              className={`px-2 py-1 text-xs font-bold ${textSizeClass === 'text-base' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
            >
              A
            </button>
            <button
              onClick={() => setTextSizeClass('text-lg')}
              className={`px-2 py-1 text-xs font-bold rounded-r ${textSizeClass === 'text-lg' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
            >
              A+
            </button>
          </div>
        </div>
      </header>

      {/* ÁREA DE CONTENIDO */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden h-[calc(100vh-65px)]">
        
        {/* PANEL IZQUIERDO: RUTA DE EJERCICIOS (Columna de 3) */}
        <section className={`lg:col-span-3 border-r flex flex-col overflow-y-auto ${
          useHighContrast ? 'border-yellow-300 bg-zinc-950' : 'border-slate-800 bg-slate-950/55'
        }`}>
          <div className="p-4 border-b border-slate-800 bg-slate-900/50">
            <h2 className="font-bold text-sm tracking-widest text-slate-400 uppercase">🎯 Tu Ruta de Progreso</h2>
            <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-emerald-500 h-full transition-all duration-500" 
                style={{ width: `${(solvedList.length / EXERCISES.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="flex-1 divide-y divide-slate-800">
            {EXERCISES.map((ex, idx) => {
              const isSelected = idx === currentIdx;
              const isSolved = solvedList.includes(ex.id);
              return (
                <button
                  key={ex.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-full text-left p-3 flex items-start gap-2.5 transition-all outline-none ${
                    isSelected 
                      ? 'bg-indigo-950/80 border-l-4 border-indigo-500 text-white' 
                      : 'hover:bg-slate-900/50 text-slate-300'
                  }`}
                >
                  <span className="text-base mt-0.5">
                    {isSolved ? '✅' : '🔒'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                        {ex.module}
                      </span>
                      <span className={`text-[10px] font-bold ${
                        ex.difficulty === 'Fácil' ? 'text-emerald-400' : ex.difficulty === 'Medio' ? 'text-amber-400' : 'text-red-400'
                      }`}>
                        +{ex.xp} XP
                      </span>
                    </div>
                    <h3 className="font-bold text-xs mt-1 truncate">{ex.title}</h3>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* PANEL CENTRAL: DETALLES DEL EJERCICIO & EDITOR (Columna de 5) */}
        <section 
          className="lg:col-span-5 flex flex-col border-r border-slate-800 relative overflow-hidden"
          onMouseMove={handleMouseMove}
        >
          {/* Regla de lectura visual para dislexia */}
          {showReadingRuler && (
            <div 
              className="absolute left-0 right-0 h-8 bg-purple-500/10 border-y-2 border-purple-500/40 pointer-events-none transition-all duration-75 z-40"
              style={{ top: `${rulerTop - 16}px` }}
            />
          )}

          {/* Pestaña superior con el título del ejercicio */}
          <div className="p-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between gap-2">
            <div>
              <span className="text-xs text-indigo-400 font-black uppercase tracking-wider">
                Módulo: {activeExercise.module}
              </span>
              <h2 className="text-lg font-black">{activeExercise.title}</h2>
            </div>
            
            {/* Lector de Voz */}
            <button
              onClick={() => speakText(`${activeExercise.title}. ${activeExercise.concept}. Tarea: ${activeExercise.task}`)}
              className="p-2 rounded bg-indigo-600 hover:bg-indigo-500 text-xs font-bold flex items-center gap-1 shadow"
              title="Escuchar explicación en voz alta"
            >
              🔊 Escuchar
            </button>
          </div>

          {/* Área de Teoría y Explicación */}
          <div className={`p-4 overflow-y-auto max-h-[35%] border-b border-slate-800 space-y-3 bg-slate-950/40 ${textSizeClass}`}>
            <div>
              <h3 className="font-bold text-indigo-400 text-sm">💡 Concepto Clave:</h3>
              <p className="text-slate-300 leading-relaxed mt-1">{activeExercise.concept}</p>
            </div>
            
            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800/80">
              <h4 className="font-bold text-emerald-400 text-xs">Explicación para tu mente inquieta:</h4>
              <p className="text-slate-300 text-xs leading-relaxed mt-1">{activeExercise.explanation}</p>
            </div>

            <div className="bg-indigo-950/30 p-2 rounded border border-indigo-900/30 text-xs flex gap-2 items-start">
              <span>🧠</span>
              <p className="text-indigo-200"><strong>Analogía Visual:</strong> {activeExercise.visualAnalogy}</p>
            </div>

            <div className="border-l-4 border-amber-500 pl-3 py-1 bg-amber-500/5">
              <h4 className="font-bold text-amber-400 text-xs uppercase tracking-wide">La Tarea:</h4>
              <p className="text-slate-200 text-sm font-semibold mt-0.5">{activeExercise.task}</p>
            </div>
          </div>

          {/* Editor de código Java */}
          <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 font-mono relative">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900 text-xs text-slate-400 font-mono border-b border-slate-800">
              <span>Main.java</span>
              <button 
                onClick={() => setCode(activeExercise.initialCode)} 
                className="text-[10px] hover:text-white bg-slate-800 px-2 py-0.5 rounded transition"
              >
                Resetear Código
              </button>
            </div>

            {/* Simulación de Líneas y Editor */}
            <div className="flex-1 flex overflow-hidden">
              <div className="w-12 bg-slate-900/50 p-2 text-right text-slate-600 text-xs select-none border-r border-slate-800">
                {Array.from({ length: 15 }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className={`flex-1 p-3 bg-transparent resize-none focus:outline-none font-mono text-sm leading-relaxed ${
                  isDyslexiaFont ? 'tracking-wider leading-loose text-base' : ''
                }`}
                spellCheck="false"
                placeholder="Escribe tu código Java aquí..."
              />
            </div>

            {/* BOTÓN VALIDAR CÓDIGO */}
            <div className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2 items-center justify-between">
              <span className="text-xs text-slate-400">
                Puntaje: <strong className="text-indigo-400">{activeExercise.xp} XP</strong>
              </span>
              <button
                onClick={handleValidateCode}
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 hover:scale-105 active:scale-95 transition text-white font-bold rounded-lg shadow-lg flex items-center gap-1 text-sm"
              >
                🚀 ¡Validar Código!
              </button>
            </div>
          </div>
        </section>

        {/* PANEL DERECHO: COPILOTO IA (Columna de 4) */}
        <section className={`lg:col-span-4 flex flex-col overflow-hidden ${
          useHighContrast ? 'bg-zinc-950 border-yellow-300' : 'bg-slate-900'
        }`}>
          {/* Header del Copiloto */}
          <div className="p-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <div>
                <h3 className="font-bold text-sm">Copiloto Inteligente JavaTutor</h3>
                <p className="text-[10px] text-slate-400">Optimizado para TDAH & Dislexia</p>
              </div>
            </div>
            <span className="text-xs bg-indigo-900 text-indigo-200 px-2 py-0.5 rounded font-black font-mono">Gemini 2.5</span>
          </div>

          {/* Sugerencias Rápidas de un Clic para Dislexia/TDAH */}
          <div className="p-3 border-b border-slate-800 bg-slate-950/40 flex flex-wrap gap-1.5">
            <button
              onClick={askForDyslexiaCheck}
              className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-200 px-2 py-1 rounded-full border border-slate-700 font-semibold"
              title="Analiza si tu código tiene fallas ortográficas, mayúsculas ausentes o puntos y coma faltantes"
            >
              🔍 ¿Tengo errores de dislexia/sintaxis?
            </button>
            <button
              onClick={askForStepByStep}
              className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-200 px-2 py-1 rounded-full border border-slate-700 font-semibold"
            >
              🪜 Dame pista paso a paso
            </button>
            <button
              onClick={askForAnalogy}
              className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-200 px-2 py-1 rounded-full border border-slate-700 font-semibold"
            >
              🦄 Explícame con analogías
            </button>
          </div>

          {/* Registro del Chat */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {chatLog.map((chat, idx) => (
              <div
                key={idx}
                className={`flex flex-col max-w-[85%] rounded-lg p-3 ${
                  chat.sender === 'ai'
                    ? 'bg-indigo-950/60 border border-indigo-900/40 mr-auto text-slate-100'
                    : 'bg-indigo-600 ml-auto text-white'
                } ${isDyslexiaFont ? 'tracking-wider leading-relaxed text-base' : 'text-sm'}`}
              >
                <span className="text-[9px] font-bold uppercase tracking-wider mb-1 text-indigo-300">
                  {chat.sender === 'ai' ? '🤖 JavaTutor AI' : '👤 Tú'}
                </span>
                
                {/* Visualizador de Markdown muy simple */}
                <div className="whitespace-pre-wrap leading-relaxed">
                  {chat.text}
                </div>
              </div>
            ))}
            
            {isAiLoading && (
              <div className="bg-slate-950/40 mr-auto max-w-[80%] rounded-lg p-3 border border-slate-800 flex items-center gap-2 text-xs text-slate-400">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.4s]"></span>
                <span>Copiloto analizando sintaxis...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input del Chat */}
          <div className="p-3 bg-slate-950 border-t border-slate-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!chatInput.trim()) return;
                sendToGemini(chatInput);
                setChatInput('');
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Pregúntale al copiloto... (ej: ¿por qué no compila?)"
                className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 px-3 py-2 rounded-lg font-bold text-xs text-white"
              >
                Preguntar
              </button>
            </form>
          </div>
        </section>

      </main>

      {/* MODAL DE CELEBRACIÓN (Dopamina pura para el TDAH) */}
      {isCelebrationOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-slate-900 border-2 border-emerald-500 p-8 rounded-2xl max-w-sm w-full text-center shadow-2xl space-y-5">
            <div className="text-6xl animate-bounce">🏆</div>
            
            <div className="space-y-1">
              <h3 className="text-2xl font-black text-emerald-400">¡EJERCICIO LOGRADO!</h3>
              <p className="text-sm text-slate-300">Tu cerebro lógico ha descifrado el problema.</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-around">
              <div>
                <span className="text-[10px] text-slate-400 block font-bold uppercase">Recompensa</span>
                <span className="text-lg font-black text-amber-400 font-mono">+{activeExercise.xp} XP</span>
              </div>
              <div className="w-px bg-slate-800"></div>
              <div>
                <span className="text-[10px] text-slate-400 block font-bold uppercase">Racha Actual</span>
                <span className="text-lg font-black text-orange-400 font-mono">🔥 {streak}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCelebrationOpen(false);
                // Pasar al siguiente ejercicio automáticamente
                if (currentIdx < EXERCISES.length - 1) {
                  setCurrentIdx(currentIdx + 1);
                }
              }}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 active:scale-95 transition-all text-white font-black rounded-xl text-sm"
            >
              ¡Siguiente Ejercicio! ➡️
            </button>
          </div>
        </div>
      )}

    </div>
  );
}