import { supabase } from "./supabase.client.js";

const db = async function dbConnection() {
  try {
    const { data, error } = supabase

    if (error) throw error;
    console.log("Connection Successful");
    return true;
  } catch (error) {
    console.error("Connection failed due to: ", error);
    return false;
  }
};

export { db };
