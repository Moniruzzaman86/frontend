import {useEffect, useState} from 'react'
import {toast} from 'react-toastify'
import {useLocalStorage} from '../lib/useLocalStorage'
import {useUser} from './useUser'

export const useAuth = () => {
    const {user, addUser, removeUser, setUser} = useUser()
    const {getItem, setItem, removeItem} = useLocalStorage()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const storedUser = JSON.parse(getItem('user'))
        if (storedUser) {
            addUser(JSON.parse(storedUser))
        }
        setLoading(false)
    }, [])

    const login = (user) => {
        addUser(user)
        console.log(user)
        setItem('user', JSON.stringify(user))
    }

    const logout = () => {
        removeUser()
        removeItem('user')
    }

    useEffect(() => {
        const signedOut = () => {
            if (!getItem('user')) return
            logout()
            toast.info('You were signed out because the demo was reset. Sign in again, your cart is saved.')
        }
        window.addEventListener('signed-out', signedOut)
        return () => window.removeEventListener('signed-out', signedOut)
    })

    return {user, login, logout, setUser, loading}
}
