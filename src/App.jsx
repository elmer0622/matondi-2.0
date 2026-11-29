import React, { useState } from 'react';
import { 
  Users, Truck, ShoppingCart, Database, FileSpreadsheet, 
  Shield, Send, Plus, Package, UserCheck, Lock, BarChart3, RotateCcw, ClipboardList, Compass, X, History, Trash2, Edit3, Eye, FileText, Map, LogOut, CheckCircle2 
} from 'lucide-react';
import * as XLSX from 'xlsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('pc');
  const [pcSubTab, setPcSubTab] = useState('usuarios');
  
  // Aviso compacto con el diseño de la aplicación
  const [avisoProceso, setAvisoProceso] = useState(null);

  const mostrarAviso = (mensaje) => {
    setAvisoProceso(mensaje);
    setTimeout(() => {
      setAvisoProceso((prev) => (prev === mensaje ? null : prev));
    }, 3200);
  };

  // Control de Autenticación Módulo PC (Admin clave: elmer0585)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [usuarioActual, setUsuarioActual] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Control de Autenticación Módulo Móvil
  const [isMobileLoggedIn, setIsMobileLoggedIn] = useState(false);
  const [mobileUser, setMobileUser] = useState(null);
  const [mobileEmail, setMobileEmail] = useState('');
  const [mobilePass, setMobilePass] = useState('');

  // Control de Ventanas Emergentes (Modales)
  const [modalAbierto, setModalAbierto] = useState(null); 
  const [rutaEditando, setRutaEditando] = useState(null);
  const [clienteEditando, setClienteEditando] = useState(null);
  const [productoEditando, setProductoEditando] = useState(null);

  // Base de datos de Usuarios
  const [usuariosSistema, setUsuariosSistema] = useState([
    { id: 'USR-01', nombre: 'Administrador Principal', email: 'admin@matondi.com', password: 'elmer0585', rol: 'Administrador', vehiculo: 'N/A', estado: 'Activo' },
    { id: 'USR-02', nombre: 'José Arteta Repartidor', email: 'jose@matondi.com', password: '123', rol: 'Repartidor', vehiculo: 'Camión 1', estado: 'Activo' }
  ]);
  const [nuevoUsuario, setNuevoUsuario] = useState({ nombre: '', email: '', password: '', rol: 'Repartidor', vehiculo: '' });

  // Rutas y Municipios de Distribución
  const [rutas, setRutas] = useState([
    { id: 'RUT-01', nombre: 'Ruta Atlántico R1', ciudad: 'Barranquilla', departamento: 'Atlántico', municipios: ['Sabanagrande', 'Santo Tomás', 'Palmar de Varela'], googleMaps: 'https://maps.google.com/?q=10.7412,-74.7541', estado: 'Activa' },
    { id: 'RUT-02', nombre: 'Ruta Centro R2', ciudad: 'Barranquilla', departamento: 'Atlántico', municipios: ['Sabanalarga', 'Baranoa', 'Polonuevo'], googleMaps: 'https://maps.google.com/?q=10.6300,-74.9200', estado: 'Activa' },
    { id: 'RUT-03', nombre: 'Ruta Barranquilla & Galapa R3', ciudad: 'Barranquilla', departamento: 'Atlántico', municipios: ['Barranquilla', 'Galapa'], googleMaps: 'https://maps.google.com/?q=10.9960,-74.7800', estado: 'Activa' }
  ]);
  const [nuevaRuta, setNuevaRuta] = useState({ nombre: '', ciudad: 'Barranquilla', departamento: 'Atlántico', municipioInput: '', municipios: [], googleMaps: '' });

  // Base de datos de Clientes y variable externa para filtrar por municipio
  const [clientes, setClientes] = useState([
    { id: 'CLI-01', nombre: 'Tienda y Granero San Martín', municipio: 'Sabanagrande', zona: 'R1', direccion: 'Principal', lat: '', lng: '', estado: 'Pendiente' },
    { id: 'CLI-02', nombre: 'Tienda la ventanita', municipio: 'Sabanagrande', zona: 'R1', direccion: 'Cll 12 Kr 3', lat: '', lng: '', estado: 'Pendiente' },
    { id: 'CLI-03', nombre: 'Tienda los trupillos', municipio: 'Palmar de Varela', zona: 'R1', direccion: 'Principal', lat: '', lng: '', estado: 'Pendiente' },
    { id: 'CLI-04', nombre: 'Tienda El económico', municipio: 'Palmar de Varela', zona: 'R1', direccion: 'Principal', lat: '', lng: '', estado: 'Pendiente' },
    { id: 'CLI-05', nombre: 'Tienda las palmeras de la 42', municipio: 'Barranquilla', zona: 'R3', direccion: 'Calle 42 #7', lat: '', lng: '', estado: 'Pendiente' }
  ]);
  const [filtroMunicipioCliente, setFiltroMunicipioCliente] = useState('');
  const [nuevoCliente, setNuevoCliente] = useState({ nombre: '', zona: 'R1', municipio: 'Sabanagrande', direccion: '', lat: '', lng: '' });

  // Catálogo de Productos Oficiales (Bebidas)
  const [productos, setProductos] = useState([
    { id: 'PROD-01', nombre: 'ARROZ TRADICIONAL', presentacion: '1000', precio: 8000 },
    { id: 'PROD-02', nombre: 'ARROZ KOLA', presentacion: '1000', precio: 8000 },
    { id: 'PROD-03', nombre: 'COROZO', presentacion: '1000', precio: 7500 },
    { id: 'PROD-04', nombre: 'AVENA TRADICIONAL', presentacion: '1000', precio: 7500 }
  ]);
  const [nuevoProd, setNuevoProd] = useState({ nombre: '', presentacion: '1000', precio: '' });

  // Cargues Diarios / Despachos
  const [carguesDiarios, setCarguesDiarios] = useState([]);
  const [cargueForm, setCargueForm] = useState({
    repartidorId: '',
    rutaNombre: '',
    dineroBase: '',
    dineroManana: '',
    dineroTarde: '',
    items: [
      { prodId: 'PROD-01', cantidadCargadas: '', cantidadRegresadas: 0, precioUnitario: 8000 }
    ]
  });

  // Ventas y Gastos de Ruta
  const [ventas, setVentas] = useState([]);
  const [gastosRuta, setGastosRuta] = useState([]);
  const [nuevoGasto, setNuevoGasto] = useState({ 
    rutaNombre: '', 
    empleado: '', 
    tipo: 'COMBUSTIBLE', 
    valor: '', 
    concepto: '', 
    metodo: 'EFECTIVO' 
  });
  const [cierresHistoricos, setCierresHistoricos] = useState([]);
  const [cierresEnviadosMovil, setCierresEnviadosMovil] = useState([]);

  // Estados de formularios en Calle / Móvil
  const [municipioSel, setMunicipioSel] = useState('');
  const [clienteSel, setClienteSel] = useState('');
  const [prodSel, setProdSel] = useState('');
  const [cantVendida, setCantVendida] = useState(1);
  const [nuevaDeuda, setNuevaDeuda] = useState(0);
  const [cambiosItem, setCambiosItem] = useState(0);
  const [muestrasItem, setMuestrasItem] = useState(0);
  const [metodoPago, setMetodoPago] = useState('Efectivo');
  const [motivoNoVenta, setMotivoNoVenta] = useState('');

  const sanitizeStr = (str) => String(str).replace(/[<>]/g, '');

  const handleLogin = (e) => {
    e.preventDefault();
    const emailTrim = loginEmail.trim().toLowerCase();
    let found = usuariosSistema.find(u => u.email.toLowerCase() === emailTrim);
    
    if (emailTrim === 'admin@matondi.com' && loginPass !== 'elmer0585') {
      return mostrarAviso('Contraseña de administrador incorrecta.');
    }

    if (!found) {
      const esAdmin = emailTrim.includes('admin') || emailTrim === '';
      found = {
        id: `USR-${Date.now()}`,
        nombre: esAdmin ? 'Administrador Principal' : 'Repartidor Autorizado',
        email: emailTrim || 'admin@matondi.com',
        password: loginPass,
        rol: esAdmin ? 'Administrador' : 'Repartidor',
        vehiculo: esAdmin ? 'N/A' : 'Vehículo Ruta',
        estado: 'Activo'
      };
      setUsuariosSistema([...usuariosSistema, found]);
    }

    if (found.estado !== 'Activo') return mostrarAviso('ACCESO DENEGADO: Cuenta desactivada.');

    setUsuarioActual(found);
    setIsLoggedIn(true);
    setPcSubTab(found.rol === 'Administrador' ? 'usuarios' : 'cargueview');
    mostrarAviso('Sesión iniciada correctamente.');
  };

  const handleMobileLogin = (e) => {
    e.preventDefault();
    const emailTrim = mobileEmail.trim().toLowerCase();
    let found = usuariosSistema.find(u => u.email.toLowerCase() === emailTrim);

    if (!found) {
      found = {
        id: `USR-${Date.now()}`,
        nombre: emailTrim.includes('admin') ? 'Administrador en Ruta' : 'Repartidor Autorizado',
        email: emailTrim,
        password: mobilePass,
        rol: emailTrim.includes('admin') ? 'Administrador' : 'Repartidor',
        vehiculo: 'Vehículo Móvil',
        estado: 'Activo'
      };
      setUsuariosSistema([...usuariosSistema, found]);
    }

    if (found.estado !== 'Activo') return mostrarAviso('ACCESO DENEGADO: Cuenta desactivada.');

    setMobileUser(found);
    setIsMobileLoggedIn(true);
    mostrarAviso('Acceso móvil habilitado.');
  };

  const cerrarSesion = () => {
    setIsLoggedIn(false);
    setUsuarioActual(null);
    setLoginEmail('');
    setLoginPass('');
    mostrarAviso('Sesión cerrada.');
  };

  const cerrarSesionMovil = () => {
    setIsMobileLoggedIn(false);
    setMobileUser(null);
    setMobileEmail('');
    setMobilePass('');
    mostrarAviso('Sesión móvil cerrada.');
  };

  const alternarEstadoUsuario = (idUsr) => {
    if (idUsr === 'USR-01') return mostrarAviso('No se puede desactivar al Administrador Principal.');
    setUsuariosSistema(usuariosSistema.map(u => u.id === idUsr ? { ...u, estado: u.estado === 'Activo' ? 'Inactivo' : 'Activo' } : u));
    mostrarAviso('Estado de usuario actualizado.');
  };

  const agregarUsuarioSistema = () => {
    if (!nuevoUsuario.nombre || !nuevoUsuario.email) return mostrarAviso('Completa los campos obligatorios.');
    const usr = {
      id: `USR-0${usuariosSistema.length + 1}`,
      nombre: sanitizeStr(nuevoUsuario.nombre),
      email: sanitizeStr(nuevoUsuario.email.trim()),
      password: sanitizeStr(nuevoUsuario.password || '123'),
      rol: nuevoUsuario.rol,
      vehiculo: sanitizeStr(nuevoUsuario.vehiculo || 'Ruta General'),
      estado: 'Activo'
    };
    setUsuariosSistema([...usuariosSistema, usr]);
    setNuevoUsuario({ nombre: '', email: '', password: '', rol: 'Repartidor', vehiculo: '' });
    setModalAbierto(null);
    mostrarAviso('Usuario registrado.');
  };

  const agregarMunicipioANuevaRuta = () => {
    if (!nuevaRuta.municipioInput) return;
    setNuevaRuta({
      ...nuevaRuta,
      municipios: [...nuevaRuta.municipios, sanitizeStr(nuevaRuta.municipioInput)],
      municipioInput: ''
    });
  };

  const agregarRuta = () => {
    if (!nuevaRuta.nombre || nuevaRuta.municipios.length === 0) return mostrarAviso('Indica nombre y al menos un municipio.');
    const rut = {
      id: `RUT-0${rutas.length + 1}`,
      nombre: sanitizeStr(nuevaRuta.nombre),
      ciudad: sanitizeStr(nuevaRuta.ciudad || 'Barranquilla'),
      departamento: sanitizeStr(nuevaRuta.departamento || 'Atlántico'),
      municipios: [...nuevaRuta.municipios],
      googleMaps: sanitizeStr(nuevaRuta.googleMaps || 'https://maps.google.com'),
      estado: 'Activa'
    };
    setRutas([...rutas, rut]);
    setNuevaRuta({ nombre: '', ciudad: 'Barranquilla', departamento: 'Atlántico', municipioInput: '', municipios: [], googleMaps: '' });
    setModalAbierto(null);
    mostrarAviso('Ruta creada.');
  };

  const guardarEdicionRuta = () => {
    if (!rutaEditando) return;
    setRutas(rutas.map(r => r.id === rutaEditando.id ? rutaEditando : r));
    setModalAbierto(null);
    setRutaEditando(null);
    mostrarAviso('Ruta actualizada.');
  };

  const cambiarEstadoRuta = (idRuta) => {
    setRutas(rutas.map(r => r.id === idRuta ? { ...r, estado: r.estado === 'Activa' ? 'Inactiva' : 'Activa' } : r));
    mostrarAviso('Estado de ruta actualizado.');
  };

  const agregarCliente = () => {
    if (!nuevoCliente.nombre || !nuevoCliente.direccion) return mostrarAviso('Completa los campos obligatorios.');
    const cli = {
      id: `CLI-${Date.now()}`,
      nombre: sanitizeStr(nuevoCliente.nombre),
      zona: nuevoCliente.zona,
      municipio: sanitizeStr(nuevoCliente.municipio || 'Sabanagrande'),
      direccion: sanitizeStr(nuevoCliente.direccion),
      lat: nuevoCliente.lat || '',
      lng: nuevoCliente.lng || '',
      estado: 'Pendiente'
    };
    setClientes([...clientes, cli]);
    setNuevoCliente({ nombre: '', zona: 'R1', municipio: 'Sabanagrande', direccion: '', lat: '', lng: '' });
    setModalAbierto(null);
    mostrarAviso('Establecimiento guardado.');
  };

  const guardarEdicionCliente = () => {
    if (!clienteEditando) return;
    setClientes(clientes.map(c => c.id === clienteEditando.id ? {
      ...clienteEditando,
      nombre: sanitizeStr(clienteEditando.nombre),
      zona: sanitizeStr(clienteEditando.zona),
      municipio: sanitizeStr(clienteEditando.municipio),
      direccion: sanitizeStr(clienteEditando.direccion)
    } : c));
    setModalAbierto(null);
    setClienteEditando(null);
    mostrarAviso('Establecimiento actualizado.');
  };

  const guardarGeolocalizacionCliente = () => {
    if (!clienteEditando) return;
    setClientes(clientes.map(c => c.id === clienteEditando.id ? clienteEditando : c));
    setModalAbierto(null);
    setClienteEditando(null);
    mostrarAviso('Coordenadas GPS guardadas.');
  };

  const agregarProducto = () => {
    if (!nuevoProd.nombre || !nuevoProd.precio) return mostrarAviso('Completa los datos del producto.');
    const prod = {
      id: `PROD-0${productos.length + 1}`,
      nombre: sanitizeStr(nuevoProd.nombre),
      presentacion: sanitizeStr(nuevoProd.presentacion || '1000'),
      precio: Number(nuevoProd.precio)
    };
    setProductos([...productos, prod]);
    setNuevoProd({ nombre: '', presentacion: '1000', precio: '' });
    setModalAbierto(null);
    mostrarAviso('Producto agregado.');
  };

  const guardarEdicionProducto = () => {
    if (!productoEditando) return;
    setProductos(productos.map(p => p.id === productoEditando.id ? productoEditando : p));
    setModalAbierto(null);
    setProductoEditando(null);
    mostrarAviso('Producto actualizado.');
  };

  const agregarItemCargueForm = () => {
    const idsYaUsados = cargueForm.items.map(i => i.prodId);
    const siguienteProd = productos.find(p => !idsYaUsados.includes(p.id)) || productos[0];

    setCargueForm({
      ...cargueForm,
      items: [...cargueForm.items, { prodId: siguienteProd.id, cantidadCargadas: '', cantidadRegresadas: 0, precioUnitario: siguienteProd.precio }]
    });
  };

  const actualizarItemCargueForm = (index, campo, valor) => {
    const nuevosItems = [...cargueForm.items];
    if (campo === 'prodId') {
      const prodSelObj = productos.find(p => p.id === valor);
      nuevosItems[index].prodId = valor;
      if (prodSelObj) {
        nuevosItems[index].precioUnitario = prodSelObj.precio;
      }
    } else {
      nuevosItems[index][campo] = valor === '' ? '' : Number(valor);
    }
    setCargueForm({ ...cargueForm, items: nuevosItems });
  };

  const eliminarItemCargueForm = (index) => {
    const nuevosItems = cargueForm.items.filter((_, i) => i !== index);
    setCargueForm({ ...cargueForm, items: nuevosItems });
  };

  const registrarCargueDia = () => {
    const rep = usuariosSistema.find(u => u.id === cargueForm.repartidorId);
    if (!rep) return mostrarAviso('Selecciona un responsable.');

    const rutaObj = rutas.find(r => r.nombre === cargueForm.rutaNombre);
    if (!rutaObj) return mostrarAviso('Selecciona una ruta.');

    if (cargueForm.items.length === 0) return mostrarAviso('Agrega al menos un producto.');

    const nuevoCargueRegistro = {
      id: `CARG-${Date.now()}`,
      fecha: new Date().toLocaleDateString(),
      despachadoPor: usuarioActual?.nombre || 'Administrador Principal',
      repartidorId: cargueForm.repartidorId,
      repartidorNombre: rep.nombre,
      rutaNombre: rutaObj.nombre,
      municipiosAsignados: [...rutaObj.municipios],
      dineroBase: Number(cargueForm.dineroBase) || 0,
      dineroManana: Number(cargueForm.dineroManana) || 0,
      dineroTarde: Number(cargueForm.dineroTarde) || 0,
      items: cargueForm.items.map(item => {
        const p = productos.find(prod => prod.id === item.prodId);
        const cargadas = Number(item.cantidadCargadas) || 0;
        const regresadas = Number(item.cantidadRegresadas) || 0;
        const totalSalida = Math.max(0, cargadas - regresadas);
        const precioUnit = Number(item.precioUnitario) || (p ? p.precio : 0);
        return {
          prodId: item.prodId,
          prodNombre: p ? p.nombre : 'Producto',
          presentacion: p ? p.presentacion : '1000',
          cantidadCargadas: cargadas,
          cantidadRegresadas: regresadas,
          totalSalida: totalSalida,
          cantidadActual: totalSalida,
          precioUnitario: precioUnit,
          valorLiquidado: totalSalida * precioUnit
        };
      })
    };

    setCarguesDiarios([...carguesDiarios, nuevoCargueRegistro]);
    
    setCargueForm({
      repartidorId: '',
      rutaNombre: '',
      dineroBase: '',
      dineroManana: '',
      dineroTarde: '',
      items: [
        { prodId: productos[0]?.id || '', cantidadCargadas: '', cantidadRegresadas: 0, precioUnitario: productos[0]?.precio || 0 }
      ]
    });

    mostrarAviso('Despacho registrado y formulario limpiado.');
  };

  const registrarGastoRuta = () => {
    if (!nuevoGasto.rutaNombre || !nuevoGasto.empleado || !nuevoGasto.valor || !nuevoGasto.concepto) {
      return mostrarAviso('Completa ruta, vendedor, valor y concepto.');
    }
    const gasto = {
      id: `GAST-${Date.now()}`,
      fecha: new Date().toLocaleDateString(),
      rutaNombre: sanitizeStr(nuevoGasto.rutaNombre),
      empleado: sanitizeStr(nuevoGasto.empleado),
      tipo: nuevoGasto.tipo,
      valor: Number(nuevoGasto.valor),
      concepto: sanitizeStr(nuevoGasto.concepto),
      metodo: nuevoGasto.metodo
    };
    setGastosRuta([...gastosRuta, gasto]);
    setNuevoGasto({ 
      rutaNombre: '', 
      empleado: '', 
      tipo: 'COMBUSTIBLE', 
      valor: '', 
      concepto: '', 
      metodo: 'EFECTIVO' 
    });
    mostrarAviso('Gasto guardado en registros.');
  };

  const registrarVenta = () => {
    if (!municipioSel) return mostrarAviso('Selecciona un municipio.');
    if (!clienteSel) return mostrarAviso('Selecciona un establecimiento.');
    if (!prodSel) return mostrarAviso('Selecciona un producto.');

    const cli = clientes.find(c => c.id === clienteSel);
    const prod = productos.find(p => p.id === prodSel);
    const repId = mobileUser ? mobileUser.id : 'USR-02';

    const cargueActivo = carguesDiarios.find(c => c.repartidorId === repId || c.repartidorNombre.toLowerCase() === mobileUser?.nombre.toLowerCase());
    if (!cargueActivo) return mostrarAviso('No tienes un cargue asignado hoy.');

    const itemCargue = cargueActivo.items.find(i => i.prodId === prodSel);
    if (!itemCargue || itemCargue.cantidadActual < cantVendida) return mostrarAviso('Inventario insuficiente.');

    const stockRestante = itemCargue.cantidadActual - Number(cantVendida);
    const precioVenta = itemCargue.precioUnitario || prod.precio;
    const nuevaVenta = {
      id: `VEN-${Date.now()}`,
      clienteId: clienteSel,
      clienteNombre: cli ? cli.nombre : 'Establecimiento',
      ruta: cargueActivo.rutaNombre,
      municipio: cli ? cli.municipio : municipioSel,
      vendedorId: repId,
      vendedorNombre: mobileUser ? mobileUser.nombre : 'Repartidor',
      prodId: prodSel,
      prodNombre: prod.nombre,
      cantidad: Number(cantVendida),
      nuevaDeuda: Number(nuevaDeuda) || 0,
      cambios: Number(cambiosItem) || 0,
      muestras: Number(muestrasItem) || 0,
      precio: precioVenta,
      total: precioVenta * Number(cantVendida),
      metodo: metodoPago,
      fecha: new Date().toLocaleDateString(),
      hora: new Date().toLocaleTimeString()
    };

    setVentas([...ventas, nuevaVenta]);

    setCarguesDiarios(carguesDiarios.map(c => {
      if (c.id === cargueActivo.id) {
        return {
          ...c,
          items: c.items.map(i => i.prodId === prodSel ? { ...i, cantidadActual: stockRestante } : i)
        };
      }
      return c;
    }));

    setClientes(clientes.map(c => c.id === clienteSel ? { ...c, estado: 'Visitado' } : c));
    setCantVendida(1);
    setNuevaDeuda(0);
    setCambiosItem(0);
    setMuestrasItem(0);

    if (stockRestante === 0) {
      mostrarAviso(`Venta registrada. Sin stock de ${itemCargue.prodNombre}.`);
    } else {
      mostrarAviso('Venta registrada correctamente.');
    }
  };

  const registrarNoVenta = () => {
    if (!clienteSel || !motivoNoVenta) return mostrarAviso('Selecciona establecimiento y motivo.');
    setClientes(clientes.map(c => c.id === clienteSel ? { ...c, estado: 'Visitado (No Venta)', motivo: sanitizeStr(motivoNoVenta) } : c));
    setMotivoNoVenta('');
    mostrarAviso('Visita sin venta registrada.');
  };

  const enviarCierreMovil = () => {
    const ventasMovil = ventas.filter(v => v.vendedorId === mobileUser?.id);
    if (ventasMovil.length === 0) return mostrarAviso('No tienes ventas para enviar.');

    const reporteMovil = {
      idEnvio: `ENVIO-${Date.now()}`,
      vendedorId: mobileUser.id,
      vendedorNombre: mobileUser.nombre,
      fecha: new Date().toLocaleDateString(),
      totalVendido: ventasMovil.reduce((acc, v) => acc + v.total, 0),
      ventas: [...ventasMovil]
    };

    setCierresEnviadosMovil([...cierresEnviadosMovil, reporteMovil]);
    mostrarAviso('Cierre enviado al administrador.');
  };

  const ejecutarCierreGeneral = () => {
    if (ventas.length === 0 && carguesDiarios.length === 0) return mostrarAviso('No hay actividad activa para cerrar.');
    
    const resumenCierre = {
      idCierre: `CIERRE-GRAL-${new Date().toISOString().slice(0,10)}`,
      fecha: new Date().toLocaleDateString(),
      totalVentasGral: ventas.reduce((acc, v) => acc + v.total, 0),
      detalleVentas: [...ventas],
      gastos: [...gastosRuta],
      carguesCerrados: [...carguesDiarios]
    };

    setCierresHistoricos([...cierresHistoricos, resumenCierre]);
    setVentas([]);
    setCarguesDiarios([]);
    setGastosRuta([]);

    mostrarAviso('Cierre general ejecutado.');
  };

  const exportarExcelReporte = () => {
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(ventas), 'Ventas Activas');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(gastosRuta), 'Gastos Ruta');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(cierresHistoricos), 'Historial Cierres');
    XLSX.writeFile(wb, `Matondi_Liquidacion_Ruta_${new Date().toISOString().slice(0,10)}.xlsx`);
    mostrarAviso('Reporte Excel exportado.');
  };

  const totalDineroRecaudadoGral = ventas.reduce((acc, v) => acc + v.total, 0);
  const totalCantidadVendidaGral = ventas.reduce((acc, v) => acc + v.cantidad, 0);
  const totalValorGastosRuta = gastosRuta.reduce((acc, g) => acc + g.valor, 0);

  const productosConsolidadosCierres = {};
  cierresEnviadosMovil.forEach(cierre => {
    cierre.ventas.forEach(v => {
      if (!productosConsolidadosCierres[v.prodNombre]) {
        productosConsolidadosCierres[v.prodNombre] = { cantidad: 0, total: 0 };
      }
      productosConsolidadosCierres[v.prodNombre].cantidad += v.cantidad;
      productosConsolidadosCierres[v.prodNombre].total += v.total;
    });
  });

  const listaProductosCierres = Object.keys(productosConsolidadosCierres).map(nombre => ({
    nombre,
    cantidad: productosConsolidadosCierres[nombre].cantidad,
    total: productosConsolidadosCierres[nombre].total
  }));

  const sumatoriaCantidadCierres = listaProductosCierres.reduce((acc, item) => acc + item.cantidad, 0);
  const sumatoriaValorCierres = listaProductosCierres.reduce((acc, item) => acc + item.total, 0);

  const cargueMovilActivo = mobileUser ? carguesDiarios.find(c => c.repartidorId === mobileUser.id || c.repartidorNombre.toLowerCase() === mobileUser.nombre.toLowerCase()) : null;
  const municipiosRutaMovil = cargueMovilActivo ? (rutas.find(r => r.nombre === cargueMovilActivo.rutaNombre)?.municipios || []) : [];
  const clientesFiltradosMovil = clientes.filter(c => municipioSel ? (c.municipio.toLowerCase() === municipioSel.toLowerCase() && municipiosRutaMovil.map(m => m.toLowerCase()).includes(c.municipio.toLowerCase())) : false);
  const productosMovilDisponibles = cargueMovilActivo ? cargueMovilActivo.items.filter(i => i.cantidadActual > 0) : [];

  const rutaSeleccionadaEnCargue = rutas.find(r => r.nombre === cargueForm.rutaNombre);
  const vendedoresDisponibles = usuariosSistema.filter(u => u.estado === 'Activo' && u.rol === 'Repartidor');

  // Lista de municipios únicos y clientes filtrados fuera del cuadro
  const municipiosDisponiblesClientes = Array.from(new Set(clientes.map(c => c.municipio).filter(Boolean)));
  const clientesFiltradosTabla = filtroMunicipioCliente
    ? clientes.filter(c => c.municipio.toLowerCase() === filtroMunicipioCliente.toLowerCase())
    : clientes;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 relative">
      
      {/* AVISO COMPACTO DE PROCESOS CON ESTILO Y COLORES DE LA APLICACIÓN */}
      {avisoProceso && (
        <div className="fixed top-4 right-4 z-50 bg-slate-900 border border-amber-500/50 text-amber-300 px-3.5 py-2 shadow-2xl flex items-center gap-2 text-xs font-semibold max-w-xs">
          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="truncate">{avisoProceso}</span>
          <button onClick={() => setAvisoProceso(null)} className="text-slate-400 hover:text-slate-200 ml-1">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ENCABEZADO GENERAL FUSIONADO */}
      <header className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center bg-slate-900 border border-amber-900/40 p-4 rounded-xl mb-6 shadow-2xl relative gap-4">
        
        <div className="flex flex-col md:flex-row items-center gap-6 w-full lg:w-auto">
          <div className="flex items-center gap-3">
            <div className="bg-amber-600/20 p-2.5 rounded-xl border border-amber-500/30">
              <Database className="w-7 h-7 text-amber-500" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide text-amber-400">MATONDI BEER COLOMBIA</h1>
              <p className="text-[10px] text-slate-400">ERP & Control de Reparto - Atlántico</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/90 px-4 py-2.5 rounded border border-amber-500/40 shadow-inner">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-amber-400" />
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-400 uppercase font-bold">Unidades</span>
                <strong className="text-white font-black text-base">{totalCantidadVendidaGral} und</strong>
              </div>
              <div className="border-l border-slate-800 pl-6 flex flex-col">
                <span className="text-[9px] text-slate-400 uppercase font-bold">Recaudado</span>
                <strong className="text-emerald-400 font-black text-base">${totalDineroRecaudadoGral.toLocaleString()} COP</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveTab('pc')}
            className={`px-4 py-2.5 rounded-none border border-slate-700 font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'pc' ? 'bg-slate-700 shadow-inner' : 'bg-slate-800 hover:bg-slate-700'} text-amber-400`}
          >
            <Users className="w-4 h-4 text-amber-500" /> Panel PC (Admin)
          </button>
          <button 
            onClick={() => setActiveTab('mobile')}
            className={`px-4 py-2.5 rounded-none border border-slate-700 font-bold text-sm transition-all flex items-center gap-2 ${activeTab === 'mobile' ? 'bg-slate-700 shadow-inner' : 'bg-slate-800 hover:bg-slate-700'} text-amber-400`}
          >
            <Truck className="w-4 h-4 text-emerald-400" /> Vendedor Móvil
          </button>

          {(isLoggedIn || isMobileLoggedIn) && (
            <button 
              onClick={isLoggedIn ? cerrarSesion : cerrarSesionMovil}
              className="bg-red-900/40 border border-red-500/40 text-red-300 hover:bg-red-900/60 p-2 rounded-none text-[10px] font-bold flex items-center gap-1 ml-2"
              title="Cerrar Sesión"
            >
              <LogOut className="w-3 h-3" /> Salir
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {activeTab === 'pc' ? (
          <div className="space-y-6">
            {!isLoggedIn ? (
              <div className="max-w-md mx-auto bg-slate-900 p-8 rounded-2xl border border-amber-500/30 shadow-2xl space-y-5 my-12">
                <div className="text-center space-y-2">
                  <div className="bg-amber-600/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto border border-amber-500/40">
                    <Lock className="w-6 h-6 text-amber-400" />
                  </div>
                  <h2 className="text-lg font-bold text-amber-400">Acceso al Sistema ERP</h2>
                  <p className="text-xs text-slate-400">Ingresa tus credenciales de administrador.</p>
                </div>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Correo Electrónico</label>
                    <input 
                      type="email" 
                      required
                      value={loginEmail} 
                      onChange={e => setLoginEmail(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Contraseña</label>
                    <input 
                      type="password" 
                      required
                      value={loginPass} 
                      onChange={e => setLoginPass(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200"
                    />
                  </div>
                  <button type="submit" className="w-full bg-amber-600 hover:bg-amber-500 text-white py-3 rounded-lg text-sm font-bold shadow-lg transition-colors">
                    Iniciar Sesión
                  </button>
                </form>
              </div>
            ) : usuarioActual?.rol !== 'Administrador' ? (
              <div className="bg-slate-900 p-8 rounded-xl border border-red-500/30 text-center py-16 space-y-3">
                <Shield className="w-12 h-12 text-red-500 mx-auto" />
                <h3 className="text-lg font-bold text-slate-200">Acceso Limitado</h3>
                <button onClick={cerrarSesion} className="mt-2 bg-slate-800 px-4 py-2 rounded text-xs text-amber-400 font-bold">Cerrar Sesión</button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3 justify-between items-center">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'usuarios', label: 'Gestión de Usuarios', icon: UserCheck },
                      { id: 'rutas', label: 'Gestión de Rutas', icon: Compass },
                      { id: 'cargueview', label: 'Cargue Despacho RUTA', icon: ClipboardList },
                      { id: 'inventariodespachado', label: 'Inventario Despachos', icon: Package },
                      { id: 'gastos', label: 'Gastos de Ruta', icon: FileSpreadsheet },
                      { id: 'productos', label: 'Catálogo & Precios', icon: Package },
                      { id: 'clientes', label: 'Base Clientes & GPS', icon: Users },
                      { id: 'consultas', label: 'Cierres de Repartidores', icon: FileText },
                      { id: 'cierre', label: 'Cierre General', icon: RotateCcw }
                    ].map(sub => {
                      const Icon = sub.icon;
                      return (
                        <button
                          key={sub.id}
                          onClick={() => setPcSubTab(sub.id)}
                          className={`px-3 py-2 rounded-none border border-slate-800 text-xs font-bold transition-all flex items-center gap-1.5 ${pcSubTab === sub.id ? 'bg-slate-700 text-amber-400 border-amber-500/40' : 'bg-slate-900 text-slate-400 hover:text-slate-200'}`}
                        >
                          <Icon className="w-4 h-4 text-amber-400" /> {sub.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* GESTIÓN DE USUARIOS */}
                {pcSubTab === 'usuarios' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-sm font-bold text-amber-400">Directorio de Empleados y Accesos</h3>
                      <button onClick={() => setModalAbierto('usuario')} className="bg-amber-600 hover:bg-amber-500 px-4 py-2 rounded-none text-xs font-bold flex items-center gap-2">
                        <Plus className="w-4 h-4" /> Registrar Nuevo Usuario
                      </button>
                    </div>

                    <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs text-slate-300">
                          <thead className="bg-slate-950 text-slate-400">
                            <tr>
                              <th className="p-3">Nombre</th>
                              <th className="p-3">Correo / Login</th>
                              <th className="p-3">Rol</th>
                              <th className="p-3">Estado</th>
                              <th className="p-3">Acción</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800">
                            {usuariosSistema.map(u => (
                              <tr key={u.id}>
                                <td className="p-3 font-medium">{u.nombre}</td>
                                <td className="p-3 text-slate-400">{u.email}</td>
                                <td className="p-3">{u.rol}</td>
                                <td className="p-3">
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.estado === 'Activo' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                    {u.estado}
                                  </span>
                                </td>
                                <td className="p-3">
                                  <button onClick={() => alternarEstadoUsuario(u.id)} className="text-[10px] px-2 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-none">
                                    {u.estado === 'Activo' ? 'Desactivar' : 'Activar'}
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* GESTIÓN DE RUTAS */}
                {pcSubTab === 'rutas' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-sm font-bold text-amber-400">Gestión de Rutas de Distribución</h3>
                      <button onClick={() => setModalAbierto('ruta')} className="bg-amber-600 hover:bg-amber-500 px-4 py-2 rounded-none text-xs font-bold flex items-center gap-2">
                        <Plus className="w-4 h-4" /> Crear Nueva Ruta
                      </button>
                    </div>

                    <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs text-slate-300">
                          <thead className="bg-slate-950 text-slate-400">
                            <tr>
                              <th className="p-3">Nombre Ruta</th>
                              <th className="p-3">Ciudad / Depto</th>
                              <th className="p-3">Municipios Asignados</th>
                              <th className="p-3">Google Maps</th>
                              <th className="p-3">Estado</th>
                              <th className="p-3">Acciones</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800">
                            {rutas.map(r => (
                              <tr key={r.id}>
                                <td className="p-3 font-medium text-amber-300">{r.nombre}</td>
                                <td className="p-3">{r.ciudad}, {r.departamento}</td>
                                <td className="p-3 font-semibold text-slate-200">{r.municipios?.join(', ')}</td>
                                <td className="p-3">
                                  <a href={r.googleMaps} target="_blank" rel="noreferrer" className="text-sky-400 underline text-xs">Ver Mapa</a>
                                </td>
                                <td className="p-3">
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${r.estado === 'Activa' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                    {r.estado}
                                  </span>
                                </td>
                                <td className="p-3 flex gap-2">
                                  <button onClick={() => { setRutaEditando(r); setModalAbierto('editarRuta'); }} className="p-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-none" title="Modificar Ruta">
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                  <button onClick={() => cambiarEstadoRuta(r.id)} className={`text-[10px] px-2 py-1 rounded-none font-bold ${r.estado === 'Activa' ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30' : 'bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30'}`}>
                                    {r.estado === 'Activa' ? 'Desactivar' : 'Activar'}
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* CARGUE DESPACHO RUTA */}
                {pcSubTab === 'cargueview' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    <div className="md:col-span-1 bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                      <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
                        Despachos Registrados en Ruta
                      </h3>
                      <div className="overflow-x-auto">
                        {carguesDiarios.length === 0 ? (
                          <p className="text-[11px] text-slate-400 py-8 text-center">No hay despachos activos en este momento.</p>
                        ) : (
                          <table className="w-full text-left text-[11px] text-slate-300">
                            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px]">
                              <tr>
                                <th className="p-2">Ruta / Resp.</th>
                                <th className="p-2">Base</th>
                                <th className="p-2">Salida</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                              {carguesDiarios.map(c => (
                                <tr key={c.id} className="hover:bg-slate-800/50 align-top">
                                  <td className="p-2">
                                    <span className="font-bold text-amber-300 block">{c.rutaNombre}</span>
                                    <span className="text-[10px] text-slate-300 block">{c.repartidorNombre}</span>
                                    <span className="text-[9px] text-slate-500">{c.fecha}</span>
                                  </td>
                                  <td className="p-2 text-emerald-400 font-semibold text-[10px]">
                                    ${c.dineroBase.toLocaleString()}
                                  </td>
                                  <td className="p-2 space-y-0.5">
                                    {c.items.map((it, idx) => (
                                      <div key={idx} className="text-[10px] leading-tight">
                                        <span className="text-slate-300">{it.prodNombre}:</span> <strong className="text-amber-400">{it.totalSalida}</strong> <span className="text-[9px] text-slate-500">({it.cantidadCargadas}-{it.cantidadRegresadas})</span>
                                      </div>
                                    ))}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </div>
                    </div>

                    <div className="md:col-span-2 bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-5">
                      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                        <h3 className="text-base font-bold text-amber-400 flex items-center gap-2">
                          <ClipboardList className="w-5 h-5" /> Asignación de Despacho a Ruta
                        </h3>
                        {rutaSeleccionadaEnCargue && (
                          <span className="text-[11px] bg-amber-500/10 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded">
                            Municipios: {rutaSeleccionadaEnCargue.municipios.join(', ')}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Responsable (Repartidor)</label>
                          <select 
                            value={cargueForm.repartidorId} 
                            onChange={e => setCargueForm({ ...cargueForm, repartidorId: e.target.value })} 
                            className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-slate-200"
                          >
                            <option value="">-- Seleccionar --</option>
                            {usuariosSistema.filter(u => u.estado === 'Activo').map(r => (
                              <option key={r.id} value={r.id}>{r.nombre} ({r.rol})</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Seleccionar Ruta</label>
                          <select 
                            value={cargueForm.rutaNombre}
                            onChange={e => setCargueForm({ ...cargueForm, rutaNombre: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-slate-200"
                          >
                            <option value="">-- Seleccionar --</option>
                            {rutas.filter(r => r.estado === 'Activa').map(rt => (
                              <option key={rt.id} value={rt.nombre}>{rt.nombre}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Base ($)</label>
                          <input 
                            type="number" 
                            value={cargueForm.dineroBase} 
                            onChange={e => setCargueForm({ ...cargueForm, dineroBase: e.target.value })} 
                            className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-slate-200" 
                          />
                        </div>
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Dinero Mañana ($)</label>
                          <input 
                            type="number" 
                            value={cargueForm.dineroManana} 
                            onChange={e => setCargueForm({ ...cargueForm, dineroManana: e.target.value })} 
                            className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-slate-200" 
                          />
                        </div>
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Dinero Tarde ($)</label>
                          <input 
                            type="number" 
                            value={cargueForm.dineroTarde} 
                            onChange={e => setCargueForm({ ...cargueForm, dineroTarde: e.target.value })} 
                            className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-sm text-slate-200" 
                          />
                        </div>
                      </div>

                      <div className="border-t border-slate-800 pt-4 space-y-3">
                        <div className="flex justify-between items-center">
                          <label className="text-xs font-bold text-amber-300">Productos a Despachar (Cargadas / Regresadas)</label>
                          <button onClick={agregarItemCargueForm} className="text-xs bg-amber-600/30 text-amber-400 border border-amber-500/40 px-3 py-1.5 rounded-none font-bold hover:bg-amber-600/50 flex items-center gap-1">
                            <Plus className="w-3.5 h-3.5" /> Agregar Producto
                          </button>
                        </div>

                        {cargueForm.items.map((item, idx) => {
                          const salidaCalc = Math.max(0, (Number(item.cantidadCargadas) || 0) - (Number(item.cantidadRegresadas) || 0));
                          return (
                            <div key={idx} className="bg-slate-950 p-3.5 rounded-none border border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                              <div className="md:col-span-5">
                                <label className="text-[11px] text-slate-400 block mb-1">Producto</label>
                                <select 
                                  value={item.prodId}
                                  onChange={e => actualizarItemCargueForm(idx, 'prodId', e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-200"
                                >
                                  {productos.map(p => (
                                    <option key={p.id} value={p.id}>{p.nombre} ({p.presentacion}mL)</option>
                                  ))}
                                </select>
                              </div>
                              <div className="md:col-span-2">
                                <label className="text-[11px] text-slate-400 block mb-1">Cargadas</label>
                                <input 
                                  type="number" 
                                  min="0" 
                                  value={item.cantidadCargadas} 
                                  onChange={e => actualizarItemCargueForm(idx, 'cantidadCargadas', e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-200" 
                                />
                              </div>
                              <div className="md:col-span-2">
                                <label className="text-[11px] text-slate-400 block mb-1">Regresadas</label>
                                <input 
                                  type="number" 
                                  min="0" 
                                  value={item.cantidadRegresadas} 
                                  onChange={e => actualizarItemCargueForm(idx, 'cantidadRegresadas', e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-200" 
                                />
                              </div>
                              <div className="md:col-span-2">
                                <label className="text-[11px] text-slate-400 block mb-1">Precio ($)</label>
                                <input 
                                  type="number" 
                                  value={item.precioUnitario} 
                                  onChange={e => actualizarItemCargueForm(idx, 'precioUnitario', e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-200" 
                                />
                              </div>
                              <div className="md:col-span-1 flex items-center justify-between md:justify-end gap-2">
                                <span className="text-[10px] font-bold text-emerald-400 whitespace-nowrap" title="Total Salida">
                                  Sal: {salidaCalc}
                                </span>
                                {cargueForm.items.length > 1 && (
                                  <button onClick={() => eliminarItemCargueForm(idx)} className="text-red-400 hover:text-red-300 p-1.5" title="Eliminar fila">
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <button onClick={registrarCargueDia} className="w-full bg-amber-600 hover:bg-amber-500 py-3 rounded-none text-sm font-bold text-white shadow-lg transition-colors">
                        Generar Despacho Oficial
                      </button>
                    </div>

                  </div>
                )}

                {/* MÓDULO DE INVENTARIO DE DESPACHOS */}
                {pcSubTab === 'inventariodespachado' && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-amber-400">Módulo de Inventario de Despachos y Liquidación</h3>
                    <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                      {carguesDiarios.length === 0 ? (
                        <p className="text-xs text-slate-400 py-8 text-center">El inventario de despachos se encuentra en blanco o fue cerrado.</p>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {carguesDiarios.map(c => {
                            const liquidacionTotalDespacho = c.items.reduce((sum, item) => sum + (item.valorLiquidado || (item.totalSalida * item.precioUnitario)), 0);
                            return (
                              <div key={c.id} className="bg-slate-950 p-4 rounded-none border border-slate-800 space-y-3">
                                <div className="flex justify-between items-start border-b border-slate-800 pb-2">
                                  <div>
                                    <span className="font-bold text-amber-300 block">{c.rutaNombre} — {c.repartidorNombre}</span>
                                    <span className="text-[11px] text-sky-400 block">Despachado por: <strong>{c.despachadoPor}</strong></span>
                                    <span className="text-[10px] text-slate-400">Fecha: {c.fecha}</span>
                                  </div>
                                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-none font-bold">Activo</span>
                                </div>
                                <div className="space-y-1.5 pt-1">
                                  <p className="text-[11px] font-bold text-slate-400">Valor Liquidado por Producto:</p>
                                  {c.items.map((it, idx) => {
                                    const valProd = it.valorLiquidado || (it.totalSalida * it.precioUnitario);
                                    return (
                                      <div key={idx} className="flex justify-between items-center text-xs bg-slate-900 p-2.5 rounded-none border border-slate-800">
                                        <div>
                                          <span className="text-slate-200 font-medium block">{it.prodNombre} ({it.presentacion}mL)</span>
                                          <span className="text-[10px] text-slate-400">Salida: {it.totalSalida} und × ${it.precioUnitario.toLocaleString()}</span>
                                        </div>
                                        <span className="font-bold text-emerald-400">${valProd.toLocaleString()} COP</span>
                                      </div>
                                    );
                                  })}
                                </div>
                                <div className="border-t border-slate-800 pt-2.5 flex justify-between items-center text-xs">
                                  <span className="font-bold text-amber-300 uppercase">Liquidación Total Despacho:</span>
                                  <strong className="text-sm font-black text-emerald-400">${liquidacionTotalDespacho.toLocaleString()} COP</strong>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* GASTOS DE RUTA */}
                {pcSubTab === 'gastos' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-4">
                      <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4" /> Registro Informativo de Gastos de Ruta
                      </h3>
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">Ruta que Consume el Gasto</label>
                        <select 
                          value={nuevoGasto.rutaNombre} 
                          onChange={e => setNuevoGasto({ ...nuevoGasto, rutaNombre: e.target.value })} 
                          className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200"
                        >
                          <option value="">-- Seleccionar Ruta --</option>
                          {rutas.filter(r => r.estado === 'Activa').map(rt => (
                            <option key={rt.id} value={rt.nombre}>{rt.nombre}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">Elegir Vendedor</label>
                        <select 
                          value={nuevoGasto.empleado} 
                          onChange={e => setNuevoGasto({ ...nuevoGasto, empleado: e.target.value })} 
                          className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200"
                        >
                          <option value="">-- Seleccionar Vendedor --</option>
                          {vendedoresDisponibles.map(v => (
                            <option key={v.id} value={v.nombre}>{v.nombre}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">Tipo de Gasto</label>
                        <select 
                          value={nuevoGasto.tipo} 
                          onChange={e => setNuevoGasto({ ...nuevoGasto, tipo: e.target.value })} 
                          className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200"
                        >
                          <option value="COMBUSTIBLE">Combustible</option>
                          <option value="PEAJE">Peaje</option>
                          <option value="ALIMENTACION">Alimentación</option>
                          <option value="OTROS">Otros</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">Valor ($)</label>
                        <input 
                          type="number" 
                          value={nuevoGasto.valor} 
                          onChange={e => setNuevoGasto({ ...nuevoGasto, valor: e.target.value })} 
                          className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200" 
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">Concepto</label>
                        <input 
                          type="text" 
                          value={nuevoGasto.concepto} 
                          onChange={e => setNuevoGasto({ ...nuevoGasto, concepto: e.target.value })} 
                          className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200" 
                        />
                      </div>
                      <button onClick={registrarGastoRuta} className="w-full bg-amber-600 hover:bg-amber-500 py-2.5 rounded-none text-xs font-bold text-white shadow-lg">
                        Guardar Gasto en Registros
                      </button>
                    </div>

                    <div className="md:col-span-2 bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-4">
                      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                        <h3 className="text-sm font-bold text-amber-400">Resumen y Totalización de Gastos de Ruta</h3>
                        <span className="text-xs bg-slate-950 px-3 py-1 rounded border border-slate-800 text-emerald-400 font-bold">
                          Total General: ${totalValorGastosRuta.toLocaleString()} COP
                        </span>
                      </div>
                      <div className="overflow-x-auto">
                        {gastosRuta.length === 0 ? (
                          <p className="text-xs text-slate-400 py-8 text-center">No hay gastos informativos registrados.</p>
                        ) : (
                          <table className="w-full text-left text-xs text-slate-300">
                            <thead className="bg-slate-950 text-slate-400 uppercase">
                              <tr>
                                <th className="p-3">Fecha</th>
                                <th className="p-3">Ruta</th>
                                <th className="p-3">Vendedor</th>
                                <th className="p-3">Tipo / Concepto</th>
                                <th className="p-3 text-right">Valor</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                              {gastosRuta.map(g => (
                                <tr key={g.id}>
                                  <td className="p-3 text-slate-400">{g.fecha}</td>
                                  <td className="p-3 font-semibold text-amber-300">{g.rutaNombre}</td>
                                  <td className="p-3">{g.empleado}</td>
                                  <td className="p-3">{g.tipo}: {g.concepto}</td>
                                  <td className="p-3 text-right font-bold text-emerald-400">${g.valor.toLocaleString()} COP</td>
                                </tr>
                              ))}
                            </tbody>
                            <tfoot className="bg-slate-950 font-bold text-xs border-t border-slate-800">
                              <tr>
                                <td colSpan="4" className="p-3 text-right text-amber-300">SUMATORIA TOTAL GASTOS:</td>
                                <td className="p-3 text-right text-emerald-400">${totalValorGastosRuta.toLocaleString()} COP</td>
                              </tr>
                            </tfoot>
                          </table>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* CATÁLOGO DE PRODUCTOS */}
                {pcSubTab === 'productos' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-sm font-bold text-amber-400">Catálogo Oficial de Productos (Editables Individualmente)</h3>
                      <button onClick={() => setModalAbierto('producto')} className="bg-amber-600 hover:bg-amber-500 px-4 py-2 rounded-none text-xs font-bold flex items-center gap-2">
                        <Plus className="w-4 h-4" /> Agregar Producto
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {productos.map(p => (
                        <div key={p.id} className="bg-slate-900 p-4 rounded-none border border-slate-800 flex justify-between items-center">
                          <div className="space-y-1">
                            <p className="font-bold text-slate-100">{p.nombre}</p>
                            <p className="text-[11px] text-slate-400">Presentación: {p.presentacion} mL</p>
                            <p className="text-xs text-amber-400 font-semibold">${p.precio.toLocaleString()} COP</p>
                          </div>
                          <button 
                            onClick={() => { setProductoEditando(p); setModalAbierto('editarProducto'); }}
                            className="bg-slate-800 hover:bg-slate-700 text-amber-400 p-2 rounded-none border border-slate-700 text-xs font-bold flex items-center gap-1"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Editar
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* BASE CLIENTES & GPS: FILTRO FUERA DEL CUADRO, EDITABLE Y AGREGABLE */}
                {pcSubTab === 'clientes' && (
                  <div className="space-y-4">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                      <h3 className="text-sm font-bold text-amber-400">Base de Datos de Establecimientos Oficiales con Opción GPS</h3>
                      <button onClick={() => setModalAbierto('cliente')} className="bg-amber-600 hover:bg-amber-500 px-4 py-2 rounded-none text-xs font-bold flex items-center gap-2">
                        <Plus className="w-4 h-4" /> Nuevo Establecimiento
                      </button>
                    </div>

                    {/* VARIABLE EXTERNA FUERA DEL CUADRO PARA ELEGIR MUNICIPIO A FILTRAR */}
                    <div className="bg-slate-900 p-4 rounded-none border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                      <label className="text-xs font-bold text-amber-300 whitespace-nowrap">Filtrar por Municipio:</label>
                      <select
                        value={filtroMunicipioCliente}
                        onChange={e => setFiltroMunicipioCliente(e.target.value)}
                        className="w-full sm:w-64 bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200"
                      >
                        <option value="">Todos los Municipios</option>
                        {municipiosDisponiblesClientes.map((mun, idx) => (
                          <option key={idx} value={mun}>{mun}</option>
                        ))}
                      </select>
                      {filtroMunicipioCliente && (
                        <button
                          onClick={() => setFiltroMunicipioCliente('')}
                          className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-none border border-slate-700"
                        >
                          Limpiar Filtro
                        </button>
                      )}
                    </div>

                    <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                      <div className="overflow-x-auto max-h-[60vh]">
                        <table className="w-full text-left text-xs text-slate-300">
                          <thead className="bg-slate-950 text-slate-400 sticky top-0">
                            <tr>
                              <th className="p-3">Establecimiento</th>
                              <th className="p-3">Municipio</th>
                              <th className="p-3">Dirección</th>
                              <th className="p-3">Coordenadas GPS</th>
                              <th className="p-3">Acciones</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800">
                            {clientesFiltradosTabla.length === 0 ? (
                              <tr>
                                <td colSpan="5" className="p-6 text-center text-slate-500">No hay establecimientos para el municipio seleccionado.</td>
                              </tr>
                            ) : (
                              clientesFiltradosTabla.map(c => (
                                <tr key={c.id}>
                                  <td className="p-3 font-medium">{c.nombre}</td>
                                  <td className="p-3 text-amber-300 font-semibold">{c.municipio}</td>
                                  <td className="p-3 text-slate-400">{c.direccion}</td>
                                  <td className="p-3">
                                    {c.lat && c.lng ? (
                                      <span className="text-emerald-400 text-[10px]">Lat: {c.lat}, Lng: {c.lng}</span>
                                    ) : (
                                      <span className="text-amber-500/80 text-[10px]">Sin GPS Asignado</span>
                                    )}
                                  </td>
                                  <td className="p-3 flex items-center gap-2">
                                    <button 
                                      onClick={() => { setClienteEditando(c); setModalAbierto('editarCliente'); }}
                                      className="bg-amber-600/20 text-amber-400 hover:bg-amber-600/30 px-2.5 py-1 rounded-none text-[10px] font-bold border border-amber-500/30 flex items-center gap-1"
                                    >
                                      <Edit3 className="w-3 h-3" /> Editar
                                    </button>
                                    <button 
                                      onClick={() => { setClienteEditando(c); setModalAbierto('geoCliente'); }}
                                      className="bg-sky-600/20 text-sky-400 hover:bg-sky-600/30 px-2.5 py-1 rounded-none text-[10px] font-bold border border-sky-500/30 flex items-center gap-1"
                                    >
                                       Asignar GPS
                                    </button>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* MÓDULO UNIFICADO DE CONSULTA DE CIERRES ENVIADOS */}
                {pcSubTab === 'consultas' && (
                  <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
                      <div>
                        <h3 className="text-md font-bold text-amber-400">Módulo de Consulta: Cierres Enviados por Repartidores</h3>
                        <p className="text-xs text-slate-400">Listado consolidado de productos vendidos y recaudados con sumatoria total al final.</p>
                      </div>
                      <button onClick={exportarExcelReporte} className="bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded-none text-xs font-bold flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4" /> Exportar a Excel
                      </button>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">Consolidado por Productos (Cierres en Ruta)</h4>
                      {cierresEnviadosMovil.length === 0 ? (
                        <p className="text-xs text-slate-500 py-6 text-center bg-slate-950 rounded border border-slate-800">No hay cierres enviados por los repartidores en este momento.</p>
                      ) : (
                        <div className="bg-slate-950 p-4 rounded-none border border-slate-800 overflow-x-auto space-y-4">
                          <table className="w-full text-left text-xs text-slate-300">
                            <thead className="bg-slate-900 text-slate-400 uppercase">
                              <tr>
                                <th className="p-3">Producto / Bebida</th>
                                <th className="p-3 text-center">Cantidad Total Vendida</th>
                                <th className="p-3 text-right">Valor Total Recaudado</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                              {listaProductosCierres.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-900/50">
                                  <td className="p-3 font-bold text-slate-200">{item.nombre}</td>
                                  <td className="p-3 text-center font-bold text-amber-400">{item.cantidad} und</td>
                                  <td className="p-3 text-right font-bold text-emerald-400">${item.total.toLocaleString()} COP</td>
                                </tr>
                              ))}
                            </tbody>
                            <tfoot className="bg-slate-900 border-t-2 border-amber-500/40 font-bold text-xs">
                              <tr>
                                <td className="p-3 text-amber-300">SUMATORIA TOTAL:</td>
                                <td className="p-3 text-center text-white">{sumatoriaCantidadCierres} und</td>
                                <td className="p-3 text-right text-emerald-400">${sumatoriaValorCierres.toLocaleString()} COP</td>
                              </tr>
                            </tfoot>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* CIERRE GENERAL */}
                {pcSubTab === 'cierre' && (
                  <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 text-center space-y-6 max-w-xl mx-auto py-12">
                    <History className="w-12 h-12 text-amber-500 mx-auto" />
                    <div>
                      <h3 className="text-lg font-bold text-slate-200">Cierre General Operativo y Liquidación</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Archiva las ventas activas, limpia el inventario en ruta y genera el consolidado total de la operación.
                      </p>
                    </div>
                    <button onClick={ejecutarCierreGeneral} className="bg-amber-600 hover:bg-amber-500 px-8 py-3 rounded-none text-xs font-bold text-white shadow-lg transition-all">
                      Ejecutar Cierre General de Operaciones
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* MÓVIL VENDEDOR EN CALLE */
          <div>
            {!isMobileLoggedIn ? (
              <div className="max-w-md mx-auto bg-slate-900 p-8 rounded-2xl border border-emerald-500/30 shadow-2xl space-y-5 my-12">
                <div className="text-center space-y-2">
                  <div className="bg-emerald-600/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
                    <Truck className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h2 className="text-lg font-bold text-emerald-400">Acceso Vendedor en Calle</h2>
                  <p className="text-xs text-slate-400">Ingresa tus credenciales para registrar ventas en ruta.</p>
                </div>
                <form onSubmit={handleMobileLogin} className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Correo Electrónico</label>
                    <input 
                      type="email" 
                      required
                      value={mobileEmail} 
                      onChange={e => setMobileEmail(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Contraseña</label>
                    <input 
                      type="password" 
                      required
                      value={mobilePass} 
                      onChange={e => setMobilePass(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200"
                    />
                  </div>
                  <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-lg text-sm font-bold shadow-lg transition-colors">
                    Iniciar Sesión en Ruta
                  </button>
                </form>
              </div>
            ) : !cargueMovilActivo ? (
              <div className="max-w-md mx-auto bg-slate-900 p-8 rounded-2xl border border-amber-500/30 text-center space-y-4 my-12">
                <Shield className="w-12 h-12 text-amber-500 mx-auto" />
                <h3 className="text-lg font-bold text-slate-200">Sin Reparto Asignado</h3>
                <p className="text-xs text-slate-400">
                  Hola <strong>{mobileUser?.nombre}</strong>, no tienes un despacho de ruta activo asignado para hoy.
                </p>
                <button onClick={cerrarSesionMovil} className="bg-slate-800 px-4 py-2 rounded-none text-xs text-amber-400 font-bold">
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              <div className="max-w-md mx-auto bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-2xl space-y-5">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div>
                    <h2 className="text-md font-bold text-emerald-400 flex items-center gap-2">
                      <ShoppingCart className="w-5 h-5" /> Registro Formato Físico Ruta
                    </h2>
                    <p className="text-[11px] text-amber-400">Ruta: {cargueMovilActivo.rutaNombre}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setModalAbierto('verVentasMovil')} className="text-[10px] bg-sky-600/20 text-sky-400 px-2 py-1 rounded-none font-bold flex items-center gap-1">
                      <Eye className="w-3 h-3" /> Ver Ventas
                    </button>
                    <button onClick={enviarCierreMovil} className="text-[10px] bg-amber-600/20 text-amber-400 px-2 py-1 rounded-none font-bold flex items-center gap-1">
                      <Send className="w-3 h-3" /> Enviar Cierre
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1 block">1. Seleccionar Municipio (Asignado a tu Ruta)</label>
                  <select 
                    value={municipioSel} 
                    onChange={e => {
                      setMunicipioSel(e.target.value);
                      setClienteSel('');
                    }} 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200"
                  >
                    <option value="">-- Seleccionar Municipio --</option>
                    {municipiosRutaMovil.map((mun, idx) => (
                      <option key={idx} value={mun}>{mun}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1 block">2. Seleccionar Establecimiento</label>
                  <select 
                    value={clienteSel} 
                    onChange={e => setClienteSel(e.target.value)} 
                    disabled={!municipioSel}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200 disabled:opacity-50"
                  >
                    <option value="">-- Seleccionar Establecimiento --</option>
                    {clientesFiltradosMovil.map(c => (
                      <option key={c.id} value={c.id}>{c.nombre} ({c.direccion})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">3. Producto Autorizado en Despacho</label>
                    <select 
                      value={prodSel} 
                      onChange={e => setProdSel(e.target.value)} 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200"
                    >
                      <option value="">-- Seleccionar Producto --</option>
                      {productosMovilDisponibles.map(item => (
                        <option key={item.prodId} value={item.prodId}>
                          {item.prodNombre} - Stock: {item.cantidadActual} und (${item.precioUnitario.toLocaleString()})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Vendidas</label>
                      <input type="number" min="1" value={cantVendida} onChange={e => setCantVendida(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Nueva Deuda</label>
                      <input type="number" min="0" value={nuevaDeuda} onChange={e => setNuevaDeuda(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Cambios</label>
                      <input type="number" min="0" value={cambiosItem} onChange={e => setCambiosItem(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Muestras</label>
                      <input type="number" min="0" value={muestrasItem} onChange={e => setMuestrasItem(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 mb-1 block">Método de Pago</label>
                    <select value={metodoPago} onChange={e => setMetodoPago(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm text-slate-200">
                      <option value="Efectivo">Efectivo</option>
                      <option value="Nequi">Nequi</option>
                      <option value="DaviPlata">DaviPlata</option>
                      <option value="Crédito">Crédito</option>
                    </select>
                  </div>

                  <button onClick={registrarVenta} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-none text-xs font-bold shadow-lg transition-colors flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" /> Registrar Ítem Formato Ruta
                  </button>
                </div>

                <div className="border-t border-slate-800 pt-4 space-y-2">
                  <label className="text-xs text-slate-400 block">¿No fue posible realizar la visita?</label>
                  <input type="text" value={motivoNoVenta} onChange={e => setMotivoNoVenta(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200" />
                  <button onClick={registrarNoVenta} className="w-full bg-amber-600/30 text-amber-400 border border-amber-500/40 py-2 rounded-none text-xs font-semibold">
                    Registrar No Venta
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* VENTANAS EMERGENTES (MODALES) */}
      {modalAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-none max-w-lg w-full p-6 shadow-2xl relative space-y-4">
            
            <button 
              onClick={() => { setModalAbierto(null); setRutaEditando(null); setClienteEditando(null); setProductoEditando(null); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-100 bg-slate-800 p-1.5 rounded-none border border-slate-700"
            >
              <X className="w-4 h-4" />
            </button>

            {modalAbierto === 'ruta' && (
              <div className="space-y-4">
                <h3 className="text-md font-bold text-amber-400 flex items-center gap-2">
                  <Compass className="w-5 h-5" /> Crear Nueva Ruta de Distribución
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Nombre de la Ruta</label>
                    <input type="text" value={nuevaRuta.nombre} onChange={e => setNuevaRuta({ ...nuevaRuta, nombre: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Ciudad</label>
                      <input type="text" value={nuevaRuta.ciudad} onChange={e => setNuevaRuta({ ...nuevaRuta, ciudad: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Departamento</label>
                      <input type="text" value={nuevaRuta.departamento} onChange={e => setNuevaRuta({ ...nuevaRuta, departamento: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Agregar Municipios</label>
                    <div className="flex gap-2">
                      <input type="text" value={nuevaRuta.municipioInput} onChange={e => setNuevaRuta({ ...nuevaRuta, municipioInput: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200" />
                      <button onClick={agregarMunicipioANuevaRuta} className="bg-amber-600 px-3 py-2 rounded-none text-xs font-bold text-white">Añadir</button>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {nuevaRuta.municipios.map((m, i) => (
                        <span key={i} className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-none border border-amber-500/30">{m}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Enlace Google Maps</label>
                    <input type="text" value={nuevaRuta.googleMaps} onChange={e => setNuevaRuta({ ...nuevaRuta, googleMaps: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                </div>
                <button onClick={agregarRuta} className="w-full bg-amber-600 hover:bg-amber-500 py-3 rounded-none text-xs font-bold text-white shadow-lg">
                  Guardar y Registrar Ruta
                </button>
              </div>
            )}

            {modalAbierto === 'editarRuta' && rutaEditando && (
              <div className="space-y-4">
                <h3 className="text-md font-bold text-amber-400 flex items-center gap-2">
                  <Edit3 className="w-5 h-5" /> Modificar Información de Ruta
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Nombre de la Ruta</label>
                    <input type="text" value={rutaEditando.nombre} onChange={e => setRutaEditando({ ...rutaEditando, nombre: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Ciudad</label>
                      <input type="text" value={rutaEditando.ciudad} onChange={e => setRutaEditando({ ...rutaEditando, ciudad: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Departamento</label>
                      <input type="text" value={rutaEditando.departamento} onChange={e => setRutaEditando({ ...rutaEditando, departamento: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Enlace Google Maps</label>
                    <input type="text" value={rutaEditando.googleMaps} onChange={e => setRutaEditando({ ...rutaEditando, googleMaps: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                </div>
                <button onClick={guardarEdicionRuta} className="w-full bg-amber-600 hover:bg-amber-500 py-3 rounded-none text-xs font-bold text-white shadow-lg">
                  Actualizar Cambios de Ruta
                </button>
              </div>
            )}

            {modalAbierto === 'editarProducto' && productoEditando && (
              <div className="space-y-4">
                <h3 className="text-md font-bold text-amber-400 flex items-center gap-2">
                  <Edit3 className="w-5 h-5" /> Editar Producto Individual
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Nombre del Producto</label>
                    <input type="text" value={productoEditando.nombre} onChange={e => setProductoEditando({ ...productoEditando, nombre: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Presentación (mL)</label>
                    <input type="text" value={productoEditando.presentacion} onChange={e => setProductoEditando({ ...productoEditando, presentacion: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Precio Unitario (COP)</label>
                    <input type="number" value={productoEditando.precio} onChange={e => setProductoEditando({ ...productoEditando, precio: Number(e.target.value) })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                </div>
                <button onClick={guardarEdicionProducto} className="w-full bg-amber-600 hover:bg-amber-500 py-3 rounded-none text-xs font-bold text-white shadow-lg">
                  Guardar Cambios de Producto
                </button>
              </div>
            )}

            {/* MODAL: EDITAR ESTABLECIMIENTO */}
            {modalAbierto === 'editarCliente' && clienteEditando && (
              <div className="space-y-4">
                <h3 className="text-md font-bold text-amber-400 flex items-center gap-2">
                  <Edit3 className="w-5 h-5" /> Editar Establecimiento
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Nombre del Establecimiento</label>
                    <input type="text" value={clienteEditando.nombre} onChange={e => setClienteEditando({ ...clienteEditando, nombre: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Zona / Ruta</label>
                      <input type="text" value={clienteEditando.zona} onChange={e => setClienteEditando({ ...clienteEditando, zona: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Municipio</label>
                      <input type="text" value={clienteEditando.municipio} onChange={e => setClienteEditando({ ...clienteEditando, municipio: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Dirección / Referencia</label>
                    <input type="text" value={clienteEditando.direccion} onChange={e => setClienteEditando({ ...clienteEditando, direccion: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                </div>
                <button onClick={guardarEdicionCliente} className="w-full bg-amber-600 hover:bg-amber-500 py-3 rounded-none text-xs font-bold text-white shadow-lg">
                  Guardar Cambios de Establecimiento
                </button>
              </div>
            )}

            {modalAbierto === 'geoCliente' && clienteEditando && (
              <div className="space-y-4">
                <h3 className="text-md font-bold text-sky-400 flex items-center gap-2">
                   Geolocalización GPS: {clienteEditando.nombre}
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Municipio / Dirección</label>
                    <p className="text-xs font-medium text-slate-200">{clienteEditando.municipio} - {clienteEditando.direccion}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Latitud</label>
                      <input type="text" value={clienteEditando.lat} onChange={e => setClienteEditando({ ...clienteEditando, lat: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Longitud</label>
                      <input type="text" value={clienteEditando.lng} onChange={e => setClienteEditando({ ...clienteEditando, lng: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                  </div>
                </div>
                <button onClick={guardarGeolocalizacionCliente} className="w-full bg-sky-600 hover:bg-sky-500 py-3 rounded-none text-xs font-bold text-white shadow-lg">
                  Guardar Coordenadas GPS
                </button>
              </div>
            )}

            {modalAbierto === 'verVentasMovil' && mobileUser && (
              <div className="space-y-4 max-h-[80vh] overflow-y-auto">
                <h3 className="text-md font-bold text-emerald-400 flex items-center gap-2">
                  <FileText className="w-5 h-5" /> Mis Ventas Realizadas (Ruta Actual)
                </h3>
                <div className="space-y-2">
                  {ventas.filter(v => v.vendedorId === mobileUser.id).length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-6">No has registrado ventas todavía en esta sesión.</p>
                  ) : (
                    ventas.filter(v => v.vendedorId === mobileUser.id).map(v => (
                      <div key={v.id} className="bg-slate-950 p-3 rounded-none border border-slate-800 text-xs flex justify-between items-center">
                        <div>
                          <p className="font-bold text-slate-200">{v.clienteNombre} ({v.municipio})</p>
                          <p className="text-[11px] text-slate-400">{v.prodNombre} x {v.cantidad} und ({v.metodo})</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-emerald-400">${v.total.toLocaleString()} COP</p>
                          <p className="text-[10px] text-slate-500">{v.hora}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <button onClick={() => setModalAbierto(null)} className="w-full bg-slate-800 hover:bg-slate-700 py-2.5 rounded-none text-xs font-bold text-slate-200">
                  Cerrar Ventana
                </button>
              </div>
            )}

            {modalAbierto === 'cliente' && (
              <div className="space-y-4">
                <h3 className="text-md font-bold text-amber-400 flex items-center gap-2">
                  <Users className="w-5 h-5" /> Registrar Nuevo Establecimiento Oficial
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Nombre del Establecimiento</label>
                    <input type="text" value={nuevoCliente.nombre} onChange={e => setNuevoCliente({ ...nuevoCliente, nombre: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Zona / Ruta</label>
                      <input type="text" value={nuevoCliente.zona} onChange={e => setNuevoCliente({ ...nuevoCliente, zona: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Municipio</label>
                      <input type="text" value={nuevoCliente.municipio} onChange={e => setNuevoCliente({ ...nuevoCliente, municipio: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Dirección / Referencia</label>
                    <input type="text" value={nuevoCliente.direccion} onChange={e => setNuevoCliente({ ...nuevoCliente, direccion: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                </div>
                <button onClick={agregarCliente} className="w-full bg-amber-600 hover:bg-amber-500 py-3 rounded-none text-xs font-bold text-white shadow-lg">
                  Guardar Establecimiento
                </button>
              </div>
            )}

            {modalAbierto === 'usuario' && (
              <div className="space-y-4">
                <h3 className="text-md font-bold text-amber-400 flex items-center gap-2">
                  <UserCheck className="w-5 h-5" /> Registrar Nuevo Empleado
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Nombre Completo</label>
                    <input type="text" value={nuevoUsuario.nombre} onChange={e => setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Correo Electrónico (Login)</label>
                    <input type="email" value={nuevoUsuario.email} onChange={e => setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Contraseña</label>
                    <input type="password" value={nuevoUsuario.password} onChange={e => setNuevoUsuario({ ...nuevoUsuario, password: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Rol</label>
                      <select value={nuevoUsuario.rol} onChange={e => setNuevoUsuario({ ...nuevoUsuario, rol: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200">
                        <option value="Repartidor">Repartidor</option>
                        <option value="Administrador">Administrador</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Vehículo / Ruta</label>
                      <input type="text" value={nuevoUsuario.vehiculo} onChange={e => setNuevoUsuario({ ...nuevoUsuario, vehiculo: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                    </div>
                  </div>
                </div>
                <button onClick={agregarUsuarioSistema} className="w-full bg-amber-600 hover:bg-amber-500 py-3 rounded-none text-xs font-bold text-white shadow-lg">
                  Guardar Empleado
                </button>
              </div>
            )}

            {modalAbierto === 'producto' && (
              <div className="space-y-4">
                <h3 className="text-md font-bold text-amber-400 flex items-center gap-2">
                  <Package className="w-5 h-5" /> Agregar Producto al Catálogo
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Nombre del Producto</label>
                    <input type="text" value={nuevoProd.nombre} onChange={e => setNuevoProd({ ...nuevoProd, nombre: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Presentación (mL)</label>
                    <input type="text" value={nuevoProd.presentacion} onChange={e => setNuevoProd({ ...nuevoProd, presentacion: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Precio Unitario (COP)</label>
                    <input type="number" value={nuevoProd.precio} onChange={e => setNuevoProd({ ...nuevoProd, precio: e.target.value })} className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs text-slate-200" />
                  </div>
                </div>
                <button onClick={agregarProducto} className="w-full bg-amber-600 hover:bg-amber-500 py-3 rounded-none text-xs font-bold text-white shadow-lg">
                  Registrar Producto
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
