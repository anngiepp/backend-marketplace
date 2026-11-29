const bcrypt = require('bcryptjs');
const sequelize = require('./config/database');
const { Product, Category, User, Role } = require('./models');

const img = (nombre) => `/images/${nombre}.jpg`;

const runSeed = async () => {
  try {
    // Borra y vuelve a crear las tablas
    await sequelize.sync({ force: true });

    const [admin, customer] = await Role.bulkCreate([
      { nombre: 'ADMIN' },
      { nombre: 'CUSTOMER' }
    ]);

    const password = await bcrypt.hash('123456', 10);
    await User.bulkCreate([
      { nombre: 'Administrador', email: 'admin@marketplace.com', password, roleId: admin.id },
      { nombre: 'Cliente Demo', email: 'cliente@marketplace.com', password, roleId: customer.id }
    ]);

    const [laptops, perifericos, audio, celulares, almacenamiento, componentes] = await Category.bulkCreate([
      { nombre: 'Laptops' },
      { nombre: 'Periféricos' },
      { nombre: 'Audio' },
      { nombre: 'Celulares' },
      { nombre: 'Almacenamiento' },
      { nombre: 'Componentes' }
    ]);

    await Product.bulkCreate([
      { nombre: 'Laptop Lenovo IdeaPad 3', precio: 2199.00, descripcion: 'Laptop de 15.6 pulgadas, Ryzen 5, 8GB RAM y 512GB SSD', categoryId: laptops.id, imageUrl: img('laptop') },
      { nombre: 'Laptop HP 240 G9', precio: 1799.00, descripcion: 'Intel Core i5, 8GB RAM y teclado retroiluminado, ideal para estudiantes', categoryId: laptops.id, imageUrl: img('laptop2') },
      { nombre: 'Mouse Logitech M170', precio: 39.90, descripcion: 'Mouse inalámbrico compacto con receptor USB', categoryId: perifericos.id, imageUrl: img('mouse') },
      { nombre: 'Teclado Inalámbrico Slim', precio: 159.00, descripcion: 'Teclado delgado bluetooth, silencioso y recargable', categoryId: perifericos.id, imageUrl: img('teclado') },
      { nombre: 'Monitor 24" Full HD', precio: 549.00, descripcion: 'Monitor IPS de 75Hz con bordes delgados', categoryId: perifericos.id, imageUrl: img('monitor') },
      { nombre: 'Audífonos Sony WH-CH520', precio: 199.00, descripcion: 'Audífonos bluetooth con hasta 50 horas de batería', categoryId: audio.id, imageUrl: img('audifonos') },
      { nombre: 'Parlante JBL Flip Essential', precio: 299.00, descripcion: 'Parlante portátil resistente al agua con sonido potente', categoryId: audio.id, imageUrl: img('parlante') },
      { nombre: 'Celular iPhone 11', precio: 1899.00, descripcion: 'Pantalla de 6.1 pulgadas, 64GB y cámara dual', categoryId: celulares.id, imageUrl: img('celular') },
      { nombre: 'Smartwatch Minimal', precio: 249.90, descripcion: 'Reloj inteligente con monitoreo de actividad y notificaciones', categoryId: celulares.id, imageUrl: img('smartwatch') },
      { nombre: 'Disco SSD NVMe 1TB', precio: 259.00, descripcion: 'SSD M.2 de alta velocidad para laptops y PCs', categoryId: almacenamiento.id, imageUrl: img('ssd') },
      { nombre: 'Disco Duro 2TB', precio: 229.00, descripcion: 'Disco duro de 3.5" ideal para respaldos', categoryId: almacenamiento.id, imageUrl: img('disco-duro') },
      { nombre: 'Procesador AMD Ryzen 5 5600X', precio: 689.00, descripcion: '6 núcleos y 12 hilos, hasta 4.6GHz', categoryId: componentes.id, imageUrl: img('procesador') }
    ]);

    console.log('Datos de prueba insertados');
  } catch (error) {
    console.error('Error al insertar datos:', error);
  } finally {
    await sequelize.close();
  }
};

runSeed();
