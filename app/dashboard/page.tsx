"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import {
  User,
  BookOpen,
  Briefcase,
  Award,
  Calendar,
  Play,
  Clock,
  DollarSign,
  Video,
  Download,
  Upload,
  Settings,
  Bell,
  MessageSquare,
  FileText,
  CheckCircle,
  AlertCircle,
  Music,
  Headphones,
  Mic,
} from "lucide-react"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

  // Mock data
  const user = {
    name: "Arjun Kumar",
    email: "arjun.kumar@email.com",
    role: "Music Production Student",
    avatar: "/placeholder.svg?height=100&width=100",
    joinDate: "March 2024",
    completedModules: 3,
    totalModules: 8,
    certifications: 2,
    jobsApplied: 5,
    earnings: "₹45,000",
  }

  const currentCourses = [
    {
      id: 1,
      title: "Advanced Mixing Techniques",
      progress: 75,
      nextClass: "Tomorrow, 7:00 PM",
      instructor: "Ravi Sharma",
      module: "Module 4",
    },
    {
      id: 2,
      title: "Sound Design Fundamentals",
      progress: 45,
      nextClass: "Friday, 6:00 PM",
      instructor: "Priya Nair",
      module: "Module 2",
    },
  ]

  const recentJobs = [
    {
      id: 1,
      title: "Background Score for Short Film",
      company: "Indie Films Studio",
      status: "Applied",
      appliedDate: "2 days ago",
      budget: "₹25,000",
    },
    {
      id: 2,
      title: "Podcast Intro Music",
      company: "TechTalk Podcast",
      status: "Interview Scheduled",
      appliedDate: "1 week ago",
      budget: "₹8,000",
    },
    {
      id: 3,
      title: "Commercial Jingle",
      company: "Brand Solutions",
      status: "Rejected",
      appliedDate: "2 weeks ago",
      budget: "₹15,000",
    },
  ]

  const upcomingClasses = [
    {
      id: 1,
      title: "Live Mixing Workshop",
      date: "Today",
      time: "7:00 PM",
      instructor: "Ravi Sharma",
      meetLink: "https://meet.google.com/abc-defg-hij",
    },
    {
      id: 2,
      title: "Sound Design Q&A",
      date: "Tomorrow",
      time: "6:00 PM",
      instructor: "Priya Nair",
      meetLink: "https://meet.google.com/xyz-uvwx-yzab",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="w-16 h-16 rounded-full overflow-hidden">
              <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name.split(" ")[0]}!</h1>
              <p className="text-gray-600">
                {user.role} • Joined {user.joinDate}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" className="bg-transparent">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Course Progress</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {user.completedModules}/{user.totalModules}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
              </div>
              <Progress value={(user.completedModules / user.totalModules) * 100} className="mt-3" />
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Certifications</p>
                  <p className="text-2xl font-bold text-gray-900">{user.certifications}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Jobs Applied</p>
                  <p className="text-2xl font-bold text-gray-900">{user.jobsApplied}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Earnings</p>
                  <p className="text-2xl font-bold text-gray-900">{user.earnings}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="jobs">Job Applications</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Current Courses */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Current Courses
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {currentCourses.map((course) => (
                    <div key={course.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{course.title}</h3>
                        <Badge variant="secondary">{course.module}</Badge>
                      </div>
                      <Progress value={course.progress} className="mb-2" />
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Next class: {course.nextClass}</span>
                        <span>{course.progress}% complete</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Upcoming Classes */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Upcoming Classes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingClasses.map((class_) => (
                    <div key={class_.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{class_.title}</h3>
                        <Badge className="bg-orange-100 text-orange-800">{class_.date}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>{class_.time}</span>
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <User className="w-4 h-4" />
                            <span>{class_.instructor}</span>
                          </div>
                        </div>
                        <Button size="sm" className="bg-gradient-to-r from-orange-500 to-red-500">
                          <Video className="w-4 h-4 mr-2" />
                          Join Class
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Recent Job Applications */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Briefcase className="w-5 h-5 mr-2" />
                  Recent Job Applications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentJobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{job.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {job.company} • {job.budget}
                        </p>
                        <p className="text-xs text-gray-500">Applied {job.appliedDate}</p>
                      </div>
                      <Badge
                        className={
                          job.status === "Applied"
                            ? "bg-blue-100 text-blue-800"
                            : job.status === "Interview Scheduled"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                        }
                      >
                        {job.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>My Learning Path</CardTitle>
                    <CardDescription>Track your progress through the Diploma program</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((module) => (
                      <div key={module} className="flex items-center space-x-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            module <= user.completedModules
                              ? "bg-green-500 text-white"
                              : module === user.completedModules + 1
                                ? "bg-orange-500 text-white"
                                : "bg-gray-200 text-gray-500"
                          }`}
                        >
                          {module <= user.completedModules ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <span>{module}</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">
                            Module {module}:{" "}
                            {module === 1
                              ? "Music Theory Basics"
                              : module === 2
                                ? "Digital Audio Workstations"
                                : module === 3
                                  ? "Recording Techniques"
                                  : module === 4
                                    ? "Mixing Fundamentals"
                                    : module === 5
                                      ? "Mastering Process"
                                      : module === 6
                                        ? "Sound Design"
                                        : module === 7
                                          ? "Music Production"
                                          : "Industry Project"}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {module <= user.completedModules
                              ? "Completed"
                              : module === user.completedModules + 1
                                ? "In Progress"
                                : "Locked"}
                          </p>
                        </div>
                        {module <= user.completedModules && (
                          <Button variant="outline" size="sm" className="bg-transparent">
                            <Download className="w-4 h-4 mr-2" />
                            Certificate
                          </Button>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500">
                      <Play className="w-4 h-4 mr-2" />
                      Continue Learning
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Calendar className="w-4 h-4 mr-2" />
                      View Schedule
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Ask Instructor
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Learning Resources</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 border rounded-lg">
                      <FileText className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="font-medium text-sm">Course Materials</p>
                        <p className="text-xs text-gray-600">PDFs, Audio Files</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 border rounded-lg">
                      <Video className="w-5 h-5 text-red-500" />
                      <div>
                        <p className="font-medium text-sm">Recorded Sessions</p>
                        <p className="text-xs text-gray-600">Past Live Classes</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Jobs Tab */}
          <TabsContent value="jobs" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Job Applications</h2>
              <Link href="/jobs">
                <Button className="bg-gradient-to-r from-orange-500 to-red-500">Browse New Jobs</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Clock className="w-8 h-8 text-blue-600" />
                  </div>
                  <CardTitle>Pending</CardTitle>
                  <CardDescription>Applications under review</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
                    <p className="text-sm text-gray-600">Awaiting response</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <CardTitle>Interviews</CardTitle>
                  <CardDescription>Scheduled interviews</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">1</div>
                    <p className="text-sm text-gray-600">This week</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <AlertCircle className="w-8 h-8 text-red-600" />
                  </div>
                  <CardTitle>Rejected</CardTitle>
                  <CardDescription>Unsuccessful applications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600 mb-2">1</div>
                    <p className="text-sm text-gray-600">Learn and improve</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>All Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentJobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{job.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{job.company}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>Applied {job.appliedDate}</span>
                          <span>{job.budget}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge
                          className={
                            job.status === "Applied"
                              ? "bg-blue-100 text-blue-800"
                              : job.status === "Interview Scheduled"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                          }
                        >
                          {job.status}
                        </Badge>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Portfolio</h2>
              <Button className="bg-gradient-to-r from-orange-500 to-red-500">
                <Upload className="w-4 h-4 mr-2" />
                Upload New Work
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-4">
                    <Music className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Original Composition</CardTitle>
                  <CardDescription>Instrumental piece for short film</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>Duration: 3:45</span>
                      <span>Genre: Cinematic</span>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Play className="w-4 h-4 mr-2" />
                      Play Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center mb-4">
                    <Headphones className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Mixing Project</CardTitle>
                  <CardDescription>Professional mix for indie artist</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>Duration: 4:12</span>
                      <span>Genre: Pop</span>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Play className="w-4 h-4 mr-2" />
                      Play Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-4">
                    <Mic className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Sound Design</CardTitle>
                  <CardDescription>Ambient soundscape for game</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>Duration: 2:30</span>
                      <span>Genre: Ambient</span>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Play className="w-4 h-4 mr-2" />
                      Play Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Portfolio Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600 mb-1">12</div>
                    <div className="text-sm text-gray-600">Total Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600 mb-1">1,247</div>
                    <div className="text-sm text-gray-600">Profile Views</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600 mb-1">4.8</div>
                    <div className="text-sm text-gray-600">Average Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600 mb-1">89%</div>
                    <div className="text-sm text-gray-600">Profile Completion</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
