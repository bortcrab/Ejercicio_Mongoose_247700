import { conectar, desconectar } from './config/db.js';
import ProductoDAO from './daos/ProductoDAO.js';
import VentaDAO from './daos/VentaDAO.js';

async function main() {
    try {
        // Nos conectamos a la base de datos.
        await conectar().then(() => console.log('Conexion establecida con exito')).catch((err) => console.error(err));

        // Creación de productos.
        let respGalletas = await ProductoDAO.crearProducto({ nombre: 'Galletas', precio: 17.90, cantidad: 1000 });
        console.log('Producto insertado:', respGalletas);
        let respSabritas = await ProductoDAO.crearProducto({ nombre: 'Sabritas', precio: 20.90, cantidad: 1000 });
        let respCocaCola = await ProductoDAO.crearProducto({ nombre: 'Coca cola', precio: 25.90, cantidad: 1000 });
        let respPaleta = await ProductoDAO.crearProducto({ nombre: 'Paleta', precio: 1, cantidad: 1000 });

        // Obtenemos un producto por ID.
        let producto = await ProductoDAO.obtenerProductoPorId(respGalletas._id);
        console.log('Producto encontrado: ', producto);
        // Obtenemos todos los productos.
        let productos = await ProductoDAO.obtenerProductos();
        console.log('Listado de productos: ', productos);
        // Editamos un producto por ID.
        let productoEditado = await ProductoDAO.actualizarProductoPorId(producto._id, { nombre: 'Galletas', precio: 25.50, cantidad: 900 });
        console.log('Producto editado: ', productoEditado);
        // Eliminamos un producto por ID.
        let productoEliminado = await ProductoDAO.eliminarProductoPorId(respSabritas._id);
        console.log('Producto eliminado: ', productoEliminado);


        // Creamos una venta.
        const ventaInicial = await VentaDAO.crearVenta({ total: 0, iva: 0, productosVenta: [] });
        console.log('Venta Creada:', ventaInicial._id);

        // Agregamos varios productos a una venta.
        let ventaConProductos = await VentaDAO.agregaProductosAVenta(ventaInicial._id, [
            { idProducto: respGalletas._id, descripcion: respGalletas.nombre, precioVenta: respGalletas.precio, cantidad: 2 },
            { idProducto: respPaleta._id, descripcion: respPaleta.nombre, precioVenta: respPaleta.precio, cantidad: 5 }
        ]);
        console.log('Se han agregado productos a la venta.');

        // Obtenemos una venta por ID.
        const ventaEncontrada = await VentaDAO.obtenerVentaPorId(ventaConProductos._id);
        console.log('Venta encontrada por ID:', ventaEncontrada);

        // Actualizamos el total y el IVA de la venta.
        // reduce() lo usé para sumar el subtotal de cada producto para obtener el total de la venta.
        let nuevoTotal = ventaEncontrada.productosVenta.reduce((acumulado, producto) => acumulado + producto.subtotal, 0);
        let nuevoIVA = nuevoTotal * 0.16; // Calculamos el IVA.
        // Actualizamos la venta.
        const ventaActualizada = await VentaDAO.actualizarVentaPorId(ventaEncontrada._id, { total: nuevoTotal, iva: nuevoIVA });
        console.log('Venta actualizada:', ventaActualizada);

        // Creamos otra venta.
        await VentaDAO.crearVenta({ total: 50.0, iva: 8.0, productosVenta: [] });
        // Obtenemos todas las ventas.
        const ventas = await VentaDAO.obtenerVentas();
        console.log('Listado de ventas:', ventas);

        // Eliminamos una venta.
        const ventaEliminada = await VentaDAO.eliminarVentaPorId(ventaActualizada._id);
        console.log(`Venta eliminada: ${ventaEliminada._id}`);

        await desconectar().then(() => console.log('\nDesconexion realizada con exito')).catch((err) => console.error(err));
    } catch (error) {
        console.error(error);
    }
}

main();
