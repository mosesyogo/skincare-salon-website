import Link from "next/link";
import { FaYoutube, FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Socials = ({ containerStyles }: { containerStyles?: string }) => {
  return (
    <ul className={containerStyles}>
      <li>
        <Link href="/" aria-label="YouTube">
          <FaYoutube />
        </Link>
      </li>
      <li>
        <Link href="/" aria-label="Facebook">
          <FaFacebook />
        </Link>
      </li>
      <li>
        <Link href="/" aria-label="X">
          <FaXTwitter />
        </Link>
      </li>
      <li>
        <Link href="/" aria-label="Instagram">
          <FaInstagram />
        </Link>
      </li>
    </ul>
  );
};

export default Socials;