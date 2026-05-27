"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { ArrowRightLeft, ArrowUpCircle, Atom, Banknote, Blocks, Book, BookOpen, Bot, Brain, Briefcase, Building, Building2, CalendarClock, CalendarDays, Camera, ChartBar, ChartLine, CheckCircle, CircleSlash, Cloud, Code, Dice6, DollarSign, Earth, Gauge, Globe, Group, Gamepad, Handshake, HardDrive, Landmark, LayoutTemplate, LifeBuoy, Lightbulb, Map, MapPin, Megaphone, MessageSquare, MonitorPlay, Network, Notebook, Package, Plug, Presentation, Puzzle, Rocket, Scale, Settings, ShieldCheck, Sliders, Sparkles, Sprout, Target, Telescope, Truck, User, UserPlus, Users, Wallet, Wifi, Wrench } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="mediumLargeSizeLargeTitles"
      background="floatingGradient"
      cardStyle="glass-depth"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="glass"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Samuel Incorporated"
          navItems={[
            { name: "Home", id: "#home" },
            { name: "Framework", id: "#core-thesis" },
            { name: "Execution", id: "#execution-framework" },
            { name: "Technology", id: "#tech-ecosystem" },
            { name: "Advantages", id: "#strategic-advantages" },
            { name: "Future", id: "#future-expansion" },
            { name: "Partnerships", id: "#strategic-partnerships" }
          ]}
        />
      </div>
      <div id="home" data-section="home">
        <HeroBillboard
          title="Next Generation Educational Infrastructure Framework"
          description="A scalable institutional transformation ecosystem integrating financing, deployment architecture, strategic collaboration, and advanced educational systems."
          background={{"variant":"downward-rays-animated-grid"}}
          buttons={[
            { text: "Explore Framework", href: "#core-thesis" },
            { text: "Execution Structure", href: "#execution-framework" },
            { text: "Strategic Ecosystem", href: "#strategic-advantages" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/network-concept-with-yellow-squares_23-2148999199.jpg"
          imageAlt="Futuristic operational dashboard for educational infrastructure"
          mediaAnimation="blur-reveal"
        />
      </div>
      <div id="core-thesis" data-section="core-thesis">
        <FeatureCardTen
          title="The Core Innovation Is Not The Equipment"
          description="Most companies can supply technology. Very few can deploy transformation at scale. Our actual advantage lies in comprehensive deployment architecture, integrated financing, sophisticated onboarding systems, and scalable collaboration infrastructure, ensuring institutional-scale transformation capability."
          features={[
            {
              title: "Traditional EdTech Model",              description: "Focuses on selling equipment, leading to limited adoption, payment barriers, and fragmented deployment.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/close-up-credit-card-used-by-man-apartment-filling-out-online-forms_482257-118953.jpg", imageAlt: "Fragmented EdTech model visual" },
              items: [
                { icon: CircleSlash, text: "Limited Adoption" },
                { icon: Banknote, text: "Payment Barriers" },
                { icon: Blocks, text: "Fragmented Deployment" }
              ],
              reverse: false
            },
            {
              title: "Samuel Incorporated Model",              description: "Achieves institutional-scale transformation through integrated technology, a robust financing ecosystem, extensive deployment networks, and a structured onboarding process.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/education-school-studies-learning-graphics-concept_53876-120659.jpg", imageAlt: "Samuel Incorporated integrated model visual" },
              items: [
                { icon: DollarSign, text: "Financing Ecosystem" },
                { icon: Network, text: "Deployment Network" },
                { icon: Users, text: "Onboarding Structure" },
                { icon: Scale, text: "Scalable Collaboration System" }
              ],
              reverse: true
            }
          ]}
          textboxLayout="split"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>
      <div id="execution-framework" data-section="execution-framework">
        <FeatureCardTen
          title="Execution Framework: Strategic & Manufacturer Alignment"
          description="Our phased approach begins with establishing a strategic foundation and meticulously aligning with international manufacturers to structure a robust supply chain."
          features={[
            {
              title: "Phase 1: Strategic Foundation (Months 1–2)",              description: "From core vision to government-level alignment, we establish the strategic presentation infrastructure, core collaboration ecosystem, and initiate institutional discussions.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/network-concept-with-sticks-view_23-2148999160.jpg", imageAlt: "Strategic foundation roadmap" },
              items: [
                { icon: Lightbulb, text: "Core Vision Definition" },
                { icon: Briefcase, text: "Government Alignment" },
                { icon: Presentation, text: "Strategic Presentation" },
                { icon: Handshake, text: "Collaboration Ecosystem" },
                { icon: MessageSquare, text: "Initial Discussions" }
              ],
              reverse: false
            },
            {
              title: "Phase 2: Manufacturer Alignment (Months 2–4)",              description: "Identifying technology requirements, outreach to international manufacturers (Japan, Germany, UAE, South Korea, Singapore), catalog integration, pricing negotiation, and supply chain structuring.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/man-playing-virtual-reality-map_1134-221.jpg", imageAlt: "Global manufacturer network" },
              items: [
                { icon: Settings, text: "Tech Requirements" },
                { icon: Globe, text: "Global Outreach" },
                { icon: Notebook, text: "Catalog Integration" },
                { icon: DollarSign, text: "Pricing Negotiation" },
                { icon: Truck, text: "Supply Chain Structuring" },
                { icon: Package, text: "Deployment Preparation" }
              ],
              reverse: true
            }
          ]}
          textboxLayout="default"
          animationType="scale-rotate"
          useInvertedBackground={true}
        />
      </div>
      <div id="financing-deployment" data-section="financing-deployment">
        <FeatureCardTen
          title="Execution Framework: Financing & Deployment Infrastructure"
          description="We architect innovative financial ecosystems and activate a scalable deployment network to overcome payment barriers and facilitate widespread adoption."
          features={[
            {
              title: "Phase 3: Financing Infrastructure (Months 3–5)",              description: "Addressing upfront payment challenges through EMI infrastructure, enabling accessibility for schools, fostering long-term bank relationships, and unlocking large-scale adoption.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/credit-card-application-form-concept_53876-123812.jpg", imageAlt: "Animated financial flow system" },
              items: [
                { icon: Wallet, text: "EMI Infrastructure" },
                { icon: Banknote, text: "Bank Partnerships" },
                { icon: Building, text: "Institutional Finance" },
                { icon: ArrowUpCircle, text: "Deployment Capability" },
                { icon: Scale, text: "Large-Scale Adoption" }
              ],
              reverse: false
            },
            {
              title: "Phase 4: Deployment Network Activation (Months 4–6)",              description: "Activating a central strategic system, regional coordinators, independent marketing partners, school onboarding teams, and comprehensive support to demonstrate scalability.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/team-teamwork-collaboration-corporate-concept_53876-15857.jpg", imageAlt: "Layered deployment systems and regional maps" },
              items: [
                { icon: Target, text: "Central Strategic System" },
                { icon: MapPin, text: "Regional Coordinators" },
                { icon: Megaphone, text: "Marketing Partners" },
                { icon: UserPlus, text: "School Onboarding Teams" },
                { icon: Wrench, text: "Installation & Support" }
              ],
              reverse: true
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>
      <div id="initial-expansion" data-section="initial-expansion">
        <FeatureCardTen
          title="Execution Framework: Initial Deployment & Long-Term Expansion"
          description="Our strategy culminates in meticulous initial school deployments, meticulously planned for operational realism and designed for sustained, nationwide expansion."
          features={[
            {
              title: "Phase 5: Initial School Deployment (Months 6–9)",              description: "Target institution identification, compelling presentations, custom ecosystem planning, financing approval, scheduled deployment, integration, and long-term support system.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/sustainable-development-goals-still-life_23-2150196707.jpg", imageAlt: "Operational initial school deployment process" },
              items: [
                { icon: Building2, text: "Institution Targeting" },
                { icon: LayoutTemplate, text: "Custom Planning" },
                { icon: CheckCircle, text: "Financing Approval" },
                { icon: CalendarDays, text: "Deployment Scheduling" },
                { icon: Plug, text: "Installation & Integration" },
                { icon: LifeBuoy, text: "Long-Term Support" }
              ],
              reverse: false
            },
            {
              title: "Phase 6: Long-Term Expansion (Year 2+)",              description: "Strategically expanding the ecosystem from individual institutions to city, district, state, and a nationwide presence across India, ensuring organic and operational growth.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/diverse-education-shoot_53876-47032.jpg", imageAlt: "Animated India expansion map" },
              items: [
                { icon: Landmark, text: "Institution to City" },
                { icon: Map, text: "City to District" },
                { icon: Globe, text: "District to State" },
                { icon: Earth, text: "Nationwide Ecosystem" },
                { icon: Sprout, text: "Organic Growth" }
              ],
              reverse: true
            }
          ]}
          textboxLayout="default"
          animationType="scale-rotate"
          useInvertedBackground={true}
        />
      </div>
      <div id="tech-ecosystem" data-section="tech-ecosystem">
        <FeatureCardTen
          title="Technology Ecosystem: Integrated Modular Systems"
          description="We carefully select and integrate advanced technologies as modular components within our overarching deployment architecture, ensuring each system enhances the educational framework."
          features={[
            {
              title: "AI Learning Systems",              description: "Personalized adaptive learning modules integrated seamlessly into the curriculum for student progress tracking and tailored content delivery.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/city-committed-education-collage-concept_23-2150062207.jpg", imageAlt: "AI learning system visual" },
              items: [
                { icon: Brain, text: "Adaptive Modules" },
                { icon: Book, text: "Curriculum Integration" },
                { icon: ChartLine, text: "Progress Tracking" }
              ],
              reverse: false
            },
            {
              title: "Smart Classrooms",              description: "Interactive teaching environments with digital whiteboards, integrated multimedia, and collaborative tools for dynamic lesson delivery.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/senior-team-leader-assisting-worker-ai-software-development-agency_482257-118778.jpg", imageAlt: "Smart classroom setup" },
              items: [
                { icon: MonitorPlay, text: "Interactive Displays" },
                { icon: Camera, text: "Multimedia Integration" },
                { icon: Group, text: "Collaborative Tools" }
              ],
              reverse: true
            },
            {
              title: "Hologram Teaching",              description: "Immersive 3D holographic projections for complex subject visualization, bringing abstract concepts to life in the classroom.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/futuristic-technology-concept_23-2151908122.jpg", imageAlt: "Hologram teaching projection" },
              items: [
                { icon: Sparkles, text: "Immersive 3D Projections" },
                { icon: Atom, text: "Complex Visualizations" },
                { icon: Lightbulb, text: "Abstract Concept Life" }
              ],
              reverse: false
            },
            {
              title: "VR Learning",              description: "Virtual reality modules providing immersive field trips, simulations, and experiential learning without geographical constraints.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/female-architect-using-virtual-reality-goggles-empty-apartment-real-estate-agent-talking-with-client-background_482257-29447.jpg", imageAlt: "VR learning experience" },
              items: [
                { icon: Gamepad, text: "Immersive Field Trips" },
                { icon: Rocket, text: "Realistic Simulations" },
                { icon: Globe, text: "Experiential Learning" }
              ],
              reverse: true
            },
            {
              title: "Robotics Labs",              description: "Hands-on robotics labs to foster STEM skills, programming, and problem-solving through practical, engaging projects.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/startup-cybersecurity-expert-looking-company-security-vulnerabilities_482257-125918.jpg", imageAlt: "Robotics lab setup" },
              items: [
                { icon: Bot, text: "Hands-on Robotics" },
                { icon: Code, text: "Programming Skills" },
                { icon: Puzzle, text: "Problem-Solving Projects" }
              ],
              reverse: false
            },
            {
              title: "Analytics Systems",              description: "Robust data analytics platforms to monitor institutional performance, student engagement, and educational outcomes for continuous improvement.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/classroom-class-study-academic-schedule_53876-133781.jpg", imageAlt: "Educational analytics dashboard" },
              items: [
                { icon: ChartBar, text: "Performance Monitoring" },
                { icon: User, text: "Student Engagement" },
                { icon: Target, text: "Outcome Optimization" }
              ],
              reverse: true
            },
            {
              title: "Digital Infrastructure",              description: "Secure and high-bandwidth digital backbone, ensuring reliable connectivity and access to all integrated educational resources.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/security-cloud_1048-1657.jpg", imageAlt: "Digital infrastructure network" },
              items: [
                { icon: HardDrive, text: "Secure Backbone" },
                { icon: Wifi, text: "Reliable Connectivity" },
                { icon: Cloud, text: "Resource Access" }
              ],
              reverse: false
            },
            {
              title: "Smart Monitoring Systems",              description: "Intelligent monitoring solutions for campus safety, resource management, and optimized facility operations, ensuring an efficient learning environment.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/solar-panels-plant-expert-instructing-technician-how-best-harness-sun-power_482257-119569.jpg", imageAlt: "Smart monitoring system" },
              items: [
                { icon: ShieldCheck, text: "Campus Safety" },
                { icon: Gauge, text: "Resource Management" },
                { icon: Building, text: "Optimized Facilities" }
              ],
              reverse: true
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>
      <div id="strategic-advantages" data-section="strategic-advantages">
        <FeatureCardTen
          title="Strategic Advantages: Unlocking Institutional Transformation"
          description="Our framework delivers unique benefits, ensuring scalability, adaptability, and long-term positioning for educational institutions."
          features={[
            {
              title: "Scalable Deployment Structure",              description: "Framework designed for seamless expansion across diverse educational landscapes, from single institutions to national networks.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/group-people-network-circuit-board-link-connection-technology_1379-887.jpg", imageAlt: "Scalable deployment structure" },
              items: [
                { icon: ArrowRightLeft, text: "Seamless Expansion" },
                { icon: Network, text: "National Reach" },
                { icon: MapPin, text: "Diverse Landscapes" }
              ],
              reverse: false
            },
            {
              title: "Financing Integration Capability",              description: "Proprietary models that integrate institutional financing, making advanced infrastructure accessible without prohibitive upfront costs.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/college_1101-719.jpg", imageAlt: "Financing integration capability" },
              items: [
                { icon: Banknote, text: "Proprietary Models" },
                { icon: DollarSign, text: "Accessible Infrastructure" },
                { icon: Wallet, text: "No Upfront Costs" }
              ],
              reverse: true
            },
            {
              title: "Operational Expansion System",              description: "Robust operational systems facilitating efficient and organized growth, minimizing logistical hurdles during large-scale rollout.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/back-view-man-working-eco-friendly-wind-power-project-with-wind-turbines_23-2148847776.jpg", imageAlt: "Operational expansion system" },
              items: [
                { icon: Settings, text: "Robust Systems" },
                { icon: Globe, text: "Efficient Growth" },
                { icon: CheckCircle, text: "Minimized Hurdles" }
              ],
              reverse: false
            },
            {
              title: "Institutional Adaptability",              description: "Modular ecosystem architecture that customizes to specific institutional needs and pedagogical philosophies.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/business-ethics-honesty-ideology-integrity-concept_53876-15835.jpg", imageAlt: "Institutional adaptability" },
              items: [
                { icon: Dice6, text: "Modular Architecture" },
                { icon: Sliders, text: "Customizable Needs" },
                { icon: BookOpen, text: "Pedagogical Fit" }
              ],
              reverse: true
            },
            {
              title: "Collaboration Scalability",              description: "Infrastructure designed to support and amplify collaborative efforts with government, industry, and educational partners.",              media: { imageSrc: "http://img.b2bpic.net/free-vector/creative-data-hosting-concept_23-2147970569.jpg", imageAlt: "Collaboration scalability" },
              items: [
                { icon: Handshake, text: "Amplify Collaboration" },
                { icon: Building, text: "Government Partners" },
                { icon: Users, text: "Educational Partners" }
              ],
              reverse: false
            },
            {
              title: "Long-Term Infrastructure Positioning",              description: "Strategic deployment ensures institutions are positioned at the forefront of educational innovation for decades to come.",              media: { imageSrc: "http://img.b2bpic.net/free-photo/architect-using-transparent-tablet-smart-construction-technology-double-color-exposure-effect_53876-102743.jpg", imageAlt: "Long-term infrastructure positioning" },
              items: [
                { icon: Telescope, text: "Strategic Deployment" },
                { icon: Sparkles, text: "Innovation Forefront" },
                { icon: CalendarClock, text: "Decades of Impact" }
              ],
              reverse: true
            }
          ]}
          textboxLayout="default"
          animationType="scale-rotate"
          useInvertedBackground={true}
        />
      </div>
      <div id="future-expansion" data-section="future-expansion">
        <MetricSplitMediaAbout
          title="Future Expansion Possibilities: Visionary Horizons"
          description="Beyond current deployments, we envision the evolution into integrated innovation ecosystems, shaping the future of educational infrastructure and urban collaboration."
          metrics={[
            { value: "Smart", title: "Educational Districts" },
            { value: "Integrated", title: "Innovation Ecosystems" },
            { value: "Advanced", title: "Urban Collaboration" }
          ]}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/still-life-paper-urban-transport-composition_23-2149003910.jpg"
          imageAlt="Futuristic smart city or educational campus"
          mediaAnimation="blur-reveal"
          metricsAnimation="slide-up"
        />
      </div>
      <div id="strategic-partnerships" data-section="strategic-partnerships">
        <ContactCenter
          tag="Partnerships"
          title="Building Long-Term Institutional Transformation"
          description="We actively seek strategic partnerships across government, banking, manufacturing, and institutional networks to co-create the future of education. Engage with us for confidential discussions on impactful collaborations."
          background={{"variant":"sparkles-gradient"}}
          useInvertedBackground={false}
          inputPlaceholder="Your Institutional Email"
          buttonText="Initiate Discussion"
          termsText="By clicking 'Initiate Discussion' you agree to our privacy policy and terms of engagement for strategic partnerships."
        />
      </div>
      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/3d-global-technology-design-background_1048-8493.jpg"
          imageAlt="Sophisticated global education graphic"
          logoText="Samuel Incorporated"
          columns={[
            {
              title: "Framework",              items: [
                { label: "Explore Framework", href: "#core-thesis" },
                { label: "Execution Structure", href: "#execution-framework" },
                { label: "Strategic Ecosystem", href: "#strategic-advantages" }
              ]
            },
            {
              title: "Insight",              items: [
                { label: "Core Thesis", href: "#core-thesis" },
                { label: "Technology Ecosystem", href: "#tech-ecosystem" },
                { label: "Strategic Advantages", href: "#strategic-advantages" }
              ]
            },
            {
              title: "Vision",              items: [
                { label: "Future Expansion", href: "#future-expansion" },
                { label: "Partnerships", href: "#strategic-partnerships" },
                { label: "Contact", href: "#strategic-partnerships" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2025 Samuel Incorporated"
        />
      </div>
    </ThemeProvider>
  );
}
