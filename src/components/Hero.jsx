const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260206_044704_dd33cb15-c23f-4cfc-aa09-a0465d4dcb54.mp4";

function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "#21346e" }}
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-32 md:pt-48">
        {/* Headline */}
        <h1
          className="text-6xl md:text-8xl lg:text-[100px] font-bold uppercase text-white"
          style={{
            fontFamily: "'Rubik', sans-serif",
            lineHeight: 0.98,
            letterSpacing: "-2px",
          }}
        >
          <span className="block">NEW ERA</span>
          <span className="block" style={{ letterSpacing: "-4px" }}>
            OF DESIGN
          </span>
          <span className="block" style={{ letterSpacing: "-3px" }}>
            STARTS NOW
          </span>
        </h1>

        {/* CTA Button */}
        <button
          className="relative mt-10 cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
          style={{ width: 184, height: 65 }}
        >
          {/* SVG background shape */}
          <svg
            className="absolute inset-0"
            width="184"
            height="65"
            viewBox="0 0 184 65"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 8C0 3.58172 3.58172 0 8 0H176C180.418 0 184 3.58172 184 8V57C184 61.4183 180.418 65 176 65H8C3.58172 65 0 61.4183 0 57V8Z"
              fill="white"
            />
          </svg>

          {/* Button label */}
          <span
            className="relative z-10 flex h-full w-full items-center justify-center text-[20px] font-bold uppercase"
            style={{
              fontFamily: "'Rubik', sans-serif",
              color: "#161a20",
            }}
          >
            GET STARTED
          </span>
        </button>
      </div>
    </section>
  );
}

export default Hero;
