import React,
{
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

import { authService }
  from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({
                               children,
                             }) => {

  const [user, setUser] =
      useState(() => {
        const savedUser =
            localStorage.getItem("user");

        return savedUser
            ? JSON.parse(savedUser)
            : null;
      });

  const [token, setToken] =
      useState(
          localStorage.getItem("token")
      );

  const [loading, setLoading] =
      useState(true);

  useEffect(() => {
    const initAuth =
        async () => {

          if (!token) {
            setLoading(false);
            return;
          }

          try {
            const profile =
                await authService
                    .getProfile();

            setUser(profile);

            localStorage.setItem(
                "user",
                JSON.stringify(profile)
            );

          } catch (error) {

            console.error(error);

            logout();
          }

          setLoading(false);
        };

    initAuth();

  }, [token]);

  const login =
      async (credentials) => {

        const data =
            await authService
                .login(credentials);

        if (
            data.token ===
            "User Not Found" ||
            data.token ===
            "Invalid Credentials"
        ) {

          throw new Error(
              data.token
          );
        }

        localStorage.setItem(
            "token",
            data.token
        );

        setToken(data.token);

        try {
          const profile =
              await authService
                  .getProfile();

          setUser(profile);

          localStorage.setItem(
              "user",
              JSON.stringify(profile)
          );

        } catch (error) {
          console.error(error);
        }

        return data;
      };

  const register =
      async (userData) => {

        return await authService
            .register(userData);
      };

  const logout = () => {

    setUser(null);

    setToken(null);

    localStorage.removeItem(
        "token"
    );

    localStorage.removeItem(
        "user"
    );
  };

  return (
      <AuthContext.Provider
          value={{
            user,
            token,
            loading,
            isAuthenticated:
                !!token,
            login,
            register,
            logout,
          }}
      >
        {children}
      </AuthContext.Provider>
  );
};

export const useAuth =
    () => useContext(AuthContext);