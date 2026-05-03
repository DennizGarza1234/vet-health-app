import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://qqpmtsarcqddwkhltaul.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFxcG10c2FyY3FkZHdraGx0YXVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4MjUxNzQsImV4cCI6MjA5MzQwMTE3NH0._V5Ovcs8N983kV30zbocUYAbenO0MyuonyZYUpw7Op4"

export const supabase = createClient(supabaseUrl, supabaseKey)
