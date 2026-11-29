const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Role } = require('../models');

const createToken = (user, role) => {
  return jwt.sign(
    { id: user.id, nombre: user.nombre, email: user.email, role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

exports.register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, email y contraseña son requeridos',
        data: null
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'La contraseña debe tener al menos 6 caracteres',
        data: null
      });
    }

    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({
        success: false,
        message: 'El email ya está registrado',
        data: null
      });
    }

    const role = await Role.findOne({ where: { nombre: 'CUSTOMER' } });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ nombre, email, password: hash, roleId: role.id });

    res.status(201).json({
      success: true,
      message: 'Usuario registrado correctamente',
      data: {
        token: createToken(user, role.nombre),
        user: { id: user.id, nombre: user.nombre, email: user.email, role: role.nombre }
      }
    });
  } catch (error) {
    console.error('Error al registrar:', error);
    res.status(500).json({
      success: false,
      message: 'Error al registrar usuario',
      data: null
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email }, include: Role });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas',
        data: null
      });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas',
        data: null
      });
    }

    const role = user.Role.nombre;

    res.json({
      success: true,
      message: 'Inicio de sesión correcto',
      data: {
        token: createToken(user, role),
        user: { id: user.id, nombre: user.nombre, email: user.email, role }
      }
    });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    res.status(500).json({
      success: false,
      message: 'Error al iniciar sesión',
      data: null
    });
  }
};
