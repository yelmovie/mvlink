"use client";

import Image from "next/image";

export default function Profile() {
  return (
    <section className="profile-section">
      <div className="profile-image-container">
        <Image
          src="/profile.png"
          alt="Profile Logo"
          width={200}
          height={200}
          className="profile-logo-img"
          priority
        />
      </div>
      <p className="profile-intro">
        따뜻한 이야기를 전하는 크리에이터 입니다. 아이들과 삶이 건네는 흔하지만
        놓치기 쉬운 풍경을 붙잡아 두려 합니다.
      </p>
    </section>
  );
}
