import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { OsMode } from '../data/portfolioData';

interface BootScreenProps {
  mode: OsMode;
  onComplete: () => void;
}

export const BootScreen: React.FC<BootScreenProps> = ({ mode, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [linuxLines, setLinuxLines] = useState<string[]>([]);
  const [asciiPortrait, setAsciiPortrait] = useState('');

  const fullLinuxLog = [
    '[  0.000000] Linux version 6.8.0-devos (raj@craftsman) (gcc 13.2.0)',
    '[  0.024100] ACPI: Core System Architecture initialized (x86_64)',
    '[  0.052010] [  OK  ] Mounted /dev/portfolio on /root/workspace',
    '[  0.114320] [  OK  ] Loaded Engine: Rust | C++20 | Go | TypeScript',
    '[  0.198200] [  OK  ] Started GNOME Display Manager & Wayland Compositor',
    '[  0.284100] [  OK  ] Initialized Litho-Letterpress Visual System',
    '[  0.372000] [  OK  ] System Ready. Starting Developer Shell...',
  ];

  useEffect(() => {
    let cancelled = false;

    fetch(`${import.meta.env.BASE_URL}Raj_Image_500.txt`)
      .then((response) => response.ok ? response.text() : '')
      .then((text) => {
        if (!cancelled) setAsciiPortrait(text);
      })
      .catch(() => {
        if (!cancelled) setAsciiPortrait('');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    // Check if user pressed Escape to skip
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  // Linux log streaming
  useEffect(() => {
    if (mode === 'LINUX') {
      let currentIdx = 0;
      let completion: ReturnType<typeof setTimeout> | undefined;
      const interval = setInterval(() => {
        if (currentIdx < fullLinuxLog.length) {
          const line = fullLinuxLog[currentIdx];
          currentIdx++;
          setLinuxLines((prev) => [...prev, line]);
        } else {
          clearInterval(interval);
          completion = setTimeout(onComplete, 400);
        }
      }, 220);
      return () => {
        clearInterval(interval);
        clearTimeout(completion);
      };
    }
  }, [mode, onComplete]);

  // Windows / Mac / Android / iOS Progress bar & Spinner timing
  useEffect(() => {
    if (mode === 'WIN' || mode === 'MAC' || mode === 'ANDROID' || mode === 'IOS') {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(onComplete, 300);
            return 100;
          }
          return prev + (mode === 'MAC' || mode === 'IOS' ? 10 : 12);
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [mode, onComplete]);

  return (
    <motion.div
      className="boot-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#111111',
        color: '#ece8e0',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: mode === 'LINUX' ? 'var(--font-mono, monospace)' : 'var(--font-sans, system-ui)',
        userSelect: 'none',
      }}
    >
      <div className="boot-ascii-panel" aria-label="Raj Mathuria ASCII portrait">
        <pre>{asciiPortrait || 'Loading Raj_Image_500.txt...'}</pre>
        <span>profile.art // Raj_Image_500.txt</span>
      </div>
      {/* Linux Kernel Boot Sequence */}
      {mode === 'LINUX' && (
        <div style={{ width: '90%', maxWidth: '780px', textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <span style={{ color: '#d8d3c9', fontSize: '20px' }}>🐧</span>
            <span style={{ fontSize: '13px', letterSpacing: '0.08em', color: '#a9a59d' }}>
              DEVOS_KERNEL_BOOT :: INIT_STAGE_3
            </span>
          </div>
          <div style={{ fontSize: '12px', lineHeight: '1.7', color: '#c9c5bd' }}>
            {linuxLines.map((line, idx) => (
              <div key={idx} style={{ opacity: idx === linuxLines.length - 1 ? 1 : 0.85 }}>
                {line.includes('[  OK  ]') ? (
                  <>
                    <span style={{ color: '#a9a59d' }}>{line.slice(0, 14)}</span>
                    <span style={{ color: '#b9b4aa', fontWeight: 600 }}>[  OK  ]</span>
                    <span>{line.slice(22)}</span>
                  </>
                ) : (
                  line
                )}
              </div>
            ))}
            <span
              style={{
                display: 'inline-block',
                width: '8px',
                height: '14px',
                backgroundColor: '#d8d3c9',
                marginLeft: '4px',
                verticalAlign: 'middle',
                animation: 'blink-cursor 0.8s infinite',
              }}
            />
          </div>
        </div>
      )}

      {/* Windows 11 Boot Loader */}
      {mode === 'WIN' && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px' }}>
          {/* Windows 4-Square Logo */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 22px)', gap: '4px' }}>
            <div style={{ width: '22px', height: '22px', backgroundColor: '#d8d3c9' }} />
            <div style={{ width: '22px', height: '22px', backgroundColor: '#d8d3c9' }} />
            <div style={{ width: '22px', height: '22px', backgroundColor: '#d8d3c9' }} />
            <div style={{ width: '22px', height: '22px', backgroundColor: '#d8d3c9' }} />
          </div>

          {/* Windows Ring Spinner */}
          <div
            style={{
              width: '36px',
              height: '36px',
              border: '3px solid rgba(236, 232, 224, 0.12)',
              borderTopColor: '#ece8e0',
              borderRadius: '50%',
              animation: 'win-spinner-rotate 1s linear infinite',
            }}
          />

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '14px', letterSpacing: '0.04em', color: '#ece8e0' }}>
              Starting Developer Environment
            </div>
            <div style={{ fontSize: '11px', color: '#a9a59d', marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
              Loading portfolio dependencies... {progress}%
            </div>
          </div>
        </div>
      )}

      {/* macOS / iOS Boot Screen */}
      {(mode === 'MAC' || mode === 'IOS') && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '36px' }}>
          {/* Minimalist Apple-style Monogram */}
          <div style={{ fontSize: '48px', color: '#ece8e0', opacity: 0.9 }}>
            
          </div>

          {/* Clean Thin Progress Bar */}
          <div
            style={{
              width: '180px',
              height: '5px',
              backgroundColor: '#232323',
              borderRadius: '3px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                backgroundColor: '#ece8e0',
                borderRadius: '3px',
                transition: 'width 0.15s linear',
              }}
            />
          </div>
          {mode === 'IOS' && (
            <div style={{ fontSize: '11px', color: '#a9a59d', letterSpacing: '0.06em' }}>
              iOS 18 Developer Edition
            </div>
          )}
        </div>
      )}

      {/* Android Boot Screen */}
      {mode === 'ANDROID' && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px' }}>
          <div style={{ fontSize: '46px', color: '#b9b4aa' }}>
            🤖
          </div>

          {/* Android Circular Pulsing Dots */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#b9b4aa', opacity: progress > 25 ? 1 : 0.3 }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#b9b4aa', opacity: progress > 50 ? 1 : 0.3 }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#b9b4aa', opacity: progress > 75 ? 1 : 0.3 }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#b9b4aa', opacity: progress >= 100 ? 1 : 0.3 }} />
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.05em', color: '#ece8e0' }}>
              DevOS for Android
            </div>
            <div style={{ fontSize: '10px', color: '#a9a59d', marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
              Initializing ART runtime... {progress}%
            </div>
          </div>
        </div>
      )}

      {/* Skip Button at Bottom */}
      <button
        onClick={onComplete}
        style={{
          position: 'absolute',
          bottom: '24px',
          right: '24px',
          background: 'none',
          border: '1px solid rgba(236, 232, 224, 0.24)',
          color: '#a9a59d',
          fontSize: '11px',
          fontFamily: 'var(--font-mono)',
          padding: '6px 12px',
          borderRadius: '4px',
          cursor: 'pointer',
          transition: 'all 0.15s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = '#ece8e0';
          e.currentTarget.style.borderColor = '#ece8e0';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = '#a9a59d';
          e.currentTarget.style.borderColor = 'rgba(236, 232, 224, 0.24)';
        }}
      >
        Skip [Esc]
      </button>
    </motion.div>
  );
};
