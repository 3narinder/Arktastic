const ChatLoader = () => {
  return (
    <div className="pt-3 pb-2 px-5 text-sm bg-zinc-100 rounded-lg inline-block">
      <div className="flex items-center">
        <div class="bg-blue-600 p-1.5 mr-0.5 w-2.5 h-2.5 rounded-full animate-bounce circle-1"></div>
        <div class="bg-blue-600 p-1.5 mr-0.5 w-2.5 h-2.5 rounded-full animate-bounce circle-2"></div>
        <div class="bg-blue-600 p-1.5 w-2.5 h-2.5 rounded-full animate-bounce circle-3"></div>
      </div>
    </div>
  );
};

export default ChatLoader;
