/** Fixed looping video with a dark layer, shared by pages that use the home page theme. Place inside a root with `isolate bg-black`.
 *  fit="contain" shows the whole frame (e.g. a phone-shaped video) and fills the empty sides with a soft blurred copy. */
export function VideoBackdrop({
  src = "/home-bg.mp4",
  poster = "/satin-bg.webp",
  dim = "bg-black/75",
  fit = "cover",
  soft = false,
}: {
  src?: string;
  poster?: string;
  dim?: string;
  fit?: "cover" | "contain";
  /** light blur, so that the content in front stands out */
  soft?: boolean;
}) {
  return (
    <>
      {fit === "contain" && (
        <video
          className="pointer-events-none fixed inset-0 -z-10 h-full w-full scale-110 object-cover blur-2xl"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      )}
      <video
        className={`pointer-events-none fixed inset-0 -z-10 h-full w-full ${
          fit === "contain" ? "object-contain" : "object-cover"
        } ${soft ? "scale-[1.03] blur-[3px]" : ""}`}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className={`pointer-events-none fixed inset-0 -z-10 ${dim}`} aria-hidden="true" />
    </>
  );
}
