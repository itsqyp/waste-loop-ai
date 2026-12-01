import { useEffect, useState } from "react";

import LoginForm from "../components/LoginForm";

import backgroundData from "../data/loginBackgrounds.json";

import background1 from "../assets/login-auth-background.png";
import background2 from "../assets/login-auth-background-2.png";

const backgroundImages: Record<string, string> = {
  "login-auth-background.png": background1,
  "login-auth-background-2.png": background2,
};

const backgrounds = backgroundData.backgrounds.map((background) => ({
  ...background,
  src: backgroundImages[background.image],
}));

function LoginPage() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % backgrounds.length);
    }, backgroundData.interval);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-jet-black">
      {/* Background Images */}
      {backgrounds.map((background, index) => (
        <div
          key={background.id}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity ease-in-out"
          style={{
            backgroundImage: `url(${background.src})`,
            opacity: activeIndex === index ? 1 : 0,
            transitionDuration: `${backgroundData.transitionDuration}ms`,
          }}
        />
      ))}

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-jet-black/10" />

      {/* Login Form */}
      <div className="relative z-10 flex min-h-screen items-center px-6 py-12 sm:px-12 lg:px-20 xl:px-12">
        <div className="w-full max-w-xl">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
