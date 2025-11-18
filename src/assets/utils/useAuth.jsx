import {useEffect, useState} from 'react'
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

    return {user, login, logout, setUser, loading}
}
