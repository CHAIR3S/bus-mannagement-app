-- Script para corregir la secuencia de la tabla rutas
-- Este script asegura que la secuencia esté sincronizada con el máximo ID existente

DO $$
DECLARE
    max_id INTEGER;
    sequence_name TEXT;
BEGIN
    -- Obtener el máximo id_ruta actual
    SELECT COALESCE(MAX(id_ruta), 0) INTO max_id FROM rutas;
    
    -- Obtener el nombre de la secuencia
    SELECT pg_get_serial_sequence('rutas', 'id_ruta') INTO sequence_name;
    
    -- Si existe la secuencia, actualizarla
    IF sequence_name IS NOT NULL THEN
        EXECUTE format('SELECT setval(%L, %s, true)', sequence_name, max_id);
        RAISE NOTICE 'Secuencia % actualizada a %', sequence_name, max_id;
    ELSE
        RAISE NOTICE 'No se encontró secuencia para rutas.id_ruta';
    END IF;
END $$;
