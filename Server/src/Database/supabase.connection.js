import { createClient } from "@supabase/supabase-js";

const connectDB = async () => {
  try {
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { persistSession: false } }
    )

    const { data, error } = supabase
    if(error) {
      throw error
    }
    
    return supabase
  } catch (error) {
    console.log(`Error connecting to database: ${error.message}`)
    throw error
  }
}

export { connectDB }
