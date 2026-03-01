import { Link } from 'react-router-dom'
import { Mail, MessageCircleQuestion, FileText, Shield } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Support() {
  return (
    <div className="min-h-screen bg-warm-50 text-warm-900 antialiased">
      <Navbar />
      <main className="pt-28 pb-20 px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Support</h1>
          <p className="text-stone-500 mb-10">
            We're here to help. Reach out to us or find answers below.
          </p>

          {/* Contact card */}
          <div className="bg-white rounded-2xl border border-stone-200 p-8 mb-10">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-brand-50 rounded-xl">
                <Mail className="w-6 h-6 text-brand-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-stone-900 mb-1">Contact Us</h2>
                <p className="text-stone-500 mb-3">
                  For questions, feedback, or support requests, email us at:
                </p>
                <a
                  href="mailto:sebastian.kucera@icloud.com"
                  className="text-brand-600 hover:text-brand-700 font-medium underline"
                >
                  sebastian.kucera@icloud.com
                </a>
                <p className="text-sm text-stone-400 mt-2">
                  We typically respond within 24-48 hours.
                </p>
              </div>
            </div>
          </div>

          {/* Common topics */}
          <h2 className="text-xl font-semibold text-stone-900 mb-5">Common Support Topics</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <TopicCard
              icon={<MessageCircleQuestion className="w-5 h-5 text-brand-600" />}
              title="General Questions"
              description="Check our FAQ for answers to common questions about MealPrepAI."
              linkTo="/#faq"
              linkLabel="View FAQ"
            />
            <TopicCard
              icon={<Shield className="w-5 h-5 text-brand-600" />}
              title="Account & Data"
              description="Need to delete your account or request your data? Contact us via email."
              linkTo="mailto:sebastian.kucera@icloud.com"
              linkLabel="Email us"
              external
            />
            <TopicCard
              icon={<FileText className="w-5 h-5 text-brand-600" />}
              title="Privacy Concerns"
              description="Learn about how we handle your data and your privacy rights."
              linkTo="/privacy"
              linkLabel="Privacy Policy"
            />
            <TopicCard
              icon={<FileText className="w-5 h-5 text-brand-600" />}
              title="Terms of Use"
              description="Review our terms of service and acceptable use policies."
              linkTo="/terms"
              linkLabel="Terms of Use"
            />
          </div>

          <div className="pt-8 border-t border-stone-200">
            <Link to="/" className="text-sm text-brand-600 hover:text-brand-700 font-medium">
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function TopicCard({ icon, title, description, linkTo, linkLabel, external }) {
  const LinkComponent = external ? 'a' : Link
  const linkProps = external
    ? { href: linkTo }
    : { to: linkTo }

  return (
    <div className="bg-white rounded-xl border border-stone-200 p-5">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-brand-50 rounded-lg">{icon}</div>
        <h3 className="font-semibold text-stone-800">{title}</h3>
      </div>
      <p className="text-sm text-stone-500 mb-3">{description}</p>
      <LinkComponent
        {...linkProps}
        className="text-sm text-brand-600 hover:text-brand-700 font-medium"
      >
        {linkLabel} &rarr;
      </LinkComponent>
    </div>
  )
}
