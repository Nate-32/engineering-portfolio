import { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import './project-slider.css';

interface ProjectSlide {
  id: string;
  tag: string;
  domain: string;
  title: string;
  summary: string;
  stack: string[];
  imageSrc: string;
  hudInfo: string;
}

const slides: ProjectSlide[] = [
  {
    id: 'vikrant',
    tag: 'PROJECT // 01',
    domain: 'Underwater Robotics',
    title: 'VIKRANT — Underwater ROV',
    summary:
      'A subsea remotely operated vehicle featuring 6-DOF vectored thruster propulsion, 100m-rated acrylic pressure vessel, real-time dual stereoscopic computer vision odometry, and embedded telemetry interface.',
    stack: ['ROS 2', '6-DOF Vectored Thrust', 'Stereo Vision', 'Cast Acrylic 100m', 'Gazebo Sim'],
    imageSrc: '/assets/projects/vikrant-visual@2x.jpg',
    hudInfo: 'DEPTH: 100M // 6-AXIS IMU // CAN BUS',
  },
  {
    id: 'uav',
    tag: 'PROJECT // 02',
    domain: 'Autonomous Flight',
    title: 'Autonomous UAV Development',
    summary:
      'Custom multirotor aerial platform running custom flight control firmware, fail-safe GPS waypoint navigation, companion computer offboard control, and optical flow precision indoor positioning.',
    stack: ['PX4 Autopilot', 'MAVLink', 'Optical Flow', 'Companion SBC', 'RTK-GPS'],
    imageSrc: '/assets/projects/uav-visual@2x.jpg',
    hudInfo: 'EKF3 FUSION // 1000Hz LOOP // MAVROS',
  },
  {
    id: 'lora',
    tag: 'PROJECT // 03',
    domain: 'Wireless Telemetry',
    title: 'MAVLink over LoRa',
    summary:
      'Long-range, low-latency telemetry transmission link for autonomous robotics communicating over 915 MHz Semtech LoRa modulation. Features packet fragmentation, adaptive data rates, and CRC error correction.',
    stack: ['LoRa 915MHz', 'MAVLink 2.0', 'Semtech SX1262', 'CRC-16', 'Adaptive Spreading'],
    imageSrc: '/assets/projects/lora-visual@2x.jpg',
    hudInfo: 'FREQ: 915MHz // SPREAD: SF7 // RSSI: -92dBm',
  },
  {
    id: 'fc',
    tag: 'PROJECT // 04',
    domain: 'Avionics & Embedded Hardware',
    title: 'Flight Controller Development',
    summary:
      'Custom STM32-based flight controller hardware with dual vibration-isolated 6-axis IMUs, high-accuracy barometric altimeter, blackbox flash logging, and hardware-accelerated sensor filtering.',
    stack: ['STM32H7 / F4', 'Dual IMU', 'High-Speed SPI', '4-Layer PCB', 'FreeRTOS'],
    imageSrc: '/assets/projects/fc-visual@2x.jpg',
    hudInfo: 'CLOCK: 480MHz // 4-LAYER IMMERSION GOLD',
  },
];

interface ProjectSliderProps {
  onSelectProject?: (projectId: string) => void;
}

export default function ProjectSlider({ onSelectProject }: ProjectSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const startXRef = useRef(0);
  const currentDragRef = useRef(0);
  const viewportRef = useRef<HTMLDivElement>(null);

  const totalSlides = slides.length;

  const goToSlide = useCallback((index: number) => {
    const nextIndex = Math.max(0, Math.min(index, totalSlides - 1));
    setCurrentIndex(nextIndex);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const handleNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  // Pointer / Touch Drag & Swipe Handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    currentDragRef.current = 0;
    setDragOffset(0);
    if (viewportRef.current) {
      viewportRef.current.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - startXRef.current;
    currentDragRef.current = delta;
    setDragOffset(delta);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    const threshold = 60; // 60px swipe threshold
    if (currentDragRef.current < -threshold) {
      handleNext();
    } else if (currentDragRef.current > threshold) {
      handlePrev();
    }
    setDragOffset(0);
    currentDragRef.current = 0;
    if (viewportRef.current && viewportRef.current.hasPointerCapture(e.pointerId)) {
      viewportRef.current.releasePointerCapture(e.pointerId);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext]);

  return (
    <section className="slider-section" id="projects" aria-label="Selected Projects Carousel">
      {/* Header Bar with Controls */}
      <div className="slider-header-bar">
        <div className="section-title-wrap">
          <span className="accent-slash">/</span>
          <h2 className="section-title">Selected Projects</h2>
        </div>

        <div className="slider-controls-group">
          <div className="slide-counter">
            <span className="counter-current">0{currentIndex + 1}</span>
            <span> / 0{totalSlides}</span>
          </div>

          <button
            type="button"
            className="carousel-btn"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            aria-label="Previous project slide"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            className="carousel-btn"
            onClick={handleNext}
            disabled={currentIndex === totalSlides - 1}
            aria-label="Next project slide"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Swipeable Viewport */}
      <div
        ref={viewportRef}
        className={`carousel-viewport ${isDragging ? 'is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className={`carousel-track ${isDragging ? 'dragging' : ''}`}
          style={{
            transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
          }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="carousel-slide">
              <div className="featured-project-card">
                {/* Left Narrative Column */}
                <div className="card-narrative">
                  <div className="project-badge-row">
                    <span className="project-id-tag">{slide.tag}</span>
                    <span className="project-domain-label">{slide.domain}</span>
                  </div>

                  <h3 className="project-headline">{slide.title}</h3>

                  <p className="project-summary">{slide.summary}</p>

                  <div className="project-tech-stack">
                    {slide.stack.map((item) => (
                      <span key={item} className="stack-pill">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="project-cta-row">
                    <button
                      type="button"
                      className="btn-project-action"
                      onClick={() => onSelectProject?.(slide.id)}
                    >
                      <span>Explore Technical Spec</span>
                      <div className="action-arrow-circle">
                        <ArrowRight size={14} />
                      </div>
                    </button>
                  </div>
                </div>

                {/* Right Visual Stage */}
                <div className="card-visual-stage">
                  <img
                    src={slide.imageSrc}
                    alt={slide.title}
                    className="project-stage-img"
                    draggable={false}
                  />
                  <div className="stage-gradient-vignette" />
                  <div className="stage-bracket-tl" aria-hidden="true" />
                  <div className="stage-bracket-br" aria-hidden="true" />
                  <div className="stage-hud-meta">{slide.hudInfo}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Progress Dots */}
      <div className="slider-pagination-bar" role="tablist" aria-label="Project Slides">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            className={`pagination-dot ${currentIndex === idx ? 'active' : ''}`}
            onClick={() => goToSlide(idx)}
            aria-label={`Jump to ${slide.title}`}
            aria-selected={currentIndex === idx}
          />
        ))}
      </div>
    </section>
  );
}
