import { app } from "./app.js";
import { db } from "./Database/supabase.connection.js";

(async()=>{
    try {
        app.listen(process.env.PORT, ()=> {
            console.log(`Server is running ${process.env.PORT}`);
            
        })

        db();
    } catch (error) {
        console.log(error);
        
    }
})();