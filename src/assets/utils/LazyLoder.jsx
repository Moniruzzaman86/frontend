import React, { Suspense } from "react";

export const LazyLoader = (Component) => {
    return ((props) => {
        return (
            <Suspense>
                <Component {...props} />
            </Suspense>
        )
    })
}
