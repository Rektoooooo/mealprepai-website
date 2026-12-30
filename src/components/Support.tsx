import { Link } from 'react-router-dom'
import { Mail, MessageCircleQuestion, FileText, Shield } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export default function Support() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Navbar />
      <main className="pt-28 pb-20 px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-2">Support</h1>
          <p className="text-muted-foreground mb-10">
            We're here to help. Reach out to us or find answers below.
          </p>

          {/* Contact card */}
          <Card className="mb-10">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent rounded-xl">
                  <Mail className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-1">Contact Us</h2>
                  <p className="text-muted-foreground mb-3">
                    For questions, feedback, or support requests, email us at:
                  </p>
                  <a href="mailto:sebastian.kucera@icloud.com" className="text-primary hover:text-primary/80 font-medium underline">
                    sebastian.kucera@icloud.com
                  </a>
                  <p className="text-sm text-muted-foreground mt-2">
                    We typically respond within 24-48 hours.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Common topics */}
          <h2 className="text-xl font-semibold text-foreground mb-5">Common Support Topics</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <TopicCard
              icon={<MessageCircleQuestion className="w-5 h-5 text-accent-foreground" />}
              title="General Questions"
              description="Check our FAQ for answers to common questions about MealPrepAI."
              linkTo="/#faq"
              linkLabel="View FAQ"
            />
            <TopicCard
              icon={<Shield className="w-5 h-5 text-accent-foreground" />}
              title="Account & Data"
              description="Delete your account in the app under Profile, Account. For a copy of your data, email us."
              linkTo="mailto:sebastian.kucera@icloud.com"
              linkLabel="Email us"
              external
            />
            <TopicCard
              icon={<FileText className="w-5 h-5 text-accent-foreground" />}
              title="Privacy Concerns"
              description="Learn about how we handle your data and your privacy rights."
              linkTo="/privacy"
              linkLabel="Privacy Policy"
            />
            <TopicCard
              icon={<FileText className="w-5 h-5 text-accent-foreground" />}
              title="Terms of Use"
              description="Review our terms of service and acceptable use policies."
              linkTo="/terms"
              linkLabel="Terms of Use"
            />
          </div>

          <Separator className="mb-8" />
          <Button variant="link" asChild className="px-0">
            <Link to="/">&larr; Back to Home</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function TopicCard({ icon, title, description, linkTo, linkLabel, external = false }: {
  icon: React.ReactNode
  title: string
  description: string
  linkTo: string
  linkLabel: string
  external?: boolean
}) {
  return (
    <Card className="hover:border-primary/20 transition-all duration-300">
      <CardContent className="p-5">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-accent rounded-lg">{icon}</div>
          <h3 className="font-semibold text-foreground">{title}</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
        <Button variant="outline" size="sm" asChild>
          {external ? (
            <a href={linkTo}>{linkLabel} &rarr;</a>
          ) : (
            <Link to={linkTo}>{linkLabel} &rarr;</Link>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
