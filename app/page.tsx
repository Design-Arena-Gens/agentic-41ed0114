'use client'

import { useState } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for your interest! In a real implementation, this would process your purchase.')
  }

  return (
    <main style={styles.main}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.container}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>
              Real Estate Instagram Bundle
            </h1>
            <p style={styles.heroSubtitle}>
              200 Professional Canva Templates
            </p>
            <p style={styles.heroDescription}>
              Elevate your real estate social media presence with our complete bundle of 200 professionally designed Instagram templates. Easy to customize in Canva, no design skills required.
            </p>
            <div style={styles.heroCTA}>
              <a href="#pricing" style={styles.primaryButton}>
                Get Bundle Now
              </a>
              <a href="#preview" style={styles.secondaryButton}>
                See Examples
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.features} id="features">
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>What's Included</h2>
          <div style={styles.featureGrid}>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>📱</div>
              <h3 style={styles.featureTitle}>200 Templates</h3>
              <p style={styles.featureDescription}>
                Comprehensive collection covering all your real estate marketing needs
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>✏️</div>
              <h3 style={styles.featureTitle}>Easy to Edit</h3>
              <p style={styles.featureDescription}>
                Fully customizable in Canva - change colors, text, images instantly
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>🎨</div>
              <h3 style={styles.featureTitle}>Professional Design</h3>
              <p style={styles.featureDescription}>
                Modern, eye-catching designs that stand out in the feed
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>💼</div>
              <h3 style={styles.featureTitle}>Multiple Categories</h3>
              <p style={styles.featureDescription}>
                Listings, tips, quotes, market updates, and more
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>⚡</div>
              <h3 style={styles.featureTitle}>Instant Access</h3>
              <p style={styles.featureDescription}>
                Download immediately after purchase and start creating
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>📈</div>
              <h3 style={styles.featureTitle}>Boost Engagement</h3>
              <p style={styles.featureDescription}>
                Proven designs that increase likes, comments, and followers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Template Categories */}
      <section style={styles.categories} id="preview">
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Template Categories</h2>
          <div style={styles.categoryGrid}>
            <div style={styles.categoryCard}>
              <div style={styles.categoryNumber}>50+</div>
              <h3 style={styles.categoryTitle}>Property Listings</h3>
              <p style={styles.categoryDescription}>Showcase homes beautifully</p>
            </div>
            <div style={styles.categoryCard}>
              <div style={styles.categoryNumber}>40+</div>
              <h3 style={styles.categoryTitle}>Real Estate Tips</h3>
              <p style={styles.categoryDescription}>Educational content posts</p>
            </div>
            <div style={styles.categoryCard}>
              <div style={styles.categoryNumber}>30+</div>
              <h3 style={styles.categoryTitle}>Market Updates</h3>
              <p style={styles.categoryDescription}>Share market insights</p>
            </div>
            <div style={styles.categoryCard}>
              <div style={styles.categoryNumber}>25+</div>
              <h3 style={styles.categoryTitle}>Motivational Quotes</h3>
              <p style={styles.categoryDescription}>Inspire your audience</p>
            </div>
            <div style={styles.categoryCard}>
              <div style={styles.categoryNumber}>25+</div>
              <h3 style={styles.categoryTitle}>Just Sold/Listed</h3>
              <p style={styles.categoryDescription}>Celebrate your wins</p>
            </div>
            <div style={styles.categoryCard}>
              <div style={styles.categoryNumber}>30+</div>
              <h3 style={styles.categoryTitle}>Stories & Carousels</h3>
              <p style={styles.categoryDescription}>Multi-slide content</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={styles.benefits}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Why Choose This Bundle?</h2>
          <div style={styles.benefitsList}>
            <div style={styles.benefitItem}>
              <span style={styles.checkmark}>✓</span>
              <div>
                <h4 style={styles.benefitTitle}>Save Hours of Design Time</h4>
                <p style={styles.benefitText}>Stop struggling with design. Our templates are ready to customize in minutes.</p>
              </div>
            </div>
            <div style={styles.benefitItem}>
              <span style={styles.checkmark}>✓</span>
              <div>
                <h4 style={styles.benefitTitle}>Consistent Brand Presence</h4>
                <p style={styles.benefitText}>Maintain a professional, cohesive look across all your posts.</p>
              </div>
            </div>
            <div style={styles.benefitItem}>
              <span style={styles.checkmark}>✓</span>
              <div>
                <h4 style={styles.benefitTitle}>No Design Skills Needed</h4>
                <p style={styles.benefitText}>User-friendly Canva interface makes editing simple for anyone.</p>
              </div>
            </div>
            <div style={styles.benefitItem}>
              <span style={styles.checkmark}>✓</span>
              <div>
                <h4 style={styles.benefitTitle}>Unlimited Use</h4>
                <p style={styles.benefitText}>Use templates as many times as you want for all your clients.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section style={styles.pricing} id="pricing">
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Get Started Today</h2>
          <div style={styles.pricingCard}>
            <div style={styles.pricingBadge}>LIMITED TIME OFFER</div>
            <h3 style={styles.pricingTitle}>Complete Instagram Bundle</h3>
            <div style={styles.priceContainer}>
              <span style={styles.oldPrice}>$97</span>
              <span style={styles.currentPrice}>$47</span>
            </div>
            <ul style={styles.pricingFeatures}>
              <li>✓ 200 Professional Canva Templates</li>
              <li>✓ All Categories Included</li>
              <li>✓ Instant Download Access</li>
              <li>✓ Easy Canva Customization</li>
              <li>✓ Lifetime Updates</li>
              <li>✓ Commercial License Included</li>
            </ul>
            <form onSubmit={handleSubmit} style={styles.purchaseForm}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={styles.emailInput}
              />
              <button type="submit" style={styles.purchaseButton}>
                Get Instant Access
              </button>
            </form>
            <p style={styles.guarantee}>
              🔒 30-Day Money-Back Guarantee
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={styles.faq}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Frequently Asked Questions</h2>
          <div style={styles.faqGrid}>
            <div style={styles.faqItem}>
              <h4 style={styles.faqQuestion}>Do I need Canva Pro?</h4>
              <p style={styles.faqAnswer}>No! All templates work with free Canva accounts, though some premium elements may require Canva Pro.</p>
            </div>
            <div style={styles.faqItem}>
              <h4 style={styles.faqQuestion}>Can I use these for clients?</h4>
              <p style={styles.faqAnswer}>Yes! Commercial license included. Use for yourself or unlimited clients.</p>
            </div>
            <div style={styles.faqItem}>
              <h4 style={styles.faqQuestion}>How do I access the templates?</h4>
              <p style={styles.faqAnswer}>After purchase, you'll receive instant access to all Canva template links via email.</p>
            </div>
            <div style={styles.faqItem}>
              <h4 style={styles.faqQuestion}>Are there any recurring fees?</h4>
              <p style={styles.faqAnswer}>No! One-time payment for lifetime access. No subscriptions or hidden fees.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.container}>
          <p style={styles.footerText}>
            © 2024 Real Estate Instagram Bundle. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    minHeight: '100vh',
  },
  hero: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '100px 20px',
    textAlign: 'center' as const,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: '800',
    marginBottom: '20px',
    lineHeight: '1.2',
  },
  heroSubtitle: {
    fontSize: '1.8rem',
    fontWeight: '600',
    marginBottom: '20px',
    opacity: 0.95,
  },
  heroDescription: {
    fontSize: '1.2rem',
    lineHeight: '1.6',
    marginBottom: '40px',
    opacity: 0.9,
  },
  heroCTA: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center' as const,
    flexWrap: 'wrap' as const,
  },
  primaryButton: {
    backgroundColor: '#fff',
    color: '#667eea',
    padding: '18px 40px',
    borderRadius: '50px',
    fontSize: '1.1rem',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'transform 0.2s, box-shadow 0.2s',
    display: 'inline-block',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    color: '#fff',
    padding: '18px 40px',
    borderRadius: '50px',
    fontSize: '1.1rem',
    fontWeight: '600',
    textDecoration: 'none',
    border: '2px solid white',
    transition: 'all 0.2s',
    display: 'inline-block',
  },
  features: {
    padding: '80px 20px',
    backgroundColor: '#f8f9fa',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    textAlign: 'center' as const,
    marginBottom: '60px',
    color: '#1a1a1a',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '40px',
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '15px',
    textAlign: 'center' as const,
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
    transition: 'transform 0.3s, box-shadow 0.3s',
  },
  featureIcon: {
    fontSize: '3rem',
    marginBottom: '20px',
  },
  featureTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '15px',
    color: '#1a1a1a',
  },
  featureDescription: {
    fontSize: '1rem',
    color: '#666',
    lineHeight: '1.6',
  },
  categories: {
    padding: '80px 20px',
  },
  categoryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
  },
  categoryCard: {
    backgroundColor: '#f8f9fa',
    padding: '40px 30px',
    borderRadius: '15px',
    textAlign: 'center' as const,
    border: '2px solid #e9ecef',
    transition: 'all 0.3s',
  },
  categoryNumber: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#667eea',
    marginBottom: '15px',
  },
  categoryTitle: {
    fontSize: '1.3rem',
    fontWeight: '600',
    marginBottom: '10px',
    color: '#1a1a1a',
  },
  categoryDescription: {
    fontSize: '0.95rem',
    color: '#666',
  },
  benefits: {
    padding: '80px 20px',
    backgroundColor: '#f8f9fa',
  },
  benefitsList: {
    maxWidth: '900px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '30px',
  },
  benefitItem: {
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-start',
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  checkmark: {
    fontSize: '1.8rem',
    color: '#667eea',
    fontWeight: '700',
    flexShrink: 0,
  },
  benefitTitle: {
    fontSize: '1.3rem',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#1a1a1a',
  },
  benefitText: {
    fontSize: '1rem',
    color: '#666',
    lineHeight: '1.6',
  },
  pricing: {
    padding: '80px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  pricingCard: {
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '50px 40px',
    borderRadius: '20px',
    textAlign: 'center' as const,
    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
  },
  pricingBadge: {
    display: 'inline-block',
    backgroundColor: '#ff6b6b',
    color: 'white',
    padding: '8px 20px',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '20px',
  },
  pricingTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    marginBottom: '30px',
    color: '#1a1a1a',
  },
  priceContainer: {
    marginBottom: '30px',
  },
  oldPrice: {
    fontSize: '1.5rem',
    color: '#999',
    textDecoration: 'line-through',
    marginRight: '15px',
  },
  currentPrice: {
    fontSize: '3.5rem',
    fontWeight: '800',
    color: '#667eea',
  },
  pricingFeatures: {
    listStyle: 'none',
    marginBottom: '40px',
    textAlign: 'left' as const,
  },
  purchaseForm: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
    marginBottom: '20px',
  },
  emailInput: {
    padding: '15px 20px',
    fontSize: '1rem',
    border: '2px solid #e9ecef',
    borderRadius: '10px',
    outline: 'none',
  },
  purchaseButton: {
    backgroundColor: '#667eea',
    color: 'white',
    padding: '18px 40px',
    borderRadius: '50px',
    fontSize: '1.2rem',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
  },
  guarantee: {
    fontSize: '0.95rem',
    color: '#666',
    marginTop: '10px',
  },
  faq: {
    padding: '80px 20px',
    backgroundColor: '#f8f9fa',
  },
  faqGrid: {
    maxWidth: '900px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '30px',
  },
  faqItem: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  faqQuestion: {
    fontSize: '1.2rem',
    fontWeight: '600',
    marginBottom: '12px',
    color: '#1a1a1a',
  },
  faqAnswer: {
    fontSize: '1rem',
    color: '#666',
    lineHeight: '1.6',
  },
  footer: {
    backgroundColor: '#1a1a1a',
    color: 'white',
    padding: '40px 20px',
    textAlign: 'center' as const,
  },
  footerText: {
    fontSize: '0.95rem',
    opacity: 0.8,
  },
}
