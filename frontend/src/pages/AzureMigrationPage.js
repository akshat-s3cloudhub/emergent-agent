import React, { useState } from 'react';
import { Check, ArrowRight, ChevronDown, ChevronUp, Cloud, Database, Server, Shield, Zap, Award } from 'lucide-react';
import SEOHead from '@/components/SEOHead';
import SchemaMarkup from '@/components/SchemaMarkup';

const AzureMigrationPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "How long does Azure cloud migration take for retail systems?",
      answer: "Timeline depends on complexity: small setups (2-4 weeks), mid-sized (2-3 months), enterprise SAP systems (4-6 months). Our proven framework accelerates this by 50%, and we work around peak retail seasons to minimize disruption."
    },
    {
      question: "What does Azure cloud migration cost for retail?",
      answer: "Costs vary: $50K-$500K+ based on scope. We achieve 20% savings via optimization. Use Azure Pricing Calculator for estimates; our business case shows clear ROI."
    },
    {
      question: "Will migrating to Azure disrupt my retail operations?",
      answer: "We use phased migration, off-peak scheduling, and rollback plans to ensure minimal disruption. Most migrations achieve 99.9% uptime. Critical systems like POS stay operational throughout."
    },
    {
      question: "How do I choose between lift-and-shift and refactoring for my retail apps?",
      answer: "Lift-and-shift is faster for stable legacy apps needing quick cloud benefits. Refactor/replatform suits apps requiring modernization for cloud-native features (auto-scaling, AI). We assess your apps and recommend the best fit based on ROI and business goals."
    },
    {
      question: "Is Azure compliant for retail (PCI-DSS, GDPR)?",
      answer: "Yes. Azure is PCI-DSS Level 1 certified and GDPR-compliant. We configure your environment to meet retail compliance standards and provide audit-ready documentation."
    },
    {
      question: "What post-migration support do you provide?",
      answer: "We offer Azure cloud optimization, security, ongoing management, and 24/7 monitoring. Our retainer model includes cost optimization, performance tuning, and compliance updates to ensure your retail operations run smoothly."
    }
  ];

  const services = [
    {
      icon: <Database className="w-8 h-8" />,
      title: "Storage Migration to Azure",
      description: "Seamlessly transfer your retail data, product catalogs, and customer information to Azure Storage with zero data loss."
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: "SQL Server Azure Migration",
      description: "Migrate your retail databases to Azure SQL with minimal downtime. Ensure transaction continuity and data integrity."
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "SAP Migration to Azure",
      description: "Move mission-critical SAP systems to Azure with certified expertise. Maintain performance while gaining cloud scalability."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Application Migration Azure",
      description: "Choose from rehost (lift & shift), refactor, replatform, or rearchitect strategies tailored to your retail applications."
    }
  ];

  const differentiators = [
    {
      title: "Microsoft Gold Cloud Solutions Partner",
      description: "Certified expertise in Azure migrations with proven track record"
    },
    {
      title: "Retail Domain Knowledge",
      description: "Deep understanding of omnichannel, supply chain, and POS systems"
    },
    {
      title: "50% Faster Migrations",
      description: "Proven framework accelerates your cloud journey significantly"
    },
    {
      title: "20% Cost Savings",
      description: "Advanced optimization strategies reduce operational costs"
    },
    {
      title: "24/7 Support & Monitoring",
      description: "Round-the-clock assistance ensuring seamless operations"
    },
    {
      title: "End-to-End Service",
      description: "From assessment to optimization, we handle everything"
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Assessment",
      description: "Comprehensive cloud readiness assessment identifying quick wins, dependencies, and migration priorities for your retail systems."
    },
    {
      number: "02",
      title: "Migrate",
      description: "Execute migration using lift-and-shift or refactor strategies with Azure Migrate tools, ensuring minimal downtime and data integrity."
    },
    {
      number: "03",
      title: "Optimize",
      description: "Streamline cloud resources, implement governance, and enhance performance to maximize ROI and operational efficiency."
    },
    {
      number: "04",
      title: "Secure & Manage",
      description: "Deploy Azure security services, compliance monitoring, and ongoing management to protect and maintain your retail infrastructure."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead 
        title="Azure Cloud Migration Services: Modernize Retail Legacy Systems | CCIT"
        description="Transform your retail operations with CCIT's Azure Cloud Migration Services. Achieve 50% faster migrations and 20% cost savings. Microsoft Gold Partner for Storage, SQL, SAP migration to Azure."
        keywords="Azure Cloud Migration Services, Storage migration to Azure, SQL Server Azure migration, SAP migration to Azure, Application migration Azure, Retail cloud migration, Microsoft Gold Cloud Partner, Azure cloud optimization, Lift and shift Azure migration"
      />
      <SchemaMarkup />
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20 lg:py-32 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.95), rgba(30, 58, 138, 0.95)), url('https://images.unsplash.com/photo-1667984390538-3dea7a3fe33d?w=1920')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight" data-testid="hero-heading">
              Azure Cloud Migration Services: Modernize Retail Legacy Systems Fast
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-blue-100 leading-relaxed">
              Unlock agility and accelerate innovation in your retail operations with our end-to-end Azure migration. We specialize in seamless migration of storage, SQL Server, and SAP to Azure, delivering <span className="font-bold text-yellow-300">50% faster migrations and 20% cost savings</span> through our proven, business-focused framework.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://cocoonitservices.com/book-a-call/" 
                className="inline-flex items-center justify-center bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl"
                data-testid="hero-cta-button"
              >
                Talk to Our Azure Experts
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a 
                href="https://cocoonitservices.com/book-a-call/" 
                className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300"
                data-testid="hero-secondary-cta"
              >
                Get Free Assessment
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6" data-testid="problem-section-heading">
              Retail Leaders Face Cloud Migration Challenges
            </h2>
            <p className="text-lg text-gray-600">
              Legacy systems and fragmented infrastructure are holding back your retail innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-red-500">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Omnichannel Integration Issues</h3>
              <p className="text-gray-700">
                Disconnected systems prevent seamless customer experiences across online, mobile, and in-store channels, losing competitive advantage.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-red-500">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Legacy System Constraints</h3>
              <p className="text-gray-700">
                Outdated infrastructure limits scalability, increases maintenance costs, and blocks adoption of AI-driven personalization and analytics.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-red-500">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Supply Chain Visibility Gaps</h3>
              <p className="text-gray-700">
                Lack of real-time data integration across suppliers, warehouses, and stores leads to stockouts, overstocking, and operational inefficiencies.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-red-500">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Security & Compliance Concerns</h3>
              <p className="text-gray-700">
                Meeting PCI-DSS, GDPR, and other retail compliance standards becomes increasingly difficult with aging on-premises infrastructure.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-xl text-gray-800 font-semibold max-w-4xl mx-auto">
              These challenges directly impact your ability to innovate and compete. Our Azure Cloud Migration Services are specifically designed to overcome these hurdles and unlock your retail potential.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6" data-testid="solution-section-heading">
              Our Proven Azure Cloud Migration Solves Retail Pain Points
            </h2>
            <p className="text-lg text-gray-600">
              End-to-end migration services designed specifically for the retail industry
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <img 
                src="https://images.pexels.com/photos/1367274/pexels-photo-1367274.jpeg?w=800" 
                alt="Successful Azure cloud migration team" 
                className="rounded-xl shadow-2xl"
              />
            </div>
            <div>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <Check className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Cloud Readiness Assessment with Quick Wins</h3>
                    <p className="text-gray-700">Identify immediate opportunities and prioritize migration for maximum business impact.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <Check className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Flexible Migration Strategies</h3>
                    <p className="text-gray-700">Choose from lift-and-shift or refactor approaches based on your retail applications' needs and ROI.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <Check className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Deep Retail Domain Knowledge</h3>
                    <p className="text-gray-700">Understanding omnichannel integration, supply chain logistics, and point-of-sale systems nuances.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <Check className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Post-Migration Optimization & Compliance</h3>
                    <p className="text-gray-700">Ensure security, cost efficiency, and PCI-DSS/GDPR compliance after migration.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <Check className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">50% Faster & 20% More Cost-Effective</h3>
                    <p className="text-gray-700">Business-focused methods delivering accelerated timelines and significant cost savings.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6" data-testid="services-section-heading">
              Comprehensive Azure Migration Services
            </h2>
            <p className="text-lg text-gray-600">
              Our flexible engagement models – <span className="font-semibold">project-based for focused initiatives and retainer-based for ongoing support</span> – ensure all your Azure migration and optimization needs for retail are comprehensively met.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
                data-testid={`service-card-${index}`}
              >
                <div className="bg-blue-600 text-white p-4 rounded-lg inline-block mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-700">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a 
              href="https://cocoonitservices.com/book-a-call/" 
              className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg"
              data-testid="services-cta-button"
            >
              Discuss Your Migration Needs
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6" data-testid="differentiators-section-heading">
              Why Choose CocoonIT Services for Azure Cloud Migration?
            </h2>
            <p className="text-lg text-gray-600">
              Proven expertise, retail-focused approach, and measurable results
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {differentiators.map((diff, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl border-2 border-blue-100 hover:border-blue-300 transition-all duration-300"
                data-testid={`differentiator-card-${index}`}
              >
                <div className="flex items-center mb-4">
                  <Award className="w-8 h-8 text-blue-600 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">{diff.title}</h3>
                </div>
                <p className="text-gray-700">{diff.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 lg:py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6" data-testid="social-proof-section-heading">
              Trusted by Retail Leaders Worldwide
            </h2>
            <p className="text-lg text-gray-300">
              Delivering measurable results for enterprise retail organizations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-800 p-8 rounded-xl border-l-4 border-yellow-400">
              <div className="flex items-center mb-4">
                <div className="bg-yellow-400 text-gray-900 font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  50%
                </div>
                <h3 className="text-2xl font-bold">Faster Omnichannel Integration</h3>
              </div>
              <p className="text-gray-300 mb-4">
                North American retailer achieved 50% faster omnichannel integration, leading to improved customer personalization and increased ROI.
              </p>
              <div className="flex items-center text-yellow-400">
                <Check className="w-5 h-5 mr-2" />
                <span className="font-semibold">Improved Customer Personalization</span>
              </div>
            </div>

            <div className="bg-gray-800 p-8 rounded-xl border-l-4 border-blue-400">
              <div className="flex items-center mb-4">
                <div className="bg-blue-400 text-gray-900 font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  0
                </div>
                <h3 className="text-2xl font-bold">Zero Downtime SAP Migration</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Global retail chain SAP to Azure migration achieving zero downtime, a 30% efficiency gain, and enhanced supply chain visibility.
              </p>
              <div className="flex items-center text-blue-400">
                <Check className="w-5 h-5 mr-2" />
                <span className="font-semibold">30% Efficiency Improvement</span>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center bg-gray-800 px-8 py-4 rounded-lg">
              <Award className="w-10 h-10 text-yellow-400 mr-4" />
              <div className="text-left">
                <p className="text-sm text-gray-400">Certified Partner</p>
                <p className="text-xl font-bold text-white">Microsoft Gold Cloud Solutions Partner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6" data-testid="process-section-heading">
              Our Azure Migration Process: Simple & Proven
            </h2>
            <p className="text-lg text-gray-600">
              A structured four-phase approach ensuring seamless cloud transformation
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="space-y-8">
              {processSteps.map((step, index) => (
                <div 
                  key={index} 
                  className="flex flex-col md:flex-row items-start bg-gradient-to-r from-blue-50 to-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                  data-testid={`process-step-${index}`}
                >
                  <div className="bg-blue-600 text-white font-bold text-3xl w-20 h-20 rounded-full flex items-center justify-center mb-4 md:mb-0 md:mr-6 flex-shrink-0">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-700 text-lg">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-xl text-gray-800 font-semibold mb-6">
              Ready to see how this process works for your retail business?
            </p>
            <a 
              href="https://cocoonitservices.com/book-a-call/" 
              className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg"
              data-testid="process-cta-button"
            >
              Schedule a Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6" data-testid="faq-section-heading">
              Frequently Asked Questions about Azure Cloud Migration Services
            </h2>
            <p className="text-lg text-gray-600">
              Get answers to common questions about migrating your retail systems to Azure
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-md overflow-hidden"
                data-testid={`faq-item-${index}`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                  aria-expanded={openFaq === index}
                >
                  <h3 className="text-lg font-bold text-gray-900 pr-4">
                    Q: {faq.question}
                  </h3>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      <span className="font-semibold">A:</span> {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section 
        className="py-20 lg:py-32 bg-gradient-to-br from-blue-900 to-blue-700 text-white relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.92), rgba(30, 58, 138, 0.92)), url('https://images.pexels.com/photos/5203849/pexels-photo-5203849.jpeg?w=1920')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6" data-testid="final-cta-heading">
              Ready to Accelerate Your Retail Cloud Journey?
            </h2>
            <p className="text-xl lg:text-2xl mb-4 text-blue-100">
              Stop letting legacy systems hinder your retail growth.
            </p>
            <p className="text-lg lg:text-xl mb-10 text-blue-200 font-semibold">
              Get your <span className="text-yellow-300">FREE cloud readiness assessment</span> and custom business case from our Azure experts. Discover how to achieve <span className="text-yellow-300">50% faster migrations and 20% cost savings</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://cocoonitservices.com/book-a-call/" 
                className="inline-flex items-center justify-center bg-yellow-400 text-blue-900 px-10 py-5 rounded-lg text-xl font-bold hover:bg-yellow-300 transition-all duration-300 shadow-2xl hover:shadow-3xl"
                data-testid="final-cta-button"
              >
                Talk to Our Azure Experts
                <ArrowRight className="ml-2 w-6 h-6" />
              </a>
            </div>
            <p className="mt-8 text-blue-200 text-sm">
              Join leading retail organizations who have successfully transformed their infrastructure with CocoonIT Services
            </p>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-8 bg-gray-900 text-gray-400 text-center">
        <div className="container mx-auto px-4">
          <p className="text-sm">
            © {new Date().getFullYear()} CocoonIT Services (CCIT). Microsoft Gold Cloud Solutions Partner. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AzureMigrationPage;
