import { useEffect, useState } from "react";

export const useRouts = () => {
  const [url, setUrl] = useState(window.location.pathname);

  useEffect(() => {
    const location = () => {
      setUrl(window.location.pathname);
    };

    window.addEventListener("popstate", location);

    return () => {
      window.removeEventListener("popstate", location);
    };
  }, []);

  return url;
};

const Router = (props) => {
  const { routes } = props;
  const url = useRouts();
  const Page = routes[url] ?? routes["404"];

  return <Page />;
};

export default Router;
