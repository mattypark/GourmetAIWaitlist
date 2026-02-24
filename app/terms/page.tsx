import { Navigation } from '@/components/Navigation'
import { TransitionLink } from '@/components/TransitionLink'

export const metadata = {
  title: 'Terms of Service — Gourmet AI',
  description: 'Terms and conditions for using Gourmet AI.',
}

export default function TermsOfService() {
  return (
    <main className="bg-surface min-h-screen">
      <Navigation />
      <div className="max-w-3xl mx-auto px-6 pt-28 pb-16 tablet:pt-32 tablet:pb-24">
        <h1 className="font-display italic text-4xl tablet:text-5xl text-ink leading-[1.1] mb-4">
          terms of service
        </h1>
        <p className="text-sm text-ink-tertiary mb-16">effective date: november 20, 2025</p>

        <div className="space-y-12">
          <Section title="1. agreement to terms">
            <p>
              by accessing or using Gourmet AI (&ldquo;Gourmet AI&rdquo;, &ldquo;service&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), you agree to be bound by these terms of service (&ldquo;terms&rdquo;). if you disagree with any part of these terms, you do not have permission to access the service.
            </p>
            <p>these terms apply to all visitors, users, and others who access or use the service.</p>
          </Section>

          <Section title="2. description of service">
            <p>Gourmet AI is a mobile application that provides:</p>
            <ul>
              <li>ai-powered recipe generation</li>
              <li>ingredient-based cooking recommendations</li>
              <li>meal planning and recipe saving</li>
              <li>ingredient and food recognition from text or photos</li>
              <li>personalized cooking guidance and suggestions</li>
            </ul>
            <p>we reserve the right to modify, suspend, or discontinue any part of the service at any time without notice.</p>
          </Section>

          <Section title="3. account registration">
            <p>to use certain features of Gourmet AI, you must create an account. when creating an account, you agree to:</p>
            <ul>
              <li>provide accurate, current, and complete information</li>
              <li>maintain and update your information to keep it accurate</li>
              <li>maintain the security of your password and account</li>
              <li>accept responsibility for all activities under your account</li>
              <li>notify us immediately of any unauthorized use</li>
            </ul>
            <p>you must be at least 13 years old to create an account. we reserve the right to refuse service, terminate accounts, or restrict access at our sole discretion.</p>
          </Section>

          <Section title="4. acceptable use">
            <p>you agree to use Gourmet AI only for lawful purposes and in accordance with these terms. you agree not to:</p>
            <ul>
              <li>use the service in any way that violates laws or regulations</li>
              <li>transmit harmful, offensive, or inappropriate content</li>
              <li>impersonate or attempt to impersonate another person or entity</li>
              <li>interfere with or disrupt the service or other users&apos; access</li>
              <li>use bots, scrapers, or automated systems to access the service</li>
              <li>introduce malware, viruses, or malicious code</li>
              <li>attempt to gain unauthorized access to systems or data</li>
              <li>collect or harvest user information without consent</li>
              <li>use the service for commercial purposes without written permission</li>
            </ul>
          </Section>

          <Section title="5. user content">
            <p>by submitting content to Gourmet AI (including ingredient inputs, photos, recipes, or feedback), you:</p>
            <ul>
              <li>retain ownership of your content</li>
              <li>grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and distribute your content solely to operate and improve the service</li>
              <li>represent that you have the right to submit the content</li>
              <li>agree that your content does not violate third-party rights</li>
            </ul>
            <p>we reserve the right to remove content that violates these terms or is otherwise objectionable.</p>
          </Section>

          <Section title="6. cooking & nutrition disclaimer">
            <p>Gourmet AI is not a substitute for professional medical, nutritional, or dietary advice.</p>
            <p>the service provides general cooking and food-related information. you acknowledge that:</p>
            <ul>
              <li>recipes and suggestions are generated automatically and may not be suitable for all dietary needs</li>
              <li>you should consult qualified professionals before making dietary or health-related decisions</li>
              <li>you are responsible for checking ingredients for allergens and safety</li>
              <li>cooking outcomes and nutritional needs vary by individual</li>
            </ul>
            <p>we make no guarantees regarding accuracy, completeness, or suitability of generated recipes or recommendations.</p>
          </Section>

          <Section title="7. intellectual property">
            <p>the service and its original content (excluding user content), features, and functionality are owned by Gourmet AI and protected by copyright, trademark, and other intellectual property laws.</p>
            <p>you may not:</p>
            <ul>
              <li>copy, modify, or distribute service content without permission</li>
              <li>use Gourmet AI branding or trademarks without written consent</li>
              <li>reverse engineer or attempt to extract source code</li>
              <li>create derivative works based on the service</li>
            </ul>
          </Section>

          <Section title="8. privacy">
            <p>
              your use of Gourmet AI is governed by our <TransitionLink href="/privacy" className="text-ink underline underline-offset-2 hover:text-ink-secondary transition-colors">privacy policy</TransitionLink>. by using the service, you consent to our collection and use of information as described in that policy.
            </p>
          </Section>

          <Section title="9. subscriptions and payments">
            <p>certain features of Gourmet AI may require a paid subscription. if you choose to subscribe:</p>
            <ul>
              <li>you authorize us to charge your selected payment method</li>
              <li>subscriptions automatically renew unless canceled</li>
              <li>you may cancel at any time through your account settings</li>
              <li>refunds are handled according to applicable platform policies</li>
              <li>subscription prices may change with reasonable notice</li>
            </ul>
            <p>free trials convert to paid subscriptions unless canceled before the trial ends.</p>
          </Section>

          <Section title="10. third-party services">
            <p>
              Gourmet AI may include integrations or links to third-party services not owned or controlled by us. we are not responsible for third-party content, policies, or practices.
            </p>
            <p>use of third-party services is subject to their respective terms and conditions.</p>
          </Section>

          <Section title="11. disclaimer of warranties">
            <p className="uppercase text-xs tracking-wide">
              the service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any kind, including but not limited to: merchantability, fitness for a particular purpose, non-infringement, accuracy or reliability.
            </p>
            <p>we do not guarantee uninterrupted, secure, or error-free operation.</p>
          </Section>

          <Section title="12. limitation of liability">
            <p className="uppercase text-xs tracking-wide">
              to the maximum extent permitted by law, Gourmet AI shall not be liable for: indirect, incidental, special, or consequential damages; loss of data, profits, or use; service interruptions or data loss; damages exceeding the amount paid by you in the past 12 months.
            </p>
            <p>some jurisdictions do not allow certain limitations, so portions may not apply to you.</p>
          </Section>

          <Section title="13. indemnification">
            <p>you agree to defend, indemnify, and hold harmless Gourmet AI and its affiliates from claims, damages, losses, or expenses arising from:</p>
            <ul>
              <li>your use of the service</li>
              <li>violation of these terms</li>
              <li>violation of third-party rights</li>
              <li>your submitted content</li>
            </ul>
          </Section>

          <Section title="14. termination">
            <p>we may suspend or terminate your account immediately, without prior notice, for any reason, including:</p>
            <ul>
              <li>violation of these terms</li>
              <li>harmful or abusive behavior</li>
              <li>operational or legal reasons</li>
            </ul>
            <p>upon termination, your right to use the service ends immediately. you may delete your account at any time.</p>
          </Section>

          <Section title="15. governing law">
            <p>these terms are governed by the laws of the united states and the state of california, without regard to conflict-of-law principles.</p>
          </Section>

          <Section title="16. dispute resolution">
            <p>disputes shall first be attempted to be resolved through good-faith negotiation.</p>
            <p>if unresolved, disputes shall be settled through binding arbitration under the american arbitration association rules, except where prohibited by law.</p>
            <p>you waive the right to participate in class actions or class arbitrations.</p>
          </Section>

          <Section title="17. changes to terms">
            <p>we may update these terms at any time. notice will be provided by:</p>
            <ul>
              <li>posting updated terms</li>
              <li>updating the effective date</li>
              <li>email notification (if applicable)</li>
            </ul>
            <p>continued use after changes constitutes acceptance.</p>
          </Section>

          <Section title="18. severability">
            <p>if any provision is found unenforceable, the remaining provisions remain in effect.</p>
          </Section>

          <Section title="19. entire agreement">
            <p>these terms and our privacy policy constitute the entire agreement between you and Gourmet AI regarding the service.</p>
          </Section>

          <Section title="20. contact information">
            <p>for questions about these terms of service, contact us at:</p>
            <p>Gourmet AI<br />website: chefcookai.app</p>
          </Section>

          <section className="pt-8 border-t border-border">
            <p className="text-sm text-ink-tertiary leading-relaxed">
              by using Gourmet AI, you acknowledge that you have read, understood, and agree to be bound by these terms of service.
            </p>
          </section>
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
