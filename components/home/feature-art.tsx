import styles from './gallery-hero.module.css';

export function FeatureArt({ slug }: { slug: string }) {
  const metal = `url(#${slug}-metal)`;
  const glass = `url(#${slug}-glass)`;
  return (
    <svg viewBox="0 0 280 160" className={styles.art} aria-hidden="true">
      <defs>
        <linearGradient id={slug + '-metal'} x1="0" y1="0" x2=".75" y2="1">
          <stop stopColor="#fff3cd" /><stop offset=".32" stopColor="#ffb26b" />
          <stop offset=".6" stopColor="#db5913" /><stop offset=".86" stopColor="#ff9449" />
          <stop offset="1" stopColor="#87330e" />
        </linearGradient>
        <linearGradient id={slug + '-glass'} x2=".6" y2="1">
          <stop stopColor="#ff983b" stopOpacity=".72" /><stop offset="1" stopColor="#582009" stopOpacity=".8" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#ff934c" strokeOpacity=".32">
        <ellipse cx="140" cy="133" rx="86" ry="15" />
        <ellipse cx="140" cy="133" rx="66" ry="10" strokeDasharray="3 5" />
      </g>
      <g className={styles.float}>
        {slug === 'brand-intelligence' && (
          <g transform="translate(140 81) scale(1 .8) rotate(-14)">
            <circle cy="7" r="67" fill="#883c17" stroke={metal} />
            <circle r="67" fill="#28190f" stroke={metal} strokeWidth="4" />
            {[20, 39, 56].map(r => <circle key={r} r={r} fill="none" stroke="#f5924c" strokeOpacity=".54" />)}
            <path d="M-63 0H63M0 -63V63" stroke="#cc773c" opacity=".6" />
            <g className={styles.sweep}>
              <path d="M0 0L12 -60A61 61 0 0 1 61 0Z" fill={glass} />
              <path d="M0 0H62" stroke="#ffe3a7" strokeWidth="2" />
            </g>
            {[[23,-34],[-33,15],[40,21]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="4" className={styles.light} />)}
          </g>
        )}
        {slug === 'advanced-seo-tools' && (
          <g transform="translate(128 70) rotate(-12)">
            <path d="M29 33L60 76" stroke="#7c3414" strokeWidth="17" strokeLinecap="round" />
            <path d="M29 30L60 73" stroke={metal} strokeWidth="12" strokeLinecap="round" />
            <circle cy="4" r="47" fill="#24150d" stroke="#914110" strokeWidth="10" />
            <circle r="47" fill={glass} stroke={metal} strokeWidth="8" />
            <path d="M-34 -13Q-24 -38 7 -36" fill="none" stroke="#ffdcad" strokeWidth="2" />
            <g className={styles.scan} fill="#ffe1bc">
              <rect x="-22" y="-13" width="29" height="4" rx="2" />
              <rect x="-22" y="-2" width="45" height="4" rx="2" />
              <rect x="-22" y="9" width="35" height="4" rx="2" />
            </g>
          </g>
        )}
        {slug === 'trusted-content' && (
          <g transform="translate(140 78)">
            <path d="M-52 -35L-6 -55L48 -38V-4Q48 32 -6 59Q-52 36 -52 -2Z" fill="#923b11" stroke={metal} />
            <path d="M-45 -38L2 -57L52 -39V-5Q52 31 2 56Q-45 34 -45 -4Z" fill={metal} stroke="#ffd4a4" />
            <path d="M-37 -32L2 -48L44 -33V-5Q44 24 2 46Q-37 24 -37 -4Z" fill="#361b0c" />
            <path d="M-35 -30L2 -45L42 -31V-5Q42 22 2 43Q-35 22 -35 -4Z" fill={glass} />
            <path d="M2 -45L42 -31V-5Q42 22 2 43Z" fill="#ffaf58" opacity=".18" />
            <path className={styles.check} pathLength="1" d="M-18 -2L-4 12L24 -17" stroke="#fff1cb" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        )}
        {slug === 'publish-anywhere' && (
          <>
            <path className={styles.trail} d="M28 110Q94 150 135 72" stroke="#ffb472" strokeDasharray="5 6" fill="none" />
            <path d="M68 73L208 22L170 129L126 99L107 120L103 88Z" fill={metal} stroke="#ffdb99" />
            <path d="M103 88L208 22L120 92L107 120Z" fill="#7d2a08" />
            <path d="M120 92L208 22L170 129Z" fill={metal} />
            <path d="M107 120L120 92L133 102Z" fill="#b64e17" />
          </>
        )}
        {slug === 'track-and-improve' && (
          <>
            {[25, 40, 61, 88].map((height, i) => (
              <g key={height} transform={`translate(${77 + i * 34} 124)`}>
                <path d={`M0 0V-${height}l20 4V4Z`} fill={metal} />
                <path d={`M20 4V-${height - 4}l8 -5V-1Z`} fill="#9b4114" />
                <path d={`M0 -${height}l8 -5 20 4 -8 5Z`} fill="#ffdaac" />
              </g>
            ))}
            <path className={styles.check} pathLength="1" d="M65 85Q130 74 182 20" fill="none" stroke="#ffd3a3" strokeWidth="3" />
            <circle className={styles.light} cx="182" cy="20" r="4" />
          </>
        )}
      </g>
    </svg>
  );
}
