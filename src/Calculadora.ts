class Calculadora {
 sumar(a: number, b:number) : number {
  return a + b;
 } 
 restar (a: number, b:number) : number {
  return a - b;
 }
 multiplicar (a: number, b:number) : number {
  return a * b;
 }
 dividir (a: number, b:number) : number {
  if (b === 0) {
   throw new Error("No se puede dividir por cero");
  }
  return a / b;     
}
calcular(Operacion: string, a: number, b: number) : number {
    switch (Operacion) {
        case "sumar":
            return this.sumar(a, b);
        case "restar":
            return this.restar(a, b);
        case "multiplicar":
            return this.multiplicar(a, b);
        case "dividir":
            return this.dividir(a, b);
        default:
            throw new Error("Operación no válida");
        }
    }
}
