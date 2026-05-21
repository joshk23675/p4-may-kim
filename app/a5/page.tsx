import { Image } from "@heroui/image";

import { title } from "@/components/primitives";
export default function AboutPage() {
  return (
    <div>
      <h1 className={title()}>Defending the Prowler</h1>
      <p>He was forced to kill his nephew by Kingpin but died saving Miles.</p>
      <Image
        alt="purple mask with white eyes and black outline around his eyes"
        src="https://static.wikitide.net/sexypediawiki/thumb/2/21/Prowler_2803.jpeg/300px-Prowler_2803.jpeg"
        width={300}
      />
      <p>
        While other villians had superpowers he just uses high tech gadgets.
      </p>
      <Image
        alt="purple mask with green eyes and black outline around his eyes"
        src="https://static0.thegamerimages.com/wordpress/wp-content/uploads/2020/11/spiderman_miles_morales_prowler_launch_trailer.jpg"
        width={300}
      />
      <p>He enjoys when he has some uncle and nephew time with Miles.</p>
      <Image
        alt="purple mask with green suit with a purple cape, white eyes and black outline around his eyes"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe6ZSRoDLHxB_Lg3ZXMtzR8MF6i-wR9xkPYg&s"
        width={300}
      />
      <p>
        Unlike many villians being strangers to them. He is an uncle to Miles.
      </p>
      <Image
        alt="black suit with a purple logo on his chest and purple things on his shoulder"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuMtpATruxqhccLhAkd2C69AfKPhJ_DzxqDw&s"
        width={300}
      />
      <p>He will not kill any family members that are related to him.</p>
      <Image
        alt="purple mask with white eyes and black outline around his eyes, a purple cape and a light green logo on his chest"
        src="https://m.media-amazon.com/images/M/MV5BODQ3YjcyMTUtNzg1OS00NjE4LTg2ZDUtYWZlYTFlMWYxOTg1XkEyXkFqcGc@._V1_.jpg"
        width={300}
      />
    </div>
  );
}
