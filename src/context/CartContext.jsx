import {createContext, useContext, useReducer, useEffect} from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

export const CartContext = createContext()

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existingItem = state.items.find((item) => item.id === action.payload.id)
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map((item) =>
                        item.id === action.payload.id
                            ? {...item, quantity: item.quantity + action.payload.quantity}
                            : item
                    ),
                }
            } else {
                return {
                    ...state,
                    items: [...state.items, action.payload],
                }
            }
        }
        case 'ADD_ITEM_FORCE': {
            return {
                ...state,
                items: [...state.items, action.payload],
            }
        }
        case 'REMOVE_ITEM': {
            const index = action.payload
            return {
                ...state,
                items: state.items.filter((_, i) => i !== index),
            }
        }
        case 'UPDATE_ITEM_QUANTITY': {
            const { index, quantity } = action.payload
        
            if (quantity === 0) {
                return {
                    ...state,
                    items: state.items.filter((_, i) => i !== index),
                }
            }
        
            return {
                ...state,
                items: state.items.map((item, i) =>
                    i === index ? { ...item, quantity } : item
                ),
            }
        }
        case 'CLEAR_CART': {
            return {
                ...state,
                items: [],
            }
        }
        case 'LOAD_CART': {
            return {
                ...state,
                items: action.payload,
            }
        }
        default:
            return state
    }
}

export const CartProvider = ({children}) => {
    const [storedCart, setStoredCart] = useLocalStorage('cart', [])
    const [state, dispatch] = useReducer(cartReducer, {items: storedCart})

    
    useEffect(() => {
        setStoredCart(state.items)
    }, [state.items, setStoredCart])

    const addItem = (item) => {
        dispatch({type: 'ADD_ITEM', payload: item})
    }

    const addItemForce = (item) => {
        dispatch({type: 'ADD_ITEM_FORCE', payload: item})                                               
    }                                                  

    const removeItem = (index) => {
        dispatch({ type: 'REMOVE_ITEM', payload: index })
    }

    const updateItemQuantity = (index, quantity) => {
        dispatch({ type: 'UPDATE_ITEM_QUANTITY', payload: { index, quantity } })
    }

    const clearCart = () => {
        dispatch({type: 'CLEAR_CART'})
    }

    const calculateTotal = () => {
        return state.items.reduce((total, item) => total + (item?.product_variation?.price || item.final_price) * item.quantity, 0)
    }

    const totalItems = state.items.length

    return (
        <CartContext.Provider
            value={{
                cart: state.items,
                addItem,
                removeItem,
                updateItemQuantity,
                clearCart,
                calculateTotal,
                totalItems,
                addItemForce
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    return useContext(CartContext)
}
