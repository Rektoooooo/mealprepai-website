import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const MADE_BY = 'Sebastián Kučera, Czech Republic'
const CONTACT_EMAIL = 'sebastian.kucera@icloud.com'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Navbar />
      <main className="pt-28 pb-20 px-6 lg:px-8">
        <article className="max-w-3xl mx-auto prose-warm">
          <h1 className="text-3xl font-bold text-foreground mb-2">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-10">Effective date: December 30, 2026</p>

          <p className="text-muted-foreground leading-relaxed mb-6">
            MealPrepAI ("we," "our," or "us") is made by {MADE_BY}. This policy explains what the MealPrepAI app for iPhone does with your data.
          </p>

          <Section title="1. In Short">
            <ul className="list-disc pl-5 space-y-2">
              <li>Your body data stays on your phone.</li>
              <li>To write recipes, we send your food choices and daily targets to Claude, an AI made by Anthropic. This happens only after you allow it.</li>
              <li>We show no ads, we don't track you, and we don't sell your data.</li>
            </ul>
          </Section>

          <Section title="2. What Stays on Your Phone">
            <p>
              Your name, photo, age, sex, height, weight, activity level and goal weight, your grocery lists, and the meals you marked as eaten. The app works out your daily calories, protein, carbs and fat from it on your phone, and only those targets are sent. We have no copy of the rest. It is gone when you delete the app, unless it is in your phone's own backup.
            </p>
          </Section>

          <Section title="3. What We Send to Our Server and to Claude">
            <p>When you ask for a plan, another meal, or a replacement for an ingredient, the app sends:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>Your daily calories, protein, carbs and fat</li>
              <li>Your diet and allergies, and the foods and cuisines you like or avoid, including what you typed in yourself</li>
              <li>Your cooking skill and time, meals a day, how well your pantry is stocked, and metric or US units</li>
              <li>Your eating goals, and what you chose for the week, such as how busy it is</li>
              <li>The names of recent recipes, so you don't get them again, and of your favorites, as a hint of what you like</li>
              <li>The recipe you are changing, when you replace an ingredient</li>
            </ul>
            <p className="mt-3">
              Our server passes this to Claude, an AI made by Anthropic, which writes the recipes. We don't send Anthropic your name, email address or account number.
            </p>
            <p>
              The app asks for your permission before the first time. You can take it back at any time in the app under Profile, "What Claude gets". New recipes can't be made without it, but everything else keeps working.
            </p>
          </Section>

          <Section title="4. Your Account and Technical Data">
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>As a guest</strong>, you have an account with a random number and no name or email address.</li>
              <li><strong>With Sign in with Apple</strong>, we store your Apple account number for this app and the email address you choose to share. Apple lets you hide your real address.</li>
              <li><strong>Technical data:</strong> our server records your IP address, the type of device and app version, and the time of a request. We use this only to run the service, find errors and keep it secure.</li>
              <li><strong>If you email us</strong>, we use your address and message only to answer you.</li>
            </ul>
          </Section>

          <Section title="5. Purchases">
            <p>
              Apple handles the payment, so we never see your card details. We store which subscription you bought, its transaction numbers, and when it started and ends, to know that it is valid. We also count how many plans and changes a subscription asks for each day, to keep to the daily limits.
            </p>
          </Section>

          <Section title="6. Apple Health">
            <p>
              The app uses Apple Health only if you turn it on. It reads your height and weight when you ask it to fill them in, and it saves the calories, protein, carbs, fat and fiber of meals you mark as eaten. Data from Apple Health is never sent to our server or to Anthropic, and never used for advertising.
            </p>
          </Section>

          <Section title="7. Who Handles Your Data">
            <ul className="list-disc pl-5 space-y-2">
              <li><ExternalLink href="https://supabase.com/privacy">Supabase</ExternalLink> runs our server and database. The database is in Frankfurt, Germany. Requests are answered at the location closest to you.</li>
              <li><ExternalLink href="https://www.anthropic.com/legal/privacy">Anthropic</ExternalLink> (USA) runs Claude, which writes the recipes. Its terms don't allow it to train its AI on this data. It deletes the data within 30 days, or later if the law or its safety rules require that.</li>
              <li><ExternalLink href="https://www.apple.com/legal/privacy/">Apple</ExternalLink> handles Sign in with Apple and payments.</li>
            </ul>
            <p className="mt-3">
              Supabase and Anthropic may use your data only to provide their service to us, and their contracts require them to protect it as this policy does. They may handle some of it outside the EU, for example in the USA. For that, their contracts include the EU's standard contractual clauses. We share data with nobody else, unless the law requires it.
            </p>
          </Section>

          <Section title="8. How Long We Keep It">
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>What you sent for a plan</strong> (such as diet, allergies and targets) is erased from our database when the plan is finished. If a plan fails or gets stuck, it is erased after about a week.</li>
              <li><strong>What you sent to change a meal or an ingredient</strong> is not saved in our database.</li>
              <li><strong>The finished plan</strong> stays on our server so your phone can fetch it. It is erased when you make a new plan more than 30 days later, or when you delete your account.</li>
              <li><strong>Technical logs</strong> are deleted after 7 days. The IP address and device type of your current sign-in stay until you sign out or delete your account.</li>
              <li><strong>The daily count</strong> of plans and changes is erased after a few days.</li>
              <li><strong>Your account and purchase records</strong> stay until you delete your account.</li>
            </ul>
            <p className="mt-3">
              You can delete your account in the app under Profile, Account. This erases your account, plans and purchase records from our database right away. Copies in our daily backups are gone after 7 days. What stays longer is the transaction number of a refunded purchase, without a link to you, so that a refund can't be used again.
            </p>
          </Section>

          <Section title="9. Why We May Use Your Data">
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Your permission:</strong> your food choices, allergies and targets, and Apple Health.</li>
              <li><strong>To give you what you asked for:</strong> your account, your plans and your subscription.</li>
              <li><strong>Our legitimate interest</strong> in a service that is secure and not misused: technical data, daily limits and refunded purchases.</li>
            </ul>
          </Section>

          <Section title="10. Your Rights">
            <p>You have the right to:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>Get a copy of the personal data we have about you, also in a form you can take elsewhere</li>
              <li>Have it corrected or deleted</li>
              <li>Object to how we use it, or limit it</li>
              <li>Take back your permission at any time</li>
            </ul>
            <p className="mt-3">
              Write to us and we will answer within a month. If you live in the EU, you can also complain to the data protection authority in your country.
            </p>
          </Section>

          <Section title="11. Age">
            <p>
              MealPrepAI is made for people aged 18 and over. If you believe someone younger has given us data, please contact us and we will delete it.
            </p>
          </Section>

          <Section title="12. Changes to This Policy">
            <p>
              We will post changes on this page and update the date above. If we want to use your data in a new way that needs your permission, the app will ask you first.
            </p>
          </Section>

          <Section title="13. Contact Us">
            <p>
              If you have questions about this policy or your data, write to us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:text-primary/80 underline">
                {CONTACT_EMAIL}
              </a>.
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

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="text-primary hover:text-primary/80 underline">
      {children}
    </a>
  )
}
