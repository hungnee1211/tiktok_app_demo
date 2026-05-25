interface Props {
  authorName: string;
  description: string;
}

export default function VideoInfo({
  authorName,
  description,
}: Props) {
  return (
    <div className="text-white">
      <h3 className="font-bold text-lg">
        {authorName}
      </h3>

      <p className="text-sm mt-2">
        {description}
      </p>
    </div>
  );
}