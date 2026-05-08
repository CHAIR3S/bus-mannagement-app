-- Fix all table sequences to prevent duplicate key errors
-- Run this script if you encounter "duplicate key value violates unique constraint" errors

-- Fix rutas sequence
SELECT setval(
  pg_get_serial_sequence('rutas', 'id_ruta'),
  COALESCE((SELECT MAX(id_ruta) FROM rutas), 0) + 1,
  false
);

-- Fix paradas sequence
SELECT setval(
  pg_get_serial_sequence('paradas', 'id_parada'),
  COALESCE((SELECT MAX(id_parada) FROM paradas), 0) + 1,
  false
);

-- Fix roles sequence
SELECT setval(
  pg_get_serial_sequence('roles', 'id'),
  COALESCE((SELECT MAX(id) FROM roles), 0) + 1,
  false
);

-- Fix camiones sequence (if it has one)
SELECT setval(
  pg_get_serial_sequence('camiones', 'id'),
  COALESCE((SELECT MAX(id) FROM camiones), 0) + 1,
  false
);

-- Fix rutas_paradas sequence
SELECT setval(
  pg_get_serial_sequence('rutas_paradas', 'id_rutas_paradas'),
  COALESCE((SELECT MAX(id_rutas_paradas) FROM rutas_paradas), 0) + 1,
  false
);

-- Fix usuario_rutas_favoritas sequence
SELECT setval(
  pg_get_serial_sequence('usuario_rutas_favoritas', 'id_favorito'),
  COALESCE((SELECT MAX(id_favorito) FROM usuario_rutas_favoritas), 0) + 1,
  false
);

-- Display results
SELECT 
  'Sequences fixed successfully' as status,
  'Run your application again to test' as next_step;
