import React from 'react'
import InputMask from 'react-input-mask'
import Field from '../field/Field'

export default function PhoneNumberField({register, errors, setStep, trigger}) {
    const checkInputPhoneValidation = async () => {
        const isValid = await trigger('phoneNumber')
        if (isValid) {
            setStep(2)
        }
    }

    return (
        <div className='flex flex-col flex-wrap w-full'>
            <Field label={'Enter your phone number'}>
                <>
                    <InputMask mask='+8899999-999999' maskChar='' {...register('phoneNumber')}>
                        {(inputProps) => (
                            <input
                                {...inputProps}
                                className='text-base font-medium placeholder:text-sm placeholder:font-medium mt-1.5 py-2 px-4 border border-gray-300 outline-none'
                                id='phoneNumber'
                                placeholder='Enter your phone number'
                            />
                        )}
                    </InputMask>
                    <div className='mt-1 text-danger text-sm' role='alert'>
                        {errors?.phoneNumber?.message}
                    </div>
                </>
            </Field>

            <Field>
                <button
                    className='mt-2.5 bg-red-500 font-bold py-2.5 text-white hover:bg-black transition-all duration-300'
                    onClick={checkInputPhoneValidation}
                    type='button'
                >
                    Continue
                </button>
            </Field>
        </div>
    )
}
