import React from 'react'

export default function Field({label, children, htmlFor, error}) {
    const getChildrenId = (children) => {
        const child = React.Children.only(children)
        if ('id' in child?.props) {
            return child.props.id
        }
    }
    const id = htmlFor || getChildrenId(children)

    return (
        <div className='flex flex-col flex-wrap'>
            {label && (
                <label className='text-base font-medium text-black/60' htmlFor={id}>
                    {label}
                </label>
            )}
            {children}
            {!!error && <div className='text-red-500' role='alert'>{error.message}</div>}
        </div>
    )
}
