import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ovsmyppocyzwkyihpqag.supabase.co';

const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im92c215cHBvY3l6d2t5aWhwcWFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI3MTUzMjYsImV4cCI6MjA4ODI5MTMyNn0.p7gXpGqku2UE-uDka4JEL0f89ZiJg5qEVEowEgqj1gM';

export const supabase = createClient(supabaseUrl, supabaseKey);
