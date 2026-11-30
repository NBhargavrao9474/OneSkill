import { Link } from 'react-router-dom';
import { ArrowRight, Target, Map, BookCheck } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-4xl py-24 sm:py-32 lg:py-40">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
              One Skill. <span className="text-blue-600">One Roadmap.</span> Zero Confusion.
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
              Find what to learn, where to learn it, and what to practice — without getting lost in hundreds of resources. Enter a skill and let us generate your perfect learning path.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                to="/explore"
                className="rounded-full bg-blue-600 px-8 py-3.5 text-lg font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 flex items-center gap-2 transition-all hover:scale-105"
              >
                Start Learning <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/explore" className="text-lg font-semibold leading-6 text-gray-900 hover:text-blue-600 transition-colors">
                Explore Skills <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Section */}
      <div className="py-24 sm:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Learn Faster</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need, nothing you don't
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
              
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  Focused Curation
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  We select the single best resource for every topic. No more wasting time comparing ten different tutorials.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <Map className="h-6 w-6 text-white" />
                  </div>
                  Structured Roadmaps
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Follow a logical progression. We break down complex skills into bite-sized daily targets.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <BookCheck className="h-6 w-6 text-white" />
                  </div>
                  Actionable Practice
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Don't just watch videos. Every topic includes practice questions and mini-projects to test your knowledge.
                </dd>
              </div>

            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
