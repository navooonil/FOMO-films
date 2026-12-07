import fs from "node:fs";
import path from "node:path";
import { HomeExperience } from "@/components/HomeExperience";
import { siteContent } from "@/content/siteContent";

function fileExists(publicDir: string, publicPath: string) {
  return fs.existsSync(path.join(publicDir, publicPath.replace(/^\//, "")));
}

export default function HomePage() {
  const publicDir = path.join(process.cwd(), "public");

  const hasHeroMp4 = fileExists(publicDir, siteContent.hero.videoMp4);
  const hasHeroWebm = fileExists(publicDir, siteContent.hero.videoWebm);

  const availableServiceVideos = siteContent.services.items.map((service) =>
    fileExists(publicDir, service.videoSrc)
  );
  const availableShortVideos = siteContent.work.shortForm.reels.map((reel) =>
    fileExists(publicDir, reel.videoSrc)
  );
  const availableLongVideos = siteContent.work.longForm.films.map((film) =>
    fileExists(publicDir, film.videoSrc)
  );

  return (
    <HomeExperience
      hasHeroMp4={hasHeroMp4}
      hasHeroWebm={hasHeroWebm}
      availableServiceVideos={availableServiceVideos}
      availableShortVideos={availableShortVideos}
      availableLongVideos={availableLongVideos}
    />
  );
}
