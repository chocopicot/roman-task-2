function Header() {
  return (
    <header className="HeFo">
      <div
        className="
      flex items-center gap-3 
      bg-blue-900 w-fit p-3 rounded-2xl 
      hover:scale-105 transition-transform duration-500 ease-in-out"
      >
        <img
          src="/logo.svg"
          alt="logo"
          className="w-16 h-auto hover:scale-105 transition-transform ease-in-out duration-1000"
        />
        <span>Roman</span>
      </div>
    </header>
  );
}

export default Header;
