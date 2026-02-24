import { Navigation } from '@/components/Navigation'

export const metadata = {
  title: 'Privacy Policy — Gourmet AI',
  description: 'How Gourmet AI collects, uses, and protects your information.',
}

export default function PrivacyPolicy() {
  return (
    <main className="bg-surface min-h-screen">
      <Navigation />
      <div className="max-w-3xl mx-auto px-6 pt-28 pb-16 tablet:pt-32 tablet:pb-24">
        <h1 className="font-display italic text-4xl tablet:text-5xl text-ink leading-[1.1] mb-4">
          privacy policy
        </h1>
        <p className="text-sm text-ink-tertiary mb-16">last updated: november 20, 2025</p>

        <div className="space-y-12">
          <Section title="introduction">
            <p>
              Chef AI (&ldquo;Chef AI&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting your privacy. this privacy policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and services (collectively, the &ldquo;service&rdquo;).
            </p>
            <p>
              by using Gourmet AI, you agree to the collection and use of information in accordance with this policy.
            </p>
          </Section>

          <Section title="information we collect">
            <h4 className="text-sm font-medium text-ink mb-2">personal information</h4>
            <p>when you register for an account, we may collect:</p>
            <ul>
              <li>name</li>
              <li>email address</li>
              <li>username</li>
              <li>password (encrypted)</li>
              <li>profile information (age, dietary preferences, cooking goals)</li>
            </ul>

            <h4 className="text-sm font-medium text-ink mb-2 mt-6">food, ingredient, and cooking data</h4>
            <p>as part of our ai-powered cooking and meal assistance service, we collect:</p>
            <ul>
              <li>ingredient inputs and food items you provide</li>
              <li>recipe searches, saved recipes, and meal plans</li>
              <li>cooking preferences, restrictions, and goals</li>
              <li>images of ingredients or meals (if you choose to upload them)</li>
              <li>generated recipes and cooking instructions based on your inputs</li>
            </ul>

            <h4 className="text-sm font-medium text-ink mb-2 mt-6">usage data</h4>
            <p>we automatically collect certain information when you use Gourmet AI:</p>
            <ul>
              <li>device information (device type, operating system, unique device identifiers)</li>
              <li>log data (ip address, access times, app features used)</li>
              <li>analytics data (app performance, crash reports, feature usage)</li>
            </ul>
          </Section>

          <Section title="how we use your information">
            <p>we use the collected information to:</p>
            <ul>
              <li>provide and maintain Gourmet AI&apos;s services</li>
              <li>generate recipes and cooking recommendations using ai</li>
              <li>personalize your experience and meal suggestions</li>
              <li>improve recipe accuracy and ingredient recognition</li>
              <li>send notifications related to cooking, recipes, or app updates</li>
              <li>improve app performance and develop new features</li>
              <li>communicate with you regarding support and service updates</li>
              <li>ensure security and prevent fraud</li>
              <li>comply with legal obligations</li>
            </ul>
          </Section>

          <Section title="ai-powered features">
            <p>Gourmet AI uses artificial intelligence to provide core functionality, including:</p>
            <ul>
              <li>ingredient recognition from text or photos</li>
              <li>recipe generation based on available ingredients</li>
              <li>personalized cooking and meal recommendations</li>
              <li>smart substitutions and cooking guidance</li>
            </ul>
            <p>
              any images, ingredients, or cooking data used for ai processing are handled securely and in accordance with this privacy policy. we do not use your data to identify you personally through ai outputs.
            </p>
          </Section>

          <Section title="data sharing and disclosure">
            <p>we do not sell, trade, or rent your personal information. we may share your information only in the following circumstances:</p>
            <ul>
              <li><strong>with your consent:</strong> when you explicitly agree to share information</li>
              <li><strong>service providers:</strong> with trusted third parties that help operate our services (such as cloud hosting, analytics, and ai infrastructure)</li>
              <li><strong>legal requirements:</strong> when required by law or to protect rights, safety, and security</li>
              <li><strong>business transfers:</strong> in connection with a merger, acquisition, or sale of assets</li>
            </ul>
            <p>all service providers are contractually obligated to protect your information.</p>
          </Section>

          <Section title="data security">
            <p>we implement appropriate technical and organizational measures to protect your personal information, including:</p>
            <ul>
              <li>encryption of data in transit and at rest</li>
              <li>secure authentication and access controls</li>
              <li>regular security assessments</li>
              <li>secure cloud infrastructure</li>
            </ul>
            <p>however, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.</p>
          </Section>

          <Section title="your rights and choices">
            <p>you have the right to:</p>
            <ul>
              <li><strong>access:</strong> request a copy of your personal information</li>
              <li><strong>correction:</strong> update or correct inaccurate data</li>
              <li><strong>deletion:</strong> request deletion of your account and associated data</li>
              <li><strong>portability:</strong> export your saved recipes and cooking data</li>
              <li><strong>opt-out:</strong> unsubscribe from non-essential communications</li>
              <li><strong>restrict processing:</strong> limit how we use your data</li>
            </ul>
            <p>to exercise these rights, please contact us at the email below.</p>
          </Section>

          <Section title="data retention">
            <p>
              we retain your personal information only for as long as necessary to provide our services and comply with legal obligations. if you delete your account, we will delete or anonymize your personal information within 90 days, unless retention is required by law.
            </p>
          </Section>

          <Section title="children's privacy">
            <p>
              Gourmet AI is not intended for children under the age of 13. we do not knowingly collect personal information from children under 13. if you believe a child has provided us with personal information, please contact us and we will take appropriate action.
            </p>
          </Section>

          <Section title="international data transfers">
            <p>
              your information may be transferred to and processed in countries outside your country of residence. these countries may have different data protection laws. we take reasonable steps to ensure appropriate safeguards are in place to protect your information.
            </p>
          </Section>

          <Section title="california privacy rights">
            <p>california residents have additional rights under the california consumer privacy act (ccpa), including:</p>
            <ul>
              <li>the right to know what personal information we collect</li>
              <li>the right to request deletion of personal information</li>
              <li>the right to opt out of the sale of personal information (we do not sell personal information)</li>
              <li>the right to non-discrimination for exercising privacy rights</li>
            </ul>
          </Section>

          <Section title="changes to this privacy policy">
            <p>
              we may update this privacy policy from time to time. any changes will be posted on this page and the &ldquo;last updated&rdquo; date will be revised. we encourage you to review this policy periodically.
            </p>
          </Section>

          <Section title="contact us">
            <p>if you have any questions about this privacy policy or our data practices, please contact us:</p>
            <p>Gourmet AI<br />website: chefcookai.app</p>
          </Section>
        </div>
      </div>
    </main>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="text-lg font-medium text-ink mb-4">{title}</h3>
      <div className="text-sm text-ink-secondary leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_strong]:text-ink [&_strong]:font-medium">
        {children}
      </div>
    </section>
  )
}
