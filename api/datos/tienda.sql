DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS productos;

CREATE TABLE productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo TEXT NOT NULL UNIQUE,
    nombre TEXT NOT NULL,
    categoria TEXT NOT NULL,
    precio REAL NOT NULL,
    ahorro_mensual REAL NOT NULL,
    stock INTEGER NOT NULL
);

CREATE TABLE pedidos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente TEXT NOT NULL,
    fecha TEXT NOT NULL,
    total REAL NOT NULL,
    items_json TEXT NOT NULL
);

INSERT INTO productos (codigo, nombre, categoria, precio, ahorro_mensual, stock) VALUES
('EA001', 'Bombillo LED 12W (Pack x4)', 'iluminacion', 45000, 12000, 30),
('EA002', 'Regleta Inteligente Wi-Fi', 'automatizacion', 98000, 18000, 20),
('EA003', 'Medidor de Consumo Energético Plug-in', 'medidores', 65000, 15000, 25),
('EA004', 'Termostato Inteligente para Aire Acondicionado', 'climatizacion', 220000, 45000, 12),
('EA005', 'Panel Solar Portátil 20W para Carga', 'renovables', 180000, 22000, 15),
('EA006', 'Sensor de Movimiento Inalámbrico', 'automatizacion', 52000, 10000, 28),
('EA007', 'Ventilador de Torre Bajo Consumo', 'climatizacion', 145000, 32000, 18),
('EA008', 'Kit de Sellos Térmicos para Puertas', 'aislamiento', 35000, 9000, 40);