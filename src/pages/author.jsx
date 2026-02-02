function Author() {
  return (
    <div
      className="
        w-full sm:max-w-xs md:max-w-sm lg:max-w-md
        bg-blue-950/90 rounded-2xl
        shadow-2xl shadow-blue-900/50
        p-5 flex flex-col items-center gap-4
        transition-transform hover:scale-105
        absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
      "
    >
      <img
        src="/avatar.svg"
        alt="avatar"
        className="
          w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24
          rounded-full border-2 border-blue-300
        "
      />
      <h2 className="text-white text-xl sm:text-2xl md:text-3xl font-semibold">
        rodrigo
      </h2>
      <div
        className="
          flex flex-col sm:flex-row justify-between w-full
          bg-blue-900/50 rounded-xl p-3 sm:p-4 gap-3 sm:gap-4 text-white text-sm sm:text-base font-medium
        "
      >
        <div className="flex flex-col items-center">
          <span className="text-lg sm:text-xl md:text-2xl font-bold">1983</span>
          <span>Лайков</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-lg sm:text-xl md:text-2xl font-bold">78</span>
          <span>Комментарии</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-lg sm:text-xl md:text-2xl font-bold">70%</span>
          <span>Рейтинг</span>
        </div>
      </div>
    </div>
  );
}

export default Author;
