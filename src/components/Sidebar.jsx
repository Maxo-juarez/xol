function Sidebar({ usuario, vista, setVista, productos, cerrarSesion }) {


    const menu = [

    {
        nombre: "Dashboard",
        vista: "dashboard",
        roles: ["admin", "editor"]
    },

    {
        nombre: `Productos (${productos.length})`,
        vista: "productos",
        roles: ["admin", "editor"]
    },

    {
        nombre: "Mensajes",
        vista: "mensajes",
        roles: ["admin", "editor"]
    },

    {
        nombre: "Usuarios",
        vista: "usuarios",
        roles: ["admin"]
    },

    {
        nombre: "Reportes",
        vista: "reportes",
        roles: ["admin"]
    },

    {
        nombre: "Ventas",
        vista: "ventas",
        roles: ["admin"]
    },

    {
        nombre: "Configuración",
        vista: "configuracion",
        roles: ["admin"]
    }

];
    return (

        <aside className="sidebar">

            <h1>XOL ADMIN</h1>

            <ul>

                {
    menu
        .filter(opcion =>
            opcion.roles.includes(usuario.rol)
        )
        .map(opcion => (

            <li
                key={opcion.vista}
                onClick={() => setVista(opcion.vista)}
                className={
                    vista === opcion.vista
                        ? "activo"
                        : ""
                }
            >

                {opcion.nombre}

            </li>

        ))
}


            </ul>

            <button
                className="logout-btn"
                onClick={cerrarSesion}
            >
                Cerrar Sesión
            </button>

        </aside>

    );

}

export default Sidebar;