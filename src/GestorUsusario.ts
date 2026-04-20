interface Usuario {
    id: number;
    nombre: string;
    correo: string;
    activo: boolean;
}

class UsuarioService {
    private usuarios: Usuario[] = [];

    crear(usuario: Usuario): void {
        this.usuarios.push(usuario);
    }

    desactivar(id: number): void {
        const usuario = this.usuarios.find(u => u.id === id);
        if (usuario) {
            usuario.activo = false;
        }
    }

    listarActivos(): Usuario[] {
        return this.usuarios.filter(u => u.activo);
    }
}


const servicio = new UsuarioService();

servicio.crear({ id: 1, nombre: "Juan", correo: "juan@mail.com", activo: true });
servicio.crear({ id: 2, nombre: "Ana", correo: "ana@mail.com", activo: true });

servicio.desactivar(1);

console.log(servicio.listarActivos());
