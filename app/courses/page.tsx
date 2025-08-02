import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Clock,
  Users,
  Award,
  Play,
  Calendar,
  Video,
  BookOpen,
  Star,
  CheckCircle,
  Headphones,
  Mic,
  Volume2,
  Music,
} from "lucide-react"

export default function CoursesPage() {
  const courses = [
    {
      id: 1,
      title: "Diploma in Music Production",
      description: "Complete certification program covering all aspects of modern music production",
      duration: "12 months",
      modules: 8,
      students: 250,
      rating: 4.9,
      price: "₹49,999",
      level: "Beginner to Advanced",
      icon: Headphones,
      features: [
        "Live online classes with industry experts",
        "Hands-on projects with real-world applications",
        "Module-wise certification",
        "Portfolio development guidance",
        "Job placement assistance",
        "Access to industry-standard software",
      ],
    },
    {
      id: 2,
      title: "Audio Technology Specialization",
      description: "Advanced program focusing on audio engineering and technology",
      duration: "8 months",
      modules: 6,
      students: 180,
      rating: 4.8,
      price: "₹39,999",
      level: "Intermediate to Advanced",
      icon: Volume2,
      features: [
        "Advanced audio processing techniques",
        "Studio setup and acoustics",
        "Digital signal processing",
        "Mixing and mastering workflows",
        "Industry internship opportunities",
        "Professional certification",
      ],
    },
    {
      id: 3,
      title: "Sound Design Mastery",
      description: "Creative program for film, game, and media sound design",
      duration: "6 months",
      modules: 4,
      students: 120,
      rating: 4.7,
      price: "₹29,999",
      level: "Beginner to Intermediate",
      icon: Mic,
      features: [
        "Foley and sound effects creation",
        "Dialogue editing and ADR",
        "Ambient and atmospheric design",
        "Game audio implementation",
        "Film scoring collaboration",
        "Industry project portfolio",
      ],
    },
    {
      id: 4,
      title: "Film Scoring Fundamentals",
      description: "Comprehensive course on composing music for visual media",
      duration: "10 months",
      modules: 7,
      students: 200,
      rating: 4.9,
      price: "₹44,999",
      level: "Intermediate",
      icon: Music,
      features: [
        "Orchestration and arrangement",
        "Sync and timing techniques",
        "Genre-specific scoring approaches",
        "Collaboration with directors",
        "Music licensing and rights",
        "Professional demo reel creation",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Header */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-orange-100 text-orange-800 hover:bg-orange-200">
            <BookOpen className="w-4 h-4 mr-2" />
            The DesRaag School of Music & Audio (TDSMA)
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Professional Music Courses
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Learn from industry experts through our structured, certification-based programs designed to launch your
            music career.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 mb-1">Live Classes</div>
              <div className="text-gray-600 text-sm">Interactive Learning</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600 mb-1">Expert Faculty</div>
              <div className="text-gray-600 text-sm">Industry Professionals</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 mb-1">Certifications</div>
              <div className="text-gray-600 text-sm">Module-wise Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600 mb-1">Job Support</div>
              <div className="text-gray-600 text-sm">Placement Assistance</div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {courses.map((course) => {
              const IconComponent = course.icon
              return (
                <Card
                  key={course.id}
                  className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {course.level}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl mb-2">{course.title}</CardTitle>
                    <CardDescription className="text-base">{course.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {/* Course Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-orange-500" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <BookOpen className="w-4 h-4 text-red-500" />
                        <span>{course.modules} modules</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-orange-500" />
                        <span>{course.students} students</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span>{course.rating}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-2">
                      <h4 className="font-semibold text-gray-900">What you'll learn:</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {course.features.slice(0, 3).map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Price and CTA */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <div className="text-2xl font-bold text-gray-900">{course.price}</div>
                        <div className="text-sm text-gray-500">One-time payment</div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Video className="w-4 h-4 mr-2" />
                          Preview
                        </Button>
                        <Link href="/login">
                          <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                            <Play className="w-4 h-4 mr-2" />
                            Enroll Now
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Google Meet Integration Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">Live Interactive Classes</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join live sessions with industry experts through integrated Google Meet classes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Video className="w-8 h-8 text-white" />
                </div>
                <CardTitle>HD Video Classes</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Crystal clear video quality with screen sharing for detailed demonstrations and tutorials.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <CardTitle>Interactive Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Real-time Q&A, breakout rooms for group projects, and personalized feedback from instructors.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <CardTitle>Flexible Scheduling</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Multiple time slots available with recorded sessions for review and makeup classes.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-500 to-red-500">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Start Your Music Career Today</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join our next batch and learn from the best in the industry. Limited seats available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/login">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 text-lg px-8 py-6">
                <Award className="w-5 h-5 mr-2" />
                Enroll Now
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-600 text-lg px-8 py-6 bg-transparent"
              >
                Talk to Counselor
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
