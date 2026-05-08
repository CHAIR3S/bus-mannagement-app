-- Fix the rutas table sequence to prevent duplicate key errors
-- This script resets the sequence to the correct value based on existing data

-- Reset the sequence for id_ruta to the maximum existing value + 1
SELECT setval(
  pg_get_serial_sequence('rutas', 'id_ruta'),
  COALESCE((SELECT MAX(id_ruta) FROM rutas), 0) + 1,
  false
);

-- Verify the sequence is now correct
SELECT 
  'rutas' as table_name,
  pg_get_serial_sequence('rutas', 'id_ruta') as sequence_name,
  last_value as current_sequence_value,
  (SELECT MAX(id_ruta) FROM rutas) as max_table_value
FROM pg_sequences 
WHERE sequencename = pg_get_serial_sequence('rutas', 'id_ruta')::regclass::text;
