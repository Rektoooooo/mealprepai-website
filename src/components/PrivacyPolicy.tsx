import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Navbar />
      <main className="pt-28 pb-20 px-6 lg:px-8">
        <article className="max-w-3xl mx-auto prose-warm">
          <h1 className="text-3xl font-bold text-foreground mb-2">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-10">Effective date: March 1, 2026</p>

          <p className="text-muted-foreground leading-relaxed mb-6">
            MealPrepAI ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application.
          </p>

          <Section title="1. Information We Collect">
            <p>We collect the following types of information:</p>
            <h4 className="font-semibold text-foreground mt-4 mb-1">Account Information</h4>
            <p>When you create an account, we collect your email address and display name.</p>

            <h4 className="font-semibold text-foreground mt-4 mb-1">Health & Nutrition Data</h4>
            <p>
              To provide personalized meal plans, we collect information you provide such as calorie goals, macronutrient preferences (protein, carbs, fat), dietary restrictions, allergies, and food preferences.
            </p>

            <h4 className="font-semibold text-foreground mt-4 mb-1">Usage & Analytics Data</h4>
            <p>
              We automatically collect usage data including app interactions, device type, operating system version, and crash reports to improve app performance and user experience.
            </p>
          </Section>

          <Section title="2. How We Use Your Information">
            <ul className="list-disc pl-5 space-y-2">
              <li>Generate personalized meal plans and nutrition recommendations</li>
              <li>Maintain and improve the app's functionality</li>
              <li>Communicate with you about your account or support requests</li>
              <li>Analyze usage patterns to improve user experience</li>
              <li>Ensure security and prevent fraud</li>
            </ul>
          </Section>

          <Section title="3. Data Storage & Security">
            <p>
              Your data is stored securely using industry-standard encryption and security practices. We use Firebase (provided by Google) for authentication and data storage. All data is transmitted over encrypted connections (TLS/SSL).
            </p>
          </Section>

          <Section title="4. Third-Party Services">
            <p>We use the following third-party services that may collect information:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li><strong>Firebase Authentication</strong> — for secure user sign-in</li>
              <li><strong>Firebase Analytics</strong> — for understanding app usage and performance</li>
              <li><strong>Apple App Store</strong> — for app distribution and in-app purchases</li>
            </ul>
            <p className="mt-3">
              These services have their own privacy policies, and we encourage you to review them.
            </p>
          </Section>

          <Section title="5. Data Sharing">
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share anonymized, aggregated data for analytics purposes. We may disclose information if required by law or to protect our rights.
            </p>
          </Section>

          <Section title="6. Data Retention & Deletion">
            <p>
              We retain your data for as long as your account is active. You may request deletion of your account and associated data at any time by contacting us at{' '}
              <a href="mailto:sebastian.kucera@icloud.com" className="text-primary hover:text-primary/80 underline">
                sebastian.kucera@icloud.com
              </a>. Upon request, we will delete your data within 30 days, except where retention is required by law.
            </p>
          </Section>

          <Section title="7. Children's Privacy">
            <p>
              MealPrepAI is not intended for children under 13. We do not knowingly collect personal information from children under 13. If we discover that a child under 13 has provided us with personal information, we will delete it promptly. If you believe a child has provided us with their data, please contact us.
            </p>
          </Section>

          <Section title="8. Your Rights">
            <p>You have the right to:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Withdraw consent for data processing</li>
            </ul>
          </Section>

          <Section title="9. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy within the app and updating the effective date above.
            </p>
          </Section>

          <Section title="10. Contact Us">
            <p>
              If you have questions about this Privacy Policy, please contact us at:{' '}
              <a href="mailto:sebastian.kucera@icloud.com" className="text-primary hover:text-primary/80 underline">
                sebastian.kucera@icloud.com
              </a>
            </p>
          </Section>

          <Separator className="mt-12 mb-8" />
          <Button variant="link" asChild className="px-0">
            <Link to="/">&larr; Back to Home</Link>
          </Button>
        </article>
      </main>
      <Footer />
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold text-foreground mb-3">{title}</h2>
      <div className="text-muted-foreground leading-relaxed space-y-3">{children}</div>
    </section>
  )
}
