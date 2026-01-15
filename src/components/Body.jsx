import { useState } from "react";
import "../App.css";

function Body() {
  const videos = [
    {
      id: "wbQsxWKfTSU",
      title: "Poppy - X (Official Music Video)",
      channel: "Poppy",
      subscribers: "3.11M subscribers",
      views: "17M views",
      time: "7 years ago",
    },
    {
      id: "fJlDyRbUtxI",
      title: "Poppy - BLOODMONEY (Official Music Video)",
      channel: "Poppy",
      subscribers: "3.11M subscribers",
      views: "8M views",
      time: "6 years ago",
    },
    {
      id: "5oQVTnq-UKk",
      title: "aespa 에스파 'Rich Man' MV",
      channel: "SMTOWN",
      subscribers: "33.5M subscribers",
      views: "49M views",
      time: "4 months ago",
    },
    {
      id: "hNFoCOKk7LE",
      title: "Lana Del Rey - Peppers (Audio) ft. Tommy Genesis",
      channel: "Lana Del Rey",
      subscribers: "18.2M subscribers",
      views: "15M views",
      time: "2 years ago",
    },
    {
      id: "56TZ3B8Qxsk",
      title: "Taylor Swift - The Black Dog (Official Lyric Video)",
      channel: "Taylor Swift",
      subscribers: "62.9M subscribers",
      views: "11M views",
      time: "1 year ago",
    },
    {
      id: "Os_heh8vPfs",
      title: "aespa 에스파 'Spicy' MV",
      channel: "SMTOWN",
      subscribers: "33.5M subscribers",
      views: "180M views",
      time: "2 years ago",
    },
    {
      id: "6FbdqwlR0H4",
      title: "Poppy - Bleach Blonde Baby (Official Video)",
      channel: "Poppy",
      subscribers: "3.11M subscribers",
      views: "6.2M views",
      time: "8 years ago",
    },
    {
      id: "gOtOWeD9YJk",
      title: "Taylor Swift - Chloe or Sam or Sophia or Marcus (Official Lyric Video)",
      channel: "Taylor Swift",
      subscribers: "62.9M subscribers",
      views: "6.5M views",
      time: "1 year ago",
    },
  ];

  const [currentVideo, setCurrentVideo] = useState(videos[0]);

  return (
    <div className="min-h-screen bg-white text-gray">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 p-4">
        <div className="flex-1 min-w-0">
          <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          <div className="mt-4">
            <div className="flex items-start justify-between gap-2">
              <h1 className="text-xl font-bold">{currentVideo.title}</h1>
            </div>
            <div className="flex flex-wrap items-center justify-between mt-3 gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="https://i.pinimg.com/736x/55/40/52/554052d77be63ca014371b3241abcaf6.jpg"
                  alt={currentVideo.channel}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{currentVideo.channel}</p>
                  <p className="text-xs text-gray-400">
                    {currentVideo.subscribers}
                  </p>
                </div>
                <button className="bg-black text-white font-semibold py-2 px-4 rounded-full hover:bg-gray-800">
                  Subscribe
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button className="bg-gray-200 py-2 px-4 rounded-full hover:bg-gray-300">
                  👍🏻
                </button>
                <button className="bg-gray-200 py-2 px-4 rounded-full hover:bg-gray-300">
                  👎🏻
                </button>
                <button className="bg-gray-200 py-2 px-4 rounded-full hover:bg-gray-300">
                  Share
                </button>
                <button className="bg-gray-200 py-2 px-4 rounded-full hover:bg-gray-300">
                  Save
                </button>
                <button className="bg-gray-200 py-2 px-4 rounded-full hover:bg-gray-300">
                  Download
                </button>
                <button className="bg-gray-200 py-2 px-4 rounded-full hover:bg-gray-300">
                  •••
                </button>
              </div>
            </div>

            <div className="bg-gray-100 p-3 mt-4 rounded-lg">
              <p className="text-sm">
                {currentVideo.views} • {currentVideo.time}
              </p>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-90 shrink-0 min-w-0">
          <h2 className="text-sm font-semibold mb-3">
            {" "}
            <button className="bg-gray-200 py-2 px-2 rounded-full hover:bg-gray-300">
              All
            </button>
            <button className="bg-gray-200 py-2 px-2 rounded-full hover:bg-gray-300">
              From your search
            </button>
            <button className="bg-gray-200 py-2 px-2 rounded-full hover:bg-gray-300">
              Related Video
            </button>
          </h2>

          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => setCurrentVideo(video)}
              className="flex item-centre gap-3 mb-4 cursor-pointer hover:bg-gray-100 p-2 rounded-lg"
            >
              <img
                className="w-40 aspect-video rounded-lg object-cover shrink-0"
                src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.title}
              />
              <div>
                <p className="text-sm font-semibold line-clamp-2">
                  {video.title}
                </p>
                <p className="text-xs text-gray-600">{video.channel}</p>
                <p className="text-xs text-gray-600">
                  {video.views} • {video.time}
                </p>
              </div>
              <button className="p-2 rounded-full hover:bg-gray-200 h-fit">
                ⋮
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Body;