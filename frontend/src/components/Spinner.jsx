function Spinner({ fullScreen = false }) {
  const spinner = (
    <div className="flex justify-center items-center">
      <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-60 flex items-center justify-center z-50">
        {spinner}
      </div>
    );
  }

  return spinner;
}

export default Spinner;