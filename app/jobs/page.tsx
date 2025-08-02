import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import {
  Search,
  MapPin,
  Clock,
  DollarSign,
  Briefcase,
  Filter,
  Building,
  Users,
  Mic,
  Volume2,
  Film,
  Gamepad2,
  Radio,
  Tv,
} from "lucide-react"

export default function JobsPage() {
  const jobs = [
    {
      id: 1,
      title: "Music Producer for Bollywood Film",
      company: "Dharma Productions",
      location: "Mumbai, Maharashtra",
      type: "Project-based",
      budget: "₹2,50,000 - ₹5,00,000",
      duration: "3 months",
      posted: "2 days ago",
      category: "Film Scoring",
      icon: Film,
      skills: ["Logic Pro X", "Orchestration", "Hindi Music", "Background Score"],
      description:
        "Looking for an experienced music producer to create background score and songs for upcoming romantic drama.",
      urgent: true,
    },
    {
      id: 2,
      title: "Sound Designer for Mobile Game",
      company: "GameStorm Studios",
      location: "Bangalore, Karnataka",
      type: "Full-time",
      budget: "₹8,00,000 - ₹12,00,000/year",
      duration: "Permanent",
      posted: "1 week ago",
      category: "Sound Design",
      icon: Gamepad2,
      skills: ["Wwise", "Unity", "FMOD", "Game Audio"],
      description: "Join our team to create immersive audio experiences for our upcoming mobile RPG game.",
      urgent: false,
    },
    {
      id: 3,
      title: "Mixing & Mastering Engineer",
      company: "Sonic Wave Studios",
      location: "Delhi, NCR",
      type: "Freelance",
      budget: "₹15,000 - ₹25,000/song",
      duration: "Per project",
      posted: "3 days ago",
      category: "Audio Engineering",
      icon: Volume2,
      skills: ["Pro Tools", "Mixing", "Mastering", "Audio Restoration"],
      description: "Seeking skilled mixing and mastering engineer for independent artists and record labels.",
      urgent: false,
    },
    {
      id: 4,
      title: "Podcast Audio Editor",
      company: "Storytel India",
      location: "Remote",
      type: "Part-time",
      budget: "₹30,000 - ₹50,000/month",
      duration: "6 months",
      posted: "5 days ago",
      category: "Audio Editing",
      icon: Radio,
      skills: ["Audacity", "Adobe Audition", "Noise Reduction", "Voice Enhancement"],
      description: "Edit and enhance audio quality for our growing podcast library across multiple languages.",
      urgent: false,
    },
    {
      id: 5,
      title: "Jingle Composer for TV Commercial",
      company: "Ogilvy & Mather",
      location: "Mumbai, Maharashtra",
      type: "Project-based",
      budget: "₹75,000 - ₹1,50,000",
      duration: "1 month",
      posted: "1 day ago",
      category: "Commercial Music",
      icon: Tv,
      skills: ["Cubase", "Commercial Music", "Brand Identity", "Quick Turnaround"],
      description: "Create catchy jingles and background music for major brand television commercials.",
      urgent: true,
    },
    {
      id: 6,
      title: "Live Sound Engineer",
      company: "Sunburn Festival",
      location: "Goa",
      type: "Event-based",
      budget: "₹1,00,000 - ₹2,00,000",
      duration: "1 week",
      posted: "4 days ago",
      category: "Live Sound",
      icon: Mic,
      skills: ["Live Mixing", "PA Systems", "Monitor Engineering", "Troubleshooting"],
      description: "Manage live sound for multiple stages during our annual electronic music festival.",
      urgent: false,
    },
  ]

  const categories = [
    { name: "All Jobs", count: 156, active: true },
    { name: "Film Scoring", count: 23, active: false },
    { name: "Sound Design", count: 34, active: false },
    { name: "Audio Engineering", count: 45, active: false },
    { name: "Music Production", count: 28, active: false },
    { name: "Live Sound", count: 26, active: false },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Header */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Music Job Marketplace
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Connect with verified clients and find your next music project. From film scoring to live events.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search for music jobs, skills, or companies..."
                  className="pl-10 py-6 text-lg border-gray-200 focus:border-orange-500"
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Location"
                  className="pl-10 py-6 text-lg border-gray-200 focus:border-orange-500 md:w-48"
                />
              </div>
              <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 py-6 px-8 text-lg">
                <Search className="w-5 h-5 mr-2" />
                Search Jobs
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 mb-1">156</div>
              <div className="text-gray-600 text-sm">Active Jobs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600 mb-1">89</div>
              <div className="text-gray-600 text-sm">Verified Clients</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 mb-1">₹45L</div>
              <div className="text-gray-600 text-sm">Avg. Annual Earnings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600 mb-1">24h</div>
              <div className="text-gray-600 text-sm">Avg. Response Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <Card className="border-0 shadow-lg sticky top-24">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Filter className="w-5 h-5 mr-2" />
                    Filter Jobs
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Categories */}
                  <div>
                    <h3 className="font-semibold mb-3">Categories</h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <div
                          key={category.name}
                          className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                            category.active ? "bg-orange-100 text-orange-700" : "hover:bg-gray-100"
                          }`}
                        >
                          <span className="text-sm">{category.name}</span>
                          <Badge variant="secondary" className="text-xs">
                            {category.count}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Job Type */}
                  <div>
                    <h3 className="font-semibold mb-3">Job Type</h3>
                    <div className="space-y-2">
                      {["Full-time", "Part-time", "Freelance", "Project-based", "Event-based"].map((type) => (
                        <label key={type} className="flex items-center space-x-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-gray-300" />
                          <span className="text-sm">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Budget Range */}
                  <div>
                    <h3 className="font-semibold mb-3">Budget Range</h3>
                    <div className="space-y-2">
                      {["Under ₹50K", "₹50K - ₹1L", "₹1L - ₹5L", "₹5L - ₹10L", "Above ₹10L"].map((range) => (
                        <label key={range} className="flex items-center space-x-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-gray-300" />
                          <span className="text-sm">{range}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Jobs List */}
            <div className="lg:w-3/4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Available Opportunities</h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Sort by:</span>
                  <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                    <option>Most Recent</option>
                    <option>Highest Budget</option>
                    <option>Deadline</option>
                    <option>Location</option>
                  </select>
                </div>
              </div>

              <div className="space-y-6">
                {jobs.map((job) => {
                  const IconComponent = job.icon
                  return (
                    <Card
                      key={job.id}
                      className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                              <IconComponent className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <CardTitle className="text-xl">{job.title}</CardTitle>
                                {job.urgent && <Badge className="bg-red-100 text-red-800 text-xs">Urgent</Badge>}
                              </div>
                              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                                <div className="flex items-center space-x-1">
                                  <Building className="w-4 h-4" />
                                  <span>{job.company}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <MapPin className="w-4 h-4" />
                                  <span>{job.location}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{job.posted}</span>
                                </div>
                              </div>
                              <CardDescription className="text-base">{job.description}</CardDescription>
                            </div>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        {/* Job Details */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <DollarSign className="w-4 h-4 text-green-500" />
                            <span className="font-medium">{job.budget}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Briefcase className="w-4 h-4 text-orange-500" />
                            <span>{job.type}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4 text-red-500" />
                            <span>{job.duration}</span>
                          </div>
                        </div>

                        {/* Skills */}
                        <div>
                          <div className="flex flex-wrap gap-2">
                            {job.skills.map((skill, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between pt-4 border-t">
                          <Badge className="bg-orange-100 text-orange-800">{job.category}</Badge>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Save Job
                            </Button>
                            <Link href="/login">
                              <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                                Apply Now
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Load More */}
              <div className="text-center mt-8">
                <Button variant="outline" size="lg" className="bg-transparent">
                  Load More Jobs
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-500 to-red-500">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to Find Your Next Project?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join our community of verified musicians and start earning from your passion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/login">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 text-lg px-8 py-6">
                <Users className="w-5 h-5 mr-2" />
                Join as Musician
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-600 text-lg px-8 py-6 bg-transparent"
              >
                <Briefcase className="w-5 h-5 mr-2" />
                Post a Job
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
