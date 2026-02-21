import { useState, useEffect } from "react";

// Shimmer Skeleton Component
function ShimmerSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] ${className}`} />
  );
}

// Card Skeleton with Shimmer
function CardSkeleton() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <ShimmerSkeleton className="h-40 w-full rounded-lg" />
      <div className="mt-4 space-y-3">
        <ShimmerSkeleton className="h-4 w-3/4" />
        <ShimmerSkeleton className="h-3 w-full" />
        <ShimmerSkeleton className="h-3 w-5/6" />
        <div className="flex gap-2 pt-2">
          <ShimmerSkeleton className="h-6 w-16 rounded-full" />
          <ShimmerSkeleton className="h-6 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}

// Profile Skeleton
function ProfileSkeleton() {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4">
      <ShimmerSkeleton className="h-14 w-14 rounded-full" />
      <div className="flex-1 space-y-2">
        <ShimmerSkeleton className="h-4 w-32" />
        <ShimmerSkeleton className="h-3 w-24" />
      </div>
      <ShimmerSkeleton className="h-8 w-20 rounded-lg" />
    </div>
  );
}

// Spinner Components
function SpinnerDefault({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = { sm: "h-4 w-4", md: "h-8 w-8", lg: "h-12 w-12" };
  return (
    <div className={`${sizeClasses[size]} animate-spin rounded-full border-2 border-gray-200 border-t-indigo-600`} />
  );
}

function SpinnerDots() {
  return (
    <div className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-3 w-3 animate-bounce rounded-full bg-indigo-600"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

function SpinnerPulse() {
  return (
    <div className="relative h-10 w-10">
      <div className="absolute inset-0 animate-ping rounded-full bg-indigo-400 opacity-75" />
      <div className="absolute inset-0 flex items-center justify-center rounded-full bg-indigo-600" />
    </div>
  );
}

function SpinnerRing() {
  return (
    <div className="relative h-12 w-12">
      <div className="absolute inset-0 animate-spin rounded-full border-4 border-gray-200" />
      <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-indigo-600 border-r-indigo-600" style={{ animationDuration: "1.5s" }} />
    </div>
  );
}

// Progress Bar Components
function ProgressBarLinear({ progress }: { progress: number }) {
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
      <div
        className="h-full animate-progress-shimmer bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 bg-[length:200%_100%] transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function ProgressBarStriped({ progress }: { progress: number }) {
  return (
    <div className="h-4 w-full overflow-hidden rounded-full bg-gray-200">
      <div
        className="h-full animate-stripes bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] bg-indigo-600 transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function ProgressBarCircular({ progress }: { progress: number }) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  
  return (
    <div className="relative h-24 w-24">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
        <circle
          className="text-gray-200"
          strokeWidth="8"
          stroke="currentColor"
          fill="transparent"
          r="45"
          cx="50"
          cy="50"
        />
        <circle
          className="text-indigo-600 transition-all duration-500 ease-out"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r="45"
          cx="50"
          cy="50"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-semibold text-gray-700">{Math.round(progress)}%</span>
      </div>
    </div>
  );
}

// Content with Smooth Fade In
function FadeInContent({ show, children, delay = 0 }: { show: boolean; children: React.ReactNode; delay?: number }) {
  return (
    <div
      className={`transition-all duration-700 ease-out ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Content Card with Loading State
function ContentCard({ loaded, delay = 0 }: { loaded: boolean; delay?: number }) {
  return (
    <FadeInContent show={loaded} delay={delay}>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
        <img
          src={`https://picsum.photos/400/200?random=${delay}`}
          alt="Content"
          className="h-40 w-full object-cover"
        />
        <div className="p-4">
          <h3 className="font-semibold text-gray-900">Card Title {Math.floor(delay / 200) + 1}</h3>
          <p className="mt-1 text-sm text-gray-600">This content smoothly fades in when loaded.</p>
          <div className="mt-3 flex gap-2">
            <span className="rounded-full bg-indigo-100 px-2 py-1 text-xs font-medium text-indigo-700">Tag 1</span>
            <span className="rounded-full bg-purple-100 px-2 py-1 text-xs font-medium text-purple-700">Tag 2</span>
          </div>
        </div>
      </div>
    </FadeInContent>
  );
}

// Text Skeleton
function TextSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <ShimmerSkeleton key={i} className={`h-3 rounded ${i === lines - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}

// Section Header Component
function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
}

export function App() {
  const [progress, setProgress] = useState(0);
  const [loadedCards, setLoadedCards] = useState(false);
  const [loadedProfiles, setLoadedProfiles] = useState(false);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 1;
      });
    }, 50);

    const cardTimer = setTimeout(() => setLoadedCards(true), 1500);
    const profileTimer = setTimeout(() => setLoadedProfiles(true), 2000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(cardTimer);
      clearTimeout(profileTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes progress-shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes stripes {
          0% { background-position: 1rem 0; }
          100% { background-position: 0 0; }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite linear;
        }
        .animate-progress-shimmer {
          animation: progress-shimmer 2s infinite linear;
        }
        .animate-stripes {
          animation: stripes 1s linear infinite;
        }
      `}</style>

      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-200">
              <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Loading States Gallery</h1>
              <p className="text-sm text-gray-500">Skeleton screens, spinners, progress bars & smooth transitions</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Skeleton Screens Section */}
          <section className="space-y-6">
            <SectionHeader
              title="Skeleton Screens"
              description="Placeholder content with shimmer effect while data loads"
            />
            
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Card Skeleton</h3>
              <CardSkeleton />
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Profile Skeleton</h3>
              <ProfileSkeleton />
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Text Lines</h3>
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <TextSkeleton lines={5} />
              </div>
            </div>
          </section>

          {/* Spinners Section */}
          <section className="space-y-6">
            <SectionHeader
              title="Spinners & Loaders"
              description="Various spinner styles for different loading scenarios"
            />
            
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                <div className="flex flex-col items-center gap-2">
                  <SpinnerDefault size="sm" />
                  <span className="text-xs text-gray-500">Small</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <SpinnerDefault size="md" />
                  <span className="text-xs text-gray-500">Medium</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <SpinnerDefault size="lg" />
                  <span className="text-xs text-gray-500">Large</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <SpinnerDots />
                  <span className="text-xs text-gray-500">Dots</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <SpinnerPulse />
                  <span className="text-xs text-gray-500">Pulse</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <SpinnerRing />
                  <span className="text-xs text-gray-500">Ring</span>
                </div>
              </div>
            </div>
          </section>

          {/* Progress Bars Section */}
          <section className="space-y-6">
            <SectionHeader
              title="Progress Bars"
              description="Linear and circular progress indicators"
            />
            
            <div className="space-y-6 rounded-xl border border-gray-200 bg-white p-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">Linear Gradient</span>
                  <span className="text-gray-500">{Math.round(progress)}%</span>
                </div>
                <ProgressBarLinear progress={progress} />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">Striped</span>
                  <span className="text-gray-500">{Math.round(progress)}%</span>
                </div>
                <ProgressBarStriped progress={progress} />
              </div>

              <div className="flex justify-center pt-4">
                <ProgressBarCircular progress={progress} />
              </div>
            </div>
          </section>

          {/* Smooth Content Appearance Section */}
          <section className="space-y-6">
            <SectionHeader
              title="Smooth Content Appearance"
              description="Cards that fade in smoothly when loaded (auto-refreshing demo)"
            />
            
            <div className="grid gap-4 sm:grid-cols-2">
              {!loadedCards ? (
                <>
                  <CardSkeleton />
                  <CardSkeleton />
                </>
              ) : (
                <>
                  <ContentCard loaded={true} delay={0} />
                  <ContentCard loaded={true} delay={200} />
                </>
              )}
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-medium text-gray-700">Profile List Loading</h3>
              {!loadedProfiles ? (
                <div className="space-y-3">
                  <ProfileSkeleton />
                  <ProfileSkeleton />
                  <ProfileSkeleton />
                </div>
              ) : (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <FadeInContent key={i} show={loadedProfiles} delay={i * 150}>
                      <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md">
                        <img
                          src={`https://picsum.photos/56/56?random=${i + 10}`}
                          alt="Profile"
                          className="h-14 w-14 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">User {i}</h4>
                          <p className="text-sm text-gray-500">user{i}@example.com</p>
                        </div>
                        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700">
                          Follow
                        </button>
                      </div>
                    </FadeInContent>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Full Page Loading Demo */}
        <section className="mt-8 space-y-6">
          <SectionHeader
            title="Full Page Loading Pattern"
            description="Combination of skeleton and spinner for page-level loading"
          />
          
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SpinnerRing />
                <div>
                  <h3 className="font-semibold text-gray-900">Loading Content...</h3>
                  <p className="text-sm text-gray-500">Fetching data from server</p>
                </div>
              </div>
              <div className="w-48">
                <ProgressBarLinear progress={progress} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-gray-200 bg-white/50">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
          Loading States Gallery • Built with React, Vite & Tailwind CSS
        </div>
      </footer>
    </div>
  );
}
