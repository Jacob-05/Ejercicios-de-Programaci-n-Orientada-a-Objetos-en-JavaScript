class Coche {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    mostrarInfo() {
        return `${this.marca} ${this.modelo} (${this.año})`;
    }

    esAntiguo() {
        return this.año < 2000;
    }

    esDeLujo() {
        const marcasLujo = ["Mercedes", "BMW", "Audi"];
        return marcasLujo.includes(this.marca);
    }
}

// Ejercicio 2: Clase Rectángulo
class Rectangulo {
    constructor(ancho, alto) {
        this.ancho = ancho;
        this.alto = alto;
    }

    calcularArea() {
        return this.ancho * this.alto;
    }

    calcularPerimetro() {
        return 2 * (this.ancho + this.alto);
    }

    esCuadrado() {
        return this.ancho === this.alto;
    }
}

// Ejercicio 3: Clase Persona
class Persona {
    constructor(nombre, edad, profesion) {
        this.nombre = nombre;
        this.edad = edad;
        this.profesion = profesion;
    }

    presentarse() {
        return `Hola, mi nombre es ${this.nombre}, tengo ${this.edad} años y soy ${this.profesion}.`;
    }

    esMayorDeEdad() {
        return this.edad >= 18;
    }
}

// Pruebas de todos los ejercicios
console.log("=== EJERCICIOS DE PROGRAMACIÓN ORIENTADA A OBJETOS ===");

console.log("\n--- EJERCICIO 1: COCHE ---");
const coche1 = new Coche("BMW", "X5", 1998);
console.log("Información:", coche1.mostrarInfo());
console.log("Es antiguo:", coche1.esAntiguo());
console.log("Es de lujo:", coche1.esDeLujo());

console.log("\n--- EJERCICIO 2: RECTÁNGULO ---");
const rectangulo1 = new Rectangulo(5, 3);
const cuadrado1 = new Rectangulo(4, 4);

console.log("Rectángulo 5x3:");
console.log("Área:", rectangulo1.calcularArea());
console.log("Perímetro:", rectangulo1.calcularPerimetro());
console.log("Es cuadrado:", rectangulo1.esCuadrado());

console.log("\nCuadrado 4x4:");
console.log("Área:", cuadrado1.calcularArea());
console.log("Perímetro:", cuadrado1.calcularPerimetro());
console.log("Es cuadrado:", cuadrado1.esCuadrado());

console.log("\n--- EJERCICIO 3: PERSONA ---");
const persona1 = new Persona("Ana García", 25, "Ingeniera");
const persona2 = new Persona("Luis Martín", 16, "Estudiante");

console.log("Persona 1:");
console.log(persona1.presentarse());
console.log("Es mayor de edad:", persona1.esMayorDeEdad());

console.log("\nPersona 2:");
console.log(persona2.presentarse());
console.log("Es mayor de edad:", persona2.esMayorDeEdad());




class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    hacerSonido() {
        return "Hace un sonido genérico";
    }
}

class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza;
    }

    hacerSonido() {
        return "¡Guau! ¡Guau!";
    }
}

class Gato extends Animal {
    constructor(nombre, color) {
        super(nombre);
        this.color = color;
    }

    hacerSonido() {
        return "¡Miau! ¡Miau!";
    }
}


console.log("\n--- EJERCICIO 4: HERENCIA CON ANIMAL ---");
const animal1 = new Animal("Animal Genérico");
const perro1 = new Perro("Rex", "Pastor Alemán");
const gato1 = new Gato("Mittens", "Naranja");

console.log("Animal genérico:");
console.log("Nombre:", animal1.nombre);
console.log("Sonido:", animal1.hacerSonido());

console.log("\nPerro:");
console.log("Nombre:", perro1.nombre);
console.log("Raza:", perro1.raza);
console.log("Sonido:", perro1.hacerSonido());

console.log("\nGato:");
console.log("Nombre:", gato1.nombre);
console.log("Color:", gato1.color);
console.log("Sonido:", gato1.hacerSonido());



class CuentaBancaria {
    constructor(titular, saldoInicial = 0) {
        this.titular = titular;
        this.saldo = saldoInicial;
    }

    depositar(cantidad) {
        if (cantidad > 0) {
            this.saldo += cantidad;
            return `Se depositaron $${cantidad}. Nuevo saldo: $${this.saldo}`;
        } else {
            return "Error: La cantidad a depositar debe ser mayor a 0";
        }
    }

    retirar(cantidad) {
        if (cantidad > 0) {
            if (this.saldo >= cantidad) {
                this.saldo -= cantidad;
                return `Se retiraron $${cantidad}. Nuevo saldo: $${this.saldo}`;
            } else {
                return `Error: Saldo insuficiente. Saldo actual: $${this.saldo}`;
            }
        } else {
            return "Error: La cantidad a retirar debe ser mayor a 0";
        }
    }

    mostrarSaldo() {
        return `Titular: ${this.titular} | Saldo actual: $${this.saldo}`;
    }
}


console.log("\n--- EJERCICIO 5: CUENTA BANCARIA ---");
const cuenta1 = new CuentaBancaria("María López", 1000);
const cuenta2 = new CuentaBancaria("Carlos Ruiz");

console.log("Cuenta 1 - Estado inicial:");
console.log(cuenta1.mostrarSaldo());

console.log("\nOperaciones en Cuenta 1:");
console.log(cuenta1.depositar(500));
console.log(cuenta1.retirar(200));
console.log(cuenta1.retirar(2000)); 
console.log(cuenta1.depositar(-100)); 

console.log("\nCuenta 2 - Estado inicial:");
console.log(cuenta2.mostrarSaldo());

console.log("\nOperaciones en Cuenta 2:");
console.log(cuenta2.depositar(300));
console.log(cuenta2.retirar(50));
console.log(cuenta2.mostrarSaldo());

