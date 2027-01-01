import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import React from 'react'
import ReactDOM from 'react-dom/client'
import {RouterProvider} from 'react-router-dom'
import '@fontsource-variable/inter/wght.css'
// Inter has no ৳ sign, so Anek Bangla supplies it
import '@fontsource-variable/anek-bangla/wght.css'
import './App.css'
import {AuthProvider} from './context/AuthContext'
import BrandProvider from './context/BrandsContext'
import {CartProvider} from './context/CartContext'
import CategoriesProvider from './context/CategoriesContext'
import SliderProvider from './context/SliderContext'
import ThemeContextProvider from './context/ThemContext'
import './index.css'
import {Routes} from './routes/Routes'
import {startInstallable} from './assets/lib/installApp'
import 'react-toastify/dist/ReactToastify.css';


import "react-multi-carousel/lib/styles.css";

import 'react-dropdown/style.css';
import { ToastContainer } from 'react-toastify'
import SettingsProvider from './context/SettingsContext'



startInstallable()

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <AuthProvider>
            <QueryClientProvider client={queryClient}>
                <ThemeContextProvider>
                    <CartProvider>
                        <CategoriesProvider>
                            <BrandProvider>
                                <SettingsProvider>
                                    <SliderProvider>
                                        <>
                                            <RouterProvider router={Routes} />
                                            <ToastContainer />
                                        </>
                                        {/* <ReactQueryDevtools initialIsOpen={false} /> */}
                                    </SliderProvider>
                                </SettingsProvider>
                            </BrandProvider>
                        </CategoriesProvider>
                    </CartProvider>
                </ThemeContextProvider>
            </QueryClientProvider>
        </AuthProvider>
    </React.StrictMode>
)
