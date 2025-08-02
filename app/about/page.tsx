import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Users,
  Target,
  Heart,
  GraduationCap,
  Briefcase,
  Globe,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Linkedin,
  Twitter,
  Mail,
} from "lucide-react"

export default function AboutPage() {
  const team = [
    {
      name: "Arjun Sharma",
      role: "Founder & CEO",
      bio: "Former music producer with 15+ years in Bollywood. Passionate about democratizing music education.",
      image: "/placeholder.svg?height=300&width=300",
      social: { linkedin: "#", twitter: "#", email: "arjun@desraag.com" },
    },
    {
      name: "Priya Nair",
      role: "Head of Education",
      bio: "Audio engineering expert and former faculty at SAE Institute. Designs our curriculum.",
      image: "/placeholder.svg?height=300&width=300",
      social: { linkedin: "#", twitter: "#", email: "priya@desraag.com" },
    },
    {
      name: "Rahul Mehta",
      role: "CTO",
      bio: "Tech entrepreneur building scalable platforms for creative industries.",
      image: "/placeholder.svg?height=300&width=300",
      social: { linkedin: "#", twitter: "#", email: "rahul@desraag.com" },
    },
    {
      name: "Kavya Reddy",
      role: "Head of Partnerships",
      bio: "Connects our graduates with industry opportunities. Former talent manager.",
      image: "/placeholder.svg?height=300&width=300",
      social: { linkedin: "#", twitter: "#", email: "kavya@desraag.com" },
    },
  ]

  const milestones = [
    {
      year: "2022",
      title: "DesRaag Founded",
      description: "Started with a vision to transform music education in India",
    },
    {
      year: "2023",
      title: "First Batch Graduated",
      description: "50 students completed our pilot program with 100% placement rate",
    },
    {
      year: "2023",
      title: "Industry Partnerships",
      description: "Partnered with major production houses and music labels",
    },
    {
      year: "2024",
      title: "500+ Students",
      description: "Reached milestone of 500 certified musicians on our platform",
    },
  ]

  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We maintain the highest standards in education and job matching",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Music is our passion, and we help others pursue theirs professionally",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building a supportive ecosystem for musicians to grow together",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "Constantly evolving our platform with latest technology and methods",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-orange-100 text-orange-800 hover:bg-orange-200">
            <Globe className="w-4 h-4 mr-2" />
            About DesRaag
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Redefining Music Careers
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            We're building India's first integrated music-tech platform that bridges the gap between musical passion and
            professional success through structured education and real opportunities.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                To empower musicians across India by providing world-class education, industry connections, and
                sustainable career opportunities in the rapidly evolving music and audio industry.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Democratize access to professional music education</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Connect talented musicians with real opportunities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Build a sustainable ecosystem for music careers</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="mb-6 opacity-90 leading-relaxed">
                  To become the go-to platform where every aspiring musician in India can transform their passion into a
                  thriving career, creating a new generation of skilled audio professionals.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">10,000+</div>
                    <div className="text-sm opacity-80">Musicians by 2025</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">50+</div>
                    <div className="text-sm opacity-80">Cities Covered</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at DesRaag.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <Card
                  key={index}
                  className="text-center border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">{value.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">From idea to India's leading music-tech platform.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></div>

              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                    <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                      <Card className="border-0 shadow-lg">
                        <CardHeader>
                          <Badge className="w-fit bg-orange-100 text-orange-800 mb-2">{milestone.year}</Badge>
                          <CardTitle className="text-xl">{milestone.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <CardDescription>{milestone.description}</CardDescription>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Timeline dot */}
                    <div className="w-4 h-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-full border-4 border-white shadow-lg z-10"></div>

                    <div className="w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Passionate professionals dedicated to transforming music education in India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="text-center border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <Badge className="bg-orange-100 text-orange-800 w-fit mx-auto">{member.role}</Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center mb-4">{member.bio}</CardDescription>
                  <div className="flex justify-center space-x-3">
                    <a href={member.social.linkedin} className="text-gray-400 hover:text-orange-600 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href={member.social.twitter} className="text-gray-400 hover:text-orange-600 transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a
                      href={`mailto:${member.social.email}`}
                      className="text-gray-400 hover:text-orange-600 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-500 to-red-500">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Join Our Mission</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Be part of the revolution that's transforming music careers across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/courses">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 text-lg px-8 py-6">
                <GraduationCap className="w-5 h-5 mr-2" />
                Start Learning
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/jobs">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-600 text-lg px-8 py-6 bg-transparent"
              >
                <Briefcase className="w-5 h-5 mr-2" />
                Explore Opportunities
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
