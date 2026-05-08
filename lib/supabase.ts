import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://ogpecyaznhmamovjwqfs.supabase.co"
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9ncGVjeWF6bmhtYW1vdmp3cWZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDUzNDEzOTUsImV4cCI6MjA2MDkxNzM5NX0.7Sw_6yf77p08PLcuJUMynPGk_HJwSDHq7D3RlwApcuc"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
