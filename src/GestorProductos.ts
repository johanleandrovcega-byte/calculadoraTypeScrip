class Producto {
    constructor(
        public id: number,
        public nombre: string,
        public precio: number,
        public stock: number
    ) {}
}

class Inventario {
    private productos: Producto[] = [];

    agregar(producto: Producto): void {
        this.productos.push(producto);
    }

    buscarPorNombre(nombre: string): Producto[] {
        return this.productos.filter(p =>
            p.nombre.toLowerCase().includes(nombre.toLowerCase())
        );
    }

    listar(): Producto[] {
        return this.productos;
    }

    calcularValorTotal(): number {
        return this.productos.reduce((total, p) => {
            return total + (p.precio * p.stock);
        }, 0);
    }
}

// Uso
const inventario = new Inventario();

inventario.agregar(new Producto(1, "Laptop", 2000, 3));
inventario.agregar(new Producto(2, "Mouse", 50, 10));

console.log(inventario.listar());
console.log(inventario.buscarPorNombre("lap"));
console.log("Total:", inventario.calcularValorTotal());
