import React, { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { LazyLoader } from '../assets/utils/LazyLoder'
import { useAuthContext } from '../context/AuthContext'
import Root from '../layout/Root'

const PrivateRoute = ({element, ...rest}) => {
    const {user, loading} = useAuthContext()
    if (loading) {
        return <div className='h-[700px]'></div>
    }
    return user ? element : <Navigate to='/user/login' />
}

const LazyLoaderHomePage = LazyLoader(lazy(() => import('../pages/homePage/HomePage')))
const LazyLoaderCategoriePage = LazyLoader(lazy(() => import('../pages/categoriePage/CategoriePage')))
const LazyLoaderSingleProductPage = LazyLoader(lazy(() => import('../pages/product/ProductPage')))
const LazyLoaderCartPage = LazyLoader(lazy(() => import('../pages/cartPage/CartPage')))
const LazyLoaderCheckoutPage = LazyLoader(lazy(() => import("../pages/checkoutPage/CheckoutPage")))
const LazyLoaderTrackOrderPage = LazyLoader(lazy(() => import("../pages/checkoutPage/TrackOrder")))
const LazyLoaderLoginPage = LazyLoader(lazy(() => import('../pages/login/Login')))
const LazyLoaderRegisterPage = LazyLoader(lazy(() => import('../pages/registerPage/RegisterPage')))
const LazyLoaderAccountUserInformation = LazyLoader(lazy(() => import('../pages/accountUserInformationPage/AccountUserInformationPage')))
const LazyUserContactPage = LazyLoader(lazy(() => import("../pages/user/contact/UserContactPage")))
const LazyUserReviewRatingPage = LazyLoader(lazy(() => import("../pages/user/reviewRating/ReviewRating")))
const LazyUserMyOrdersPage = LazyLoader(lazy(() => import("../pages/user/oders/OrdersPage")))
const LazyManageAddress = LazyLoader(lazy(() => import("../pages/user/oders/ManageAddress")))
const LazyUserMyOrderDetailsPage = LazyLoader(lazy(() => import("../pages/user/oders/OrdersDetails")))
const LazyUserNotificationPage = LazyLoader(lazy(() => import("../pages/user/notification/Notification")))
const LazyUserWishlistPage = LazyLoader(lazy(() => import("../pages/user/wishlist/Wishlist")))
const LazyLoaderNotFoundPage = LazyLoader(lazy(() => import('../pages/notFoundPage/NotFoundPage')))
const LazyLoaderCategoryScreen = LazyLoader(lazy(() => import('../pages/delowar/CategoryScreen')))
const LazyLoaderPreRegistrationScreen = LazyLoader(lazy(() => import('../pages/delowar/PreRegistration')))
const LazyLoaderRetailerRequestScreen = LazyLoader(lazy(() => import('../pages/delowar/RetailerRequest')))
const LazyInfoPage = LazyLoader(lazy(() => import('../pages/info/InfoPage')))
const HomePagenew = LazyLoader(lazy(() => import('../pages/homePage/HomePagenew')))

export const Routes = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        children: [
            {
                path: '/',
                element: <HomePagenew />,
            },
            {
                path: '/shop/:randomCategorieORBrand',
                element: <LazyLoaderCategoriePage />,
            },
            {
                path: '/category',
                element: <LazyLoaderCategoryScreen />,
            },
            {
                path: '/product/:productName',
                element: <LazyLoaderSingleProductPage />,
            },
            {
                path: '/info/:page',
                element: <LazyInfoPage />,
            },
            {
                path: '/cart',
                element: <LazyLoaderCartPage />,
            },
            {
                path: "/checkout",
                element: <LazyLoaderCheckoutPage />
            },
            {
                path: "/track-order",
                element: <LazyLoaderTrackOrderPage />
            },
            {
                path: "/pre-registration",
                element: <LazyLoaderPreRegistrationScreen />
            },
            {
                path: "/retailer-request",
                element: <LazyLoaderRetailerRequestScreen />
            },
            {
                path: '/account/user-information',
                element: <PrivateRoute element={<LazyLoaderAccountUserInformation />} />,
            },
            {
                path: '/account/addresses',
                element: <PrivateRoute element={<LazyManageAddress />} />,
            },
            {
                path: '/contact-us',
                element: <PrivateRoute element={<LazyUserContactPage />} />
            },
            {
                path: '/account/review-and-ratings',
                element: <PrivateRoute element={<LazyUserReviewRatingPage />} />
            },
            {
                path:"/account/notifications",
                element: <PrivateRoute element={<LazyUserNotificationPage />} />
            },
            {
                path: "/account/my-wishlist",
                element: <PrivateRoute element={<LazyUserWishlistPage />} />
            },
            {
                path: "/account/my-orders",
                element: <PrivateRoute element={<LazyUserMyOrdersPage />} />
            },
            {
                path: "/account/my-orders/:orderId",
                element: <PrivateRoute element={<LazyUserMyOrderDetailsPage />} />
            },
            {
                path: '/user/login',
                element: <LazyLoaderLoginPage />,
            },
            {
                path: '/user/register',
                element: <LazyLoaderRegisterPage />,
            },
            {
                path: '*',
                element: <LazyLoaderNotFoundPage />,
            },
        ],
    },
])
