import Image, { type ImageProps } from "next/image";
import { Button } from "@repo/ui/button";
import styles from "./page.module.css";
import Joblist from "../components/jobs/JobList";
import { Navbar } from "@/components/layout/Navbar";

// type Props = Omit<ImageProps, "src"> & {
//   srcLight: string;
//   srcDark: string;
// };

// const ThemeImage = (props: Props) => {
//   const { srcLight, srcDark, ...rest } = props;

//   return (
//     <>
//       <Image {...rest} src={srcLight} className="imgLight" />
//       <Image {...rest} src={srcDark} className="imgDark" />
//     </>
//   );
// };

export default function Home() {
  return (
    <div>
      <Navbar/>
      <div className="mx-auto max-w-6xl px-3 pt-4 sm:px-6 sm:pt-8">
          <Joblist   />
      </div>
    </div>
  );
}
