import { useEffect } from "react";
import type { ComponentType, FC } from "react";
import { useNavigate } from "react-router-dom";

const withAuth = <P extends object>(
  WrappedComponent: ComponentType<P>
): FC<P> => {
  return (props: P) => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
      if (!token) {
        navigate("/login");
      }
    }, [token, navigate]);

    if (!token) return null;

    return <WrappedComponent {...props} />;
  };
};

export default withAuth;
