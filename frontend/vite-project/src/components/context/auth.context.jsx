import {createContext , useState} from "react";

export const AuthContext = createContext({
    isAuthenticated: false,
    user: {
        email: "",
        name: "",
    },
    apploading: true,
});


export const AuthWrapper = ({children}) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState({
        email: "",
        name: "",
    });
    const [apploading, setAppLoading] = useState(true);

    return (
        <AuthContext.Provider value={{isAuthenticated, setIsAuthenticated, user, setUser, apploading, setAppLoading}}>
            {children}
        </AuthContext.Provider>
    )
}