import React, { createContext, useContext, useState } from 'react'

const HeaderContext = createContext()

const HeaderContextProvider = ({ children }) => {
    const [blackColor, setBlackColor] = useState(false)
    return (
        <HeaderContext.Provider value={{
            blackColor, setBlackColor
        }}>
            {children}
        </HeaderContext.Provider>
    )
}

export const useHeaderContext = () => useContext(HeaderContext)

export default HeaderContextProvider;