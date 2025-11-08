import { app } from "./app.js";
import { connectDB } from "./Database/index.js";

let supabase

(async () => {
  try {
    supabase = await connectDB()
    const port = process.env.PORT || 8000
    app.listen(port, () => {
      console.log(`Server running at port: ${port}`)
    })
  } catch (error) {
    console.error(`Failed to create DB instance and start server: ${error.message}`)
    process.exit(1);
  }
})();

export { supabase }