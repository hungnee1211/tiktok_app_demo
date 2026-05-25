import { Heart, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";

interface Props {
  likesCount: number;
}

export default function VideoActions({ likesCount }: Props) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(likesCount);

  const handleLike = () => {
    if (liked) {
      setLikes((prev) => prev - 1);
    } else {
      setLikes((prev) => prev + 1);
    }

    setLiked(!liked);
  };

  return (
    <div className="flex flex-col items-center gap-6 text-white">
      <button onClick={handleLike}>
        <Heart
          className={`w-8 h-8 ${
            liked ? "fill-red-500 text-red-500" : ""
          }`}
        />
      </button>

      <span>{likes}</span>

      <MessageCircle className="w-8 h-8" />

      <Share2 className="w-8 h-8" />
    </div>
  );
}