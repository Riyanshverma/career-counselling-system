import { supabase } from '../Database/supabase.client.js'
import jwt from 'jsonwebtoken'

export class AuthService {
    static async signUp({ email, password, firstName, lastName }) {
        try {
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: email.toLowerCase().trim(),
                password,
                options: {
                    data: {
                        first_name: firstName,
                        last_name: lastName
                    }
                }
            })

            if (authError) throw authError

            const { data: profileData, error: profileError } = await supabase
                .from('user_profiles')
                .insert([{
                    id: authData.user.id,
                    first_name: firstName,
                    last_name: lastName,
                    email: email.toLowerCase().trim(),
                    is_profile_complete: false
                }])
                .select()
                .single()

            if (profileError) {
                await supabase.auth.admin.deleteUser(authData.user.id)
                throw profileError
            }

            const token = jwt.sign(
                { userId: authData.user.id, email: authData.user.email },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            )

            return { user: authData.user, profile: profileData, token }
        } catch (error) {
            throw error
        }
    }

    static async signIn({email, password}){
        try {
            const {data: authData, error: authError} = await supabase.auth.signInWithPassword({
                email: email.toLowerCase().trim(),
                password
            })

            if(authError) throw authError

            const{data: profileData, error: profileError} = await supabase
            .from('user_profiles')
            .select('*')
            .eq('id', authData.user.id)
            .single()

            if (profileError) throw profileError

            const token = jwt.sign(
                {userId: authData.user.id, email: authData.user.email},
                process.env.JWT_SECRET,
                {expiresIn: '24h'}
            )

            return {user: authData, profile: profileData, token}            
        } catch (error) {
            throw error
        }
    }

    static async completeProfile(userId, profileData) {
        try {
            const { data, error } = await supabase
                .from('user_profiles')
                .update({
                    student_class: profileData.studentClass,
                    current_stream: profileData.currentStream,
                    school_name: profileData.schoolName,
                    is_profile_complete: true
                })
                .eq('id', userId)
                .select()
                .single()

            if (error) throw error
            return data
        } catch (error) {
            throw error
        }
    }
}