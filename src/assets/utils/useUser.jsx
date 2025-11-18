import {useCallback, useState} from 'react'

export const useUser = () => {
    const [user, setUser] = useState(null)

    const addUser = useCallback((newUser) => {
        setUser(newUser)
    }, [])

    const removeUser = useCallback(() => {
        setUser(null)
    }, [])

    return {user, addUser, removeUser, setUser}
}
