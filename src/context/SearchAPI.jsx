import React, { createContext, useState } from 'react'

export const SearchAPIContext = createContext();

export function SearchAPI({ children }) {
    const [keyWord, setKeyWord] = useState('');
    return (
        <SearchAPIContext.Provider value={{ keyWord, setKeyWord }}>
            {children}
        </SearchAPIContext.Provider>
    )
}
