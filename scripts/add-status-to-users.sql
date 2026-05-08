-- Agregar campo 'estatus' a la tabla users para manejar el estado de los operadores
-- Los valores posibles son: 'Activo', 'Inactivo', 'Vacaciones'

ALTER TABLE users ADD COLUMN IF NOT EXISTS estatus VARCHAR(50) DEFAULT 'Activo';

-- Actualizar usuarios existentes con el estatus 'Activo' por defecto
UPDATE users SET estatus = 'Activo' WHERE estatus IS NULL;

-- Agregar campo 'status' a la tabla camiones si no existe
ALTER TABLE camiones ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'Activo';

-- Actualizar camiones existentes con el status 'Activo' por defecto
UPDATE camiones SET status = 'Activo' WHERE status IS NULL;
