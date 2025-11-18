import {createContext, useContext} from 'react'
import {useAuth} from '../assets/utils/useAuth'

export const AuthContext = createContext({
    user: null,
    login: () => {},
    logout: () => {},
    setUser: () => {},
    loading: true,
})

const AuthProvider = ({children}) => {
    const {user, login, logout, setUser, loading} = useAuth()

    return <AuthContext.Provider value={{user, login, logout, setUser, loading}}>{children}</AuthContext.Provider>
}

const useAuthContext = () => useContext(AuthContext)

export {AuthProvider, useAuthContext}
