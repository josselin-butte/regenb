interface VideoBlockProps {
  src: string;
  poster: string;
  label: string;
  caption: string;
}

const VideoBlock = ({ src, poster, label, caption }: VideoBlockProps) => (
  <div className="mx-auto w-full max-w-[340px]">
    <video
      className="aspect-[9/16] w-full rounded-2xl bg-primary/10 object-cover shadow-sm"
      src={src}
      poster={poster}
      controls
      playsInline
      preload="none"
      width={720}
      height={1280}
      aria-label={label}
    />
    <p className="mt-3 text-center text-sm text-muted-foreground">{caption}</p>
  </div>
);

export default VideoBlock;