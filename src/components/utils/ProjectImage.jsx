import React, { useState } from "react";
import { Blurhash } from "react-blurhash";

const ProjectImage = ({ image, blurhash, alt }) => {
  const [loaded, setLoaded] = useState(false);
  const isVideo = image?.endsWith(".mp4") || image?.endsWith(".webm");

  return (
    <div className="relative h-60 w-full overflow-hidden rounded-xl bg-slate-100">
      {!loaded && blurhash && (
        <Blurhash
          hash={blurhash}
          width="100%"
          height="100%"
          resolutionX={32}
          resolutionY={32}
          punch={1}
          className="absolute top-0 left-0 h-full w-full"
        />
      )}
      {isVideo ? (
        <video
          src={image}
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setLoaded(true)}
          className={`absolute top-0 left-0 h-full w-full object-cover rounded-xl transition-all duration-700 group-hover/card:scale-105 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : (
        <img
          src={image}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`absolute top-0 left-0 h-full w-full object-cover rounded-xl transition-all duration-700 group-hover/card:scale-105 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          alt={alt}
        />
      )}
    </div>
  );
};

export default ProjectImage;
