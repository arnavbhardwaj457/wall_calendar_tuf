import Image from "next/image";

import styles from "@/styles/calendar.module.css";

export default function SpiralBar() {
  return (
    <div className={styles.spiralBar} aria-hidden="true">
      <Image
        src="/binding-top.svg"
        alt=""
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 1200px"
        className={styles.spiralBarImage}
      />
    </div>
  );
}