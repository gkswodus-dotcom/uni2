import { useState, useRef } from "react";
import { Volume2, VolumeX, Music, Users, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CHARACTERS, type Character } from "./data";

const IMAGES = [
  "https://d7a.uk/42/1.webp",
  "https://d7a.uk/42/2.webp",
  "https://d7a.uk/42/3.webp",
  "https://d7a.uk/42/4.webp",
  "https://d7a.uk/42/5.webp",
];

function CharacterCard({ character, onClick }: { character: Character, onClick: () => void }) {
  const isMain = character.role === 'main';
  return (
    <motion.div 
      whileHover={{ y: -10, scale: 1.02 }}
      className={`relative rounded-3xl overflow-hidden cursor-pointer shadow-xl border-4 ${isMain ? 'border-pink-300' : 'border-sky-300'} bg-white group`}
      onClick={onClick}
    >
      <div className={`aspect-[3/4] overflow-hidden bg-gray-100`}>
        <img 
          src={character.imageUrl} 
          onError={(e) => { e.currentTarget.src = 'https://d7a.uk/44/(NPC)/01.webp'; }}
          alt={character.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20 flex flex-col justify-end`}>
        <h3 className={`text-white ${isMain ? 'text-4xl' : 'text-3xl'} drop-shadow-md`}>{character.name}</h3>
        <p className="text-white/90 text-sm font-sans truncate">{character.occupation}</p>
      </div>
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-gray-800 shadow-md font-sans font-bold">
        {character.mbti}
      </div>
    </motion.div>
  );
}

export default function App() {
  const [view, setView] = useState<'intro' | 'webtoon' | 'characters'>('intro');
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleEnter = (targetView: 'webtoon' | 'characters') => {
    setView(targetView);
    if (audioRef.current) {
      audioRef.current.volume = 0.5; // Set reasonable volume
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((e) => console.error("Audio play failed:", e));
    }
  };

  const toggleBgm = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current
          .play()
          .catch((e) => console.error("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 font-bagel selection:bg-pink-200 selection:text-pink-900">
      <audio
        ref={audioRef}
        src="https://d7a.uk/42/test1.mp3"
        loop
        className="hidden"
      />

      <AnimatePresence mode="wait">
        {view === 'intro' ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-screen p-4 overflow-hidden relative"
          >
            {/* Campus Background Image */}
            <div className="absolute inset-0 z-0">
              <img 
                src="https://d7a.uk/42/uni.png" 
                alt="Campus Background" 
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-sky-50/50 backdrop-blur-sm"></div>
            </div>
            
            {/* Background decorations for youth/campus vibe */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse z-0"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse delay-700 z-0"></div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="z-10 flex flex-col items-center w-full max-w-md"
            >
              <img
                src="https://d7a.uk/42/logo.png"
                alt="Webtoon Logo"
                className="w-full object-contain mb-12 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
              />

              <div className="flex flex-col gap-6 w-full">
                <button
                  onClick={() => handleEnter('webtoon')}
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-xl md:text-2xl text-white transition-all duration-300 ease-in-out bg-sky-400 border-4 border-white rounded-full shadow-[0_0_20px_rgba(56,189,248,0.5)] hover:bg-sky-500 hover:shadow-[0_0_30px_rgba(56,189,248,0.7)] hover:-translate-y-1 w-full"
                >
                  <Music className="w-6 h-6 mr-3 animate-bounce" />
                  <span>웹툰과 테마곡 듣기</span>
                  <div className="absolute inset-0 h-full w-full rounded-full border-4 border-white opacity-0 group-hover:animate-ping"></div>
                </button>

                <button
                  onClick={() => handleEnter('characters')}
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-xl md:text-2xl text-white transition-all duration-300 ease-in-out bg-pink-400 border-4 border-white rounded-full shadow-[0_0_20px_rgba(244,114,182,0.5)] hover:bg-pink-500 hover:shadow-[0_0_30px_rgba(244,114,182,0.7)] hover:-translate-y-1 w-full"
                >
                  <Users className="w-6 h-6 mr-3 group-hover:animate-bounce" />
                  <span>등장인물 보기</span>
                  <div className="absolute inset-0 h-full w-full rounded-full border-4 border-white opacity-0 group-hover:animate-ping"></div>
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative pb-20 max-w-6xl mx-auto"
          >
            {/* Fixed Header/BGM Control */}
            <div className="fixed top-0 left-0 right-0 z-50 p-4 flex justify-between pointer-events-none max-w-6xl mx-auto">
              <div>
                <button
                  onClick={() => {
                    setView('intro');
                    window.scrollTo(0, 0);
                  }}
                  className="pointer-events-auto flex items-center px-6 h-14 bg-white/80 backdrop-blur-md rounded-full shadow-lg border-2 border-sky-200 text-sky-500 hover:bg-sky-100 transition-colors text-xl"
                >
                  ← 처음으로
                </button>
              </div>
              <button
                onClick={toggleBgm}
                className="pointer-events-auto flex items-center justify-center w-14 h-14 bg-white/80 backdrop-blur-md rounded-full shadow-lg border-2 border-pink-200 text-pink-500 hover:bg-pink-100 transition-colors"
                aria-label={isPlaying ? "Mute BGM" : "Play BGM"}
              >
                {isPlaying ? (
                  <Volume2 className="w-7 h-7" />
                ) : (
                  <VolumeX className="w-7 h-7" />
                )}
              </button>
            </div>

            {view === 'webtoon' && (
              <div className="pt-24 max-w-[720px] mx-auto shadow-2xl min-h-screen bg-white">
                <div className="flex flex-col w-full">
                  {IMAGES.map((src, index) => (
                    <img
                      key={index}
                      src={src}
                      alt={`Webtoon Page ${index + 1}`}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="w-full h-auto object-cover block"
                    />
                  ))}
                </div>
                <div className="py-12 flex justify-center items-center text-sky-400 text-2xl drop-shadow-md bg-white">
                  - TO BE CONTINUED -
                </div>
              </div>
            )}

            {view === 'characters' && (
              <div className="pt-24 px-4 min-h-screen">
                <div className="text-center mb-12">
                  <h1 className="text-4xl md:text-5xl text-sky-600 drop-shadow-md mb-4 bg-white/50 inline-block px-8 py-2 rounded-full shadow-sm border border-white/80">
                    등장인물 소개
                  </h1>
                </div>
                
                <div className="mb-16">
                  <h2 className="text-3xl text-pink-500 mb-8 pl-4 border-l-8 border-pink-400 bg-white/80 inline-block pr-6 py-2 rounded-r-2xl shadow-sm">
                    주연
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {CHARACTERS.filter(c => c.role === 'main').map(character => (
                      <CharacterCard key={character.name} character={character} onClick={() => setSelectedCharacter(character)} />
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl text-sky-500 mb-8 pl-4 border-l-8 border-sky-400 bg-white/80 inline-block pr-6 py-2 rounded-r-2xl shadow-sm">
                    조연
                  </h2>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {CHARACTERS.filter(c => c.role === 'supporting').map(character => (
                      <CharacterCard key={character.name} character={character} onClick={() => setSelectedCharacter(character)} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedCharacter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedCharacter(null)}></div>
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedCharacter(null)}
                className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white rounded-full p-2 text-gray-800 shadow-md transition-colors"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="w-full md:w-1/2 bg-gray-100 flex-shrink-0 h-[45vh] md:h-auto relative">
                <img 
                  src={selectedCharacter.imageUrl} 
                  onError={(e) => { e.currentTarget.src = 'https://d7a.uk/44/(NPC)/01.webp'; }}
                  alt={selectedCharacter.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-pink-500/90 backdrop-blur text-white px-4 py-1 rounded-full shadow-md md:text-lg">
                    {selectedCharacter.mbti}
                  </span>
                  <span className="bg-purple-500/90 backdrop-blur text-white px-4 py-1 rounded-full shadow-md md:text-lg">
                    {selectedCharacter.enneagram}
                  </span>
                </div>
              </div>

              <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto bg-sky-50/50">
                <div className="mb-6">
                  <h2 className="text-4xl text-sky-600 mb-2 drop-shadow-sm">{selectedCharacter.name}</h2>
                  <p className="text-xl text-gray-600 border-b-2 border-sky-100 pb-4 font-sans font-medium">{selectedCharacter.occupation}</p>
                </div>

                <div className="space-y-6 font-sans">
                  <div className="grid grid-cols-2 gap-4 text-gray-700 bg-white p-4 rounded-xl shadow-sm border border-sky-100 text-sm sm:text-base">
                    <div><span className="text-sky-500 font-bold mb-1 block">나이/성별</span> {selectedCharacter.age} / {selectedCharacter.gender}</div>
                    {selectedCharacter.birthday && <div><span className="text-sky-500 font-bold mb-1 block">생일</span> {selectedCharacter.birthday}</div>}
                    <div className="col-span-2 sm:col-span-1"><span className="text-sky-500 font-bold mb-1 block">키</span> {selectedCharacter.height}</div>
                  </div>

                  <div>
                    <h4 className="text-2xl text-pink-500 mb-3 font-bagel border-l-4 border-pink-400 pl-3">성격</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCharacter.personality.split('/').map((trait, i) => (
                        <span key={i} className="bg-white border border-pink-200 text-pink-600 px-3 py-1 rounded-full shadow-sm text-sm font-semibold">
                          #{trait}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedCharacter.description.length > 0 && (
                    <div className="pb-8">
                      <h4 className="text-2xl text-sky-500 mb-3 font-bagel border-l-4 border-sky-400 pl-3">특징</h4>
                      <ul className="space-y-3">
                        {selectedCharacter.description.map((desc, i) => (
                          <li key={i} className="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-sky-50 text-gray-700 leading-relaxed text-sm md:text-base">
                            {desc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
