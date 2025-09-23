import Link from "next/link";
import {
  ShieldCheck,
  BookOpen,
  Clock,
  MapPin,
  IndianRupee,
  Users,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-saffron-50 via-background to-saffron-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Find the Perfect
                <span className="text-saffron-700 block">
                  Tutor for Your Child
                </span>
              </h1>
              <p className="mt-6 text-xl text-gray-600 leading-relaxed">
                Connect with verified, experienced tutors across India.
                Mathematics, Science, English, and 50+ subjects. Flexible
                scheduling, affordable rates.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/auth/signup?role=parent" className="inline-block">
                  <span className="inline-flex items-center rounded-md bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow hover:opacity-95 transition-all">
                    Find a Tutor
                  </span>
                </Link>
                <Link href="/auth/signup?role=tutor" className="inline-block">
                  <span className="inline-flex items-center rounded-md border border-input bg-background px-8 py-4 text-lg font-semibold hover:bg-accent hover:text-accent-foreground transition-all">
                    Become a Tutor
                  </span>
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-saffron-700">
                    500+
                  </div>
                  <div className="text-gray-600 mt-1">Expert Tutors</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-saffron-700">50+</div>
                  <div className="text-gray-600 mt-1">Subjects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-saffron-700">
                    1000+
                  </div>
                  <div className="text-gray-600 mt-1">Happy Students</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-saffron-100 to-saffron-200 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📚</div>
                  <p className="text-saffron-800 font-semibold">
                    Quality Education
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose MasterG?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We make finding the right tutor simple, safe, and effective for
              both parents and educators.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-saffron-100 rounded-full mb-4">
                <ShieldCheck className="h-8 w-8 text-saffron-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Verified Tutors
              </h3>
              <p className="text-gray-600">
                All tutors are background-checked and verified for
                qualifications and experience.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-saffron-100 rounded-full mb-4">
                <BookOpen className="h-8 w-8 text-saffron-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                50+ Subjects
              </h3>
              <p className="text-gray-600">
                Mathematics, Science, English, Languages, and many more subjects
                for all grades.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-saffron-100 rounded-full mb-4">
                <Clock className="h-8 w-8 text-saffron-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Flexible Timing
              </h3>
              <p className="text-gray-600">
                Schedule classes at your convenience. Morning, evening, or
                weekend slots available.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-saffron-100 rounded-full mb-4">
                <MapPin className="h-8 w-8 text-saffron-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Home & Online
              </h3>
              <p className="text-gray-600">
                Choose between in-person home tutoring or convenient online
                classes.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-saffron-100 rounded-full mb-4">
                <IndianRupee className="h-8 w-8 text-saffron-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Affordable Rates
              </h3>
              <p className="text-gray-600">
                Competitive pricing starting from ₹300/hour. Quality education
                for everyone.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-saffron-100 rounded-full mb-4">
                <Users className="h-8 w-8 text-saffron-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                24/7 Support
              </h3>
              <p className="text-gray-600">
                Our support team is available round the clock to help with any
                questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-saffron-600 to-saffron-700">
        <div className="container text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-orange-50 mb-8">
            Join thousands of parents and tutors already using MasterG
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup?role=parent" className="inline-block">
              <span className="inline-flex items-center rounded-md bg-white px-8 py-4 text-lg font-semibold text-saffron-700 shadow hover:bg-orange-50 transition-all">
                I Need a Tutor
              </span>
            </Link>
            <Link href="/auth/signup?role=tutor" className="inline-block">
              <span className="inline-flex items-center rounded-md border border-white px-8 py-4 text-lg font-semibold text-white hover:bg-white hover:text-saffron-700 transition-all">
                I Want to Teach
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
