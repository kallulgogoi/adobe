import { BsThreeDots } from "react-icons/bs";
const Home = () => {
  const imageContent = [
    {
      title: "Card title1",
      data: "Optional metadata should be kept to two or three lines.1",
    },
    {
      title: "Card title2",
      data: "Optional metadata should be kept to two or three lines.2",
    },
    {
      title: "Card title3",
      data: "Optional metadata should be kept to two or three lines.3",
    },
    {
      title: "Card title4",
      data: "Optional metadata should be kept to two or three lines.4",
    },
    {
      title: "Card title4",
      data: "Optional metadata should be kept to two or three lines.4",
    },
    {
      title: "Card title4",
      data: "Optional metadata should be kept to two or three lines.4",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#1e1e1e] text-white">
      {/* Hero Section */}
      <div className="pr-6 pt-6 pl-6">
        <div
          className="bg-cover bg-center h-80 w-full rounded-lg text-white flex items-center justify-center text-center relative"
          style={{ backgroundImage: "url('/images/home.png')" }}
        >
          {/* Content Layer */}
          <div className="relative z-10 px-6 py-8">
            <h1 className="text-3xl md:text-4xl font-semibold mb-4">
              Your AI PDF Explorer
            </h1>
            <button className="px-6 py-2 rounded-full font-medium bg-blue-500 text-white ring-2 ring-blue-400 ring-offset-4 ring-offset-[#1e1e1e] hover:ring-4 hover:bg-blue-600 transition-all duration-300">
              Get Started
            </button>
          </div>
        </div>
      </div>

      {/* Card Section */}
      <div className="mt-8 px-6">
        <div className="flex gap-10 overflow-x-auto pb-4 home-scroll scroll-smooth no-scrollbar">
          {imageContent.map((mp, index) => (
            <div
              key={index}
              className="min-w-[260px] max-w-[280px] bg-[#2a2a2a] border border-[#3a3a3a] rounded-xl shadow-md transition-transform hover:scale-105 duration-300"
            >
              <img
                className="w-full h-40 object-cover rounded-t-xl"
                src="https://res.cloudinary.com/dgechlqls/image/upload/v1754682915/sebjxkgaabmryc2zyxwo.jpg"
                alt="Card"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold flex items-center justify-between text-white">
                  {mp.title} <BsThreeDots />
                </h3>
                <p className="mt-2 text-sm text-gray-300">{mp.data}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
