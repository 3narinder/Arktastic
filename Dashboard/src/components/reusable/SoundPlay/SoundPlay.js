import sound from "./notification.mp3";
const SoundPlay = () => {
  const audio = new Audio(sound);
  audio.play();
};

export default SoundPlay;
