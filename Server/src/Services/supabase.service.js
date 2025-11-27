import { supabase } from '../index.js'

class SupabaseService {
    async checkIdentity(email, table = 'users') {
        try {
            const { data, error } = await supabase.from(table).select('id, first_name, last_name, email, test_results').eq('email', email.toLowerCase().trim()).maybeSingle()
            if (error) {
                throw error
            }

            return data || false
        } catch (error) {
            console.error(`Error checking identity: ${error}`)
            throw error
        }
    }

    async signUp(email, password, first_name, last_name) {
        try {
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: email.toLowerCase().trim(),
                password,
                options: {
                    data: {
                        first_name,
                        last_name
                    }
                }
            })
            if (authError) {
                throw authError
            }

            const { data: profileData, error: profileError } = await supabase.from('users').insert([{
                id: authData.user.id,
                first_name,
                last_name,
                email: email.toLowerCase().trim(),
                is_profile_complete: false
            }]).select().single()
            if (profileError) {
                await supabase.auth.admin.deleteUser(authData.user.id)
                throw profileError
            }
            
            return {
                user: {
                    id: profileData.id,
                    first_name: profileData.first_name,
                    last_name: profileData.last_name,
                    email: profileData.email,
                    test_results: profileData.test_results
                }
            }
        } catch (error) {
            console.error(`Error creating user: ${error}`)
            throw error
        }
    }


    async logIn(email, password) {
        try {
            const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
                email: email.toLowerCase().trim(),
                password
            })
            if (authError) {
                throw authError
            }

            return true
        } catch (error) {
            console.error(`Error logging in: ${error}`)
            throw error
        }
    }

    async logOut() {
        try {
            const { error } = await supabase.auth.signOut()
            if (error) {
                throw error
            }

            return true
        } catch (error) {
            console.error(`Error logging out: ${error}`)
            throw error
        }
    }

    async jobInterests(table) {
        try {
            const { data, error } = await supabase.from(table).select('*')
            if (error) {
                throw error
            }

            if (data.length === 0) {
                throw new Error('No job interests found.')
            }

            return data
        } catch (error) {
            console.error(`Error finding job interests: ${error}`)
            throw error
        }
    }

    async testResult(id, test_result) {
        try {
            const { data: user, error: fetchError } = await supabase.from('users').select('test_results').eq('id', id).single()
            if (fetchError) {
                throw fetchError
            }

            const currentResults = user.test_results
            currentResults.push(test_result)
            const { error: updateError } = await supabase.from('users').update({ test_results: currentResults }).eq('id', id)
            if(updateError) {
                throw updateError
            }
            
            return true
        } catch (error) {
            console.error(`Error inserting test result: ${error}`)
            throw error
        }
    }
}

const supabaseService = new SupabaseService()

export { supabaseService }