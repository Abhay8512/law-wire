"use client"

import Image from "next/image"
import Link from "next/link"
import {
  Search,
  Zap,
  TrendingUp,
  Clock,
  Users,
  BookOpen,
  Scale,
  Menu,
  X,
  ChevronRight,
  Star,
  Award,
  Gavel,
  FileText,
  Video,
  Briefcase,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { InfiniteScrollMarquee } from "@/components/infinite-scroll-marquee"
import { NewsletterSubscription } from "@/components/newsletter-subscription"
// import { VideoSection } from "@/components/video-section"
// import { VideoWidget } from "@/components/video-widget"
import { useState, useEffect } from "react"

export default function LawWireHomePage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navigationItems = [
    { label: "BLOGS", icon: BookOpen, href: "/" },
    { label: "CASE ANALYSIS", icon: TrendingUp, href: "/latest" },
    { label: "BARE ACTS", icon: Scale, href: "/supreme-court" },
    { label: "LEGAL NEWS", icon: Scale, href: "/high-courts" },
    { label: "SUPREME COURT", icon: Zap, href: "/breaking" },
    { label: "HIGH COURT", icon: Users, href: "/analysis" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3 group">
              <div className="relative">
                <Image
                  src="/lawwire-logo.png"
                  alt="LawWire Logo"
                  width={48}
                  height={48}
                  className="w-10 h-10 md:w-12 md:h-12 transform group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div>
                <h1 className="text-xl md:text-3xl font-bold text-[#ff9295]">Law Wire</h1>
                <p className="text-xs text-slate-600 tracking-wider font-medium hidden sm:block">
                  FOR THE PEOPLE
                </p>
              </div>
            </div>

            {/* Desktop Search */}
            <div className="hidden lg:flex items-center space-x-2">
              <div className="relative group">
                <Input
                  type="search"
                  placeholder="Search legal updates..."
                  className="w-80 pl-10 pr-4 py-2 border-2 border-pink-200 focus:border-[#ff9295] rounded-xl transition-all duration-300 group-hover:shadow-md"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              </div>
              <Button className="bg-[#ff9295] hover:bg-[#ff7a7e] text-white rounded-xl px-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Search
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-[#ff9295] hover:bg-pink-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Mobile Search */}
          <div className="lg:hidden mt-4">
            <div className="relative">
              <Input
                type="search"
                placeholder="Search legal updates..."
                className="w-full pl-10 pr-4 py-2 border-2 border-pink-200 focus:border-[#ff9295] rounded-xl"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-gradient-to-r from-black via-zinc-900 to-black text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 py-4 overflow-x-auto">
            {navigationItems.map((item, index) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center space-x-2 hover:text-[#ff9295] font-medium whitespace-nowrap transition-all duration-300 transform hover:scale-105 hover:bg-white/10 px-3 py-2 rounded-lg group"
                >
                  <Icon className="w-4 h-4 group-hover:animate-pulse" />
                  <span className="text-sm xl:text-base">{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden py-4">
              <div className="grid grid-cols-2 gap-2">
                {navigationItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center space-x-2 hover:text-[#ff9295] font-medium text-sm py-3 px-3 rounded-lg hover:bg-white/10 transition-all duration-300"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Stats */}


      {/* Trending Topics Bar */}
      <div className="bg-white border-b py-3 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center space-x-4 overflow-hidden">
            <div className="flex items-center space-x-2 flex-shrink-0">
              <TrendingUp className="w-4 h-4 text-[#ff9295]" />
              <span className="font-semibold text-slate-800 text-sm">Trending:</span>
            </div>
            <div className="flex-1 min-w-0">
              <InfiniteScrollMarquee
                items={[
                  "Supreme Court Verdict on Article 370",
                  "New Criminal Laws Implementation",
                  "Digital India Act 2024",
                  "Environmental Law Updates",
                  "Corporate Governance Rules",
                ]}
                speed={30}
                className="py-1"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Latest Updates - Left Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-1 h-6 md:h-8 bg-gradient-to-b from-[#ff9295] to-[#ffb3b6] rounded-full"></div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-800">Latest Updates</h2>
                <Badge className="bg-red-500 text-white animate-pulse text-xs">LIVE</Badge>
              </div>
              <Button
                variant="outline"
                className="rounded-xl hover:bg-pink-50 transition-colors text-sm border-[#ff9295] text-[#ff9295] hover:text-[#ff7a7e] bg-transparent"
              >
                View All
              </Button>
            </div>

            {/* Featured Article */}
            <article className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6 md:mb-8 group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <Image
                  src="/500x300_1131814-madhya-pradesh-high-court-gwalior-bench.webp"
                  alt="Madhya Pradesh High Court Gwalior Bench building"
                  width={800}
                  height={400}
                  className="w-full h-48 md:h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute top-4 md:top-6 right-4 md:right-6">
                  <Badge className="bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] text-white shadow-lg text-xs">
                    Karnataka High Court
                  </Badge>
                </div>
                <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6">
                  <div className="flex items-center space-x-2 text-white/80 text-xs md:text-sm mb-2">
                    <Clock className="w-3 h-3 md:w-4 md:h-4" />
                    <span>2 hours ago</span>
                    <span>•</span>
                    <span>5 min read</span>
                  </div>
                </div>
              </div>

              <div className="p-4 md:p-8">
                <h1 className="text-xl md:text-3xl font-bold text-slate-800 mb-3 md:mb-4 leading-tight group-hover:text-[#ff9295] transition-colors duration-300">
                  Karnataka High Court Questions State Govt Over Placing Report On Bengaluru Stampede In 'Sealed Cover'
                </h1>

                <div className="flex items-center space-x-2 md:space-x-4 text-xs md:text-sm text-slate-600 mb-4 md:mb-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">LW</span>
                    </div>
                    <span className="font-medium">Law Wire News Desk</span>
                  </div>
                  <span className="hidden md:inline">•</span>
                  <span className="hidden md:inline">17 Jun 2025 12:30 PM</span>
                </div>

                <p className="text-slate-700 leading-relaxed text-sm md:text-lg mb-4 md:mb-6">
                  The Karnataka High Court has questioned the State Government for insisting on keeping its status
                  report on the Bengaluru stampede in a sealed cover, emphasizing transparency in judicial proceedings
                  and public accountability in this landmark case.
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
                  <div className="flex items-center space-x-2 md:space-x-4">
                    <Button className="bg-[#ff9295] hover:bg-[#ff7a7e] text-white rounded-xl text-sm">
                      Read Full Story
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-xl text-sm border-[#ff9295] text-[#ff9295] hover:bg-pink-50 bg-transparent"
                    >
                      Share
                    </Button>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-500">
                    <Users className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="text-xs md:text-sm">1.2K views</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Additional Articles */}
            <div className="space-y-4 md:space-y-6">
              {[
                {
                  title: "Supreme Court Clarifies Scope Of Section 138 NI Act In Cheque Bounce Cases",
                  excerpt:
                    "The Supreme Court has provided important clarifications regarding the application of Section 138 of the Negotiable Instruments Act in a landmark judgment that will affect thousands of pending cases across the country...",
                  author: "Legal Correspondent",
                  time: "4 hours ago",
                  views: "856",
                  category: "Supreme Court",
                  image: "/500x300_562461-know-the-law-sc.webp",
                },
                {
                  title: "Delhi High Court Grants Interim Relief In Patent Infringement Case",
                  excerpt:
                    "The Delhi High Court has granted interim relief in a significant patent infringement case involving pharmaceutical companies, setting new precedents for intellectual property disputes in the healthcare sector...",
                  author: "IP Law Expert",
                  time: "6 hours ago",
                  views: "642",
                  category: "High Court",
                  image: "/500x300_1313365-ncpcr.webp",
                },
                {
                  title: "Bombay High Court Upholds Environmental Clearance For Metro Project",
                  excerpt:
                    "In a significant ruling, the Bombay High Court has upheld the environmental clearance granted for the Mumbai Metro Phase III project, dismissing petitions filed by environmental activists...",
                  author: "Environmental Law Reporter",
                  time: "8 hours ago",
                  views: "523",
                  category: "High Court",
                  image: "/500x300_610847-gratuity.webp",
                },
                {
                  title: "Supreme Court Issues Notice On Plea Challenging New IT Rules",
                  excerpt:
                    "The Supreme Court has issued notice to the Centre on a petition challenging the new Information Technology Rules, particularly provisions related to social media intermediaries...",
                  author: "Tech Law Analyst",
                  time: "12 hours ago",
                  views: "789",
                  category: "Supreme Court",
                  image: "/500x300_617189-dewan-housing-finance-ltd.webp",
                },
              ].map((article, index) => (
                <article
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-4 md:p-6 group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
                    <Image
                      src={article.image}
                      alt={article.title}
                      width={180}
                      height={120}
                      className="w-full md:w-48 h-32 object-cover rounded-xl flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <Badge variant="secondary" className="bg-pink-100 text-[#ff9295] text-xs">
                          {article.category}
                        </Badge>
                        <span className="text-xs text-slate-500">{article.time}</span>
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2 md:mb-3 group-hover:text-[#ff9295] transition-colors duration-300 leading-tight">
                        {article.title}
                      </h3>
                      <p className="text-slate-600 text-sm mb-3 md:mb-4 leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
                        <div className="flex items-center space-x-2 text-xs md:text-sm text-slate-500">
                          <span>{article.author}</span>
                          <span>•</span>
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{article.views} views</span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#ff9295] hover:bg-pink-50 rounded-lg text-sm"
                        >
                          Read More →
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Expert Opinions Section */}
            <div className="mt-8 md:mt-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-1 h-6 md:h-8 bg-gradient-to-b from-[#ff9295] to-[#ff7b7f] rounded-full"></div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-800">Expert Opinions</h2>
                <Award className="w-5 h-5 text-[#ff9295]" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {[
                  {
                    title: "The Future of Digital Courts in India",
                    author: "Justice (Retd.) Rajesh Kumar",
                    excerpt:
                      "Digital transformation in judiciary is not just about technology adoption, but about reimagining access to justice...",
                    readTime: "8 min read",
                    category: "Opinion",
                  },
                  {
                    title: "Environmental Law: Balancing Development and Conservation",
                    author: "Dr. Priya Sharma, Environmental Lawyer",
                    excerpt:
                      "Recent Supreme Court judgments reflect a nuanced approach to environmental protection while considering economic needs...",
                    readTime: "6 min read",
                    category: "Analysis",
                  },
                ].map((opinion, index) => (
                  <article
                    key={index}
                    className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 group hover:shadow-lg transition-all duration-300"
                  >
                    <Badge className="bg-pink-100 text-[#ff9295] mb-3 text-xs">{opinion.category}</Badge>
                    <h3 className="font-bold text-slate-800 mb-3 group-hover:text-[#ff9295] transition-colors duration-300">
                      {opinion.title}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">{opinion.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] rounded-full flex items-center justify-center">
                          <Star className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800 text-sm">{opinion.author}</p>
                          <p className="text-xs text-slate-500">{opinion.readTime}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#ff9295] transition-colors duration-300" />
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Video Section */}
            {/* <VideoSection className="mt-12 md:mt-16" /> */}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Trending Now */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-1 h-6 md:h-8 bg-gradient-to-b from-[#ff9295] to-[#ffb3b6] rounded-full"></div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-800">Around The Court</h2>
                <TrendingUp className="w-5 h-5 text-[#ff9295] animate-bounce" />
              </div>

              <div className="space-y-4">
                {/* Featured Story */}
                <article className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative">
                    <Image
                      src="/500x300_1706303-job-updates.webp"
                      alt="Legal job updates and career opportunities"
                      width={400}
                      height={200}
                      className="w-full h-32 md:h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <Badge className="absolute top-4 left-4 bg-[#ff9295] text-white text-xs">
                      BREAKING
                    </Badge>
                  </div>
                  <div className="p-4 md:p-5">
                    <h3 className="font-bold text-slate-800 mb-3 leading-tight group-hover:text-[#ff9295] transition-colors duration-300 text-sm md:text-base">
                      Kerala High Court Passes Unusual Order Recommending Promotion For Assistant Registrar
                    </h3>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>2 hours ago</span>
                      <div className="flex items-center space-x-1">
                        <Users className="w-3 h-3" />
                        <span>2.1K</span>
                      </div>
                    </div>
                  </div>
                </article>

                {/* Compact Stories */}
                {[
                  {
                    title: "Supreme Court Refuses To Entertain Pakistani Christian's Plea Seeking Asylum",
                    time: "5 hours ago",
                    views: "1.8K",
                  },
                  {
                    title: "Supreme Court: High Court In A Petition U/S 482 CrPC Can't Examine Evidence",
                    time: "1 day ago",
                    views: "1.5K",
                  },
                  {
                    title: '"Arrest Was Mechanical": Calcutta High Court Observes While Granting Bail',
                    time: "2 days ago",
                    views: "1.2K",
                  },
                  {
                    title: "High Court Can't Exercise Suo Motu Revision In Appeal Filed By Accused",
                    time: "3 days ago",
                    views: "980",
                  },
                  {
                    title: "Madras High Court Directs State To Frame Policy On Street Vendors",
                    time: "4 days ago",
                    views: "756",
                  },
                ].map((story, index) => (
                  <article
                    key={index}
                    className="bg-white rounded-xl shadow-md p-4 group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="flex space-x-3 md:space-x-4">
                      <div className="w-12 h-10 md:w-16 md:h-12 bg-gradient-to-br from-pink-100 to-rose-100 rounded-lg flex-shrink-0 flex items-center justify-center group-hover:from-pink-200 group-hover:to-rose-200 transition-colors duration-300">
                        <Scale className="w-4 h-4 md:w-6 md:h-6 text-[#ff9295] group-hover:text-[#ff7a7e]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-800 text-sm mb-2 leading-tight group-hover:text-[#ff9295] transition-colors duration-300">
                          {story.title}
                        </h3>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>{story.time}</span>
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{story.views}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Recent Judgments */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-1 h-6 md:h-8 bg-gradient-to-b from-[#ff9295] to-[#ff7b7f] rounded-full"></div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-800">Blogs</h2>
                <Gavel className="w-5 h-5 text-[#ff9295]" />
              </div>

              <div className="space-y-4">
                {[
                  {
                    case: "State of Maharashtra v. Rajesh Kumar",
                    court: "Supreme Court",
                    date: "June 15, 2025",
                    category: "Criminal Law",
                  },
                  {
                    case: "Tech Corp Ltd. v. Innovation Inc.",
                    court: "Delhi High Court",
                    date: "June 14, 2025",
                    category: "IP Law",
                  },
                  {
                    case: "Environmental Foundation v. State",
                    court: "NGT",
                    date: "June 13, 2025",
                    category: "Environmental",
                  },
                ].map((judgment, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-slate-800 text-sm leading-tight">{judgment.case}</h4>
                      <Badge variant="outline" className="text-xs border-[#ff9295] text-[#ff9295]">
                        {judgment.category}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{judgment.court}</span>
                      <span>{judgment.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Videos Widget */}
            {/* <VideoWidget title="Legal Video Updates" /> */}

            {/* Enhanced Newsletter Signup */}
            <NewsletterSubscription />

            {/* Quick Links */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-slate-800 mb-4">Quick Access</h3>
              <div className="space-y-3">
                {[
                  { label: "Case Status", icon: Search },
                  { label: "Court Locator", icon: Scale },
                  { label: "Legal Forms", icon: FileText },
                  { label: "Lawyer Directory", icon: Users },
                ].map((link, index) => {
                  const Icon = link.icon
                  return (
                    <Link
                      key={index}
                      href="#"
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-pink-50 transition-colors duration-300 group"
                    >
                      <Icon className="w-5 h-5 text-[#ff9295] group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-slate-700 group-hover:text-[#ff9295] transition-colors duration-300">
                        {link.label}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400 ml-auto group-hover:text-[#ff9295] transition-colors duration-300" />
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] text-white py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { label: "Daily Readers", value: "50K+", icon: Users },
              { label: "Cases Covered", value: "10K+", icon: Scale },
              { label: "Expert Analysis", value: "500+", icon: BookOpen },
              { label: "Breaking Updates", value: "24/7", icon: Zap },
            ].map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="text-center group cursor-pointer">
                  <div className="flex items-center justify-center mb-2">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 mr-2 group-hover:animate-bounce" />
                    <span className="text-xl md:text-2xl font-bold">{stat.value}</span>
                  </div>
                  <p className="text-pink-100 text-xs md:text-sm">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="bg-gradient-to-r from-black via-zinc-900 to-black text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Image
                  src="/lawwire-logo.png"
                  alt="LawWire Logo"
                  width={48}
                  height={48}
                  className="w-10 h-10 md:w-12 md:h-12"
                />
                <div>
                  <h3 className="text-lg md:text-xl font-bold">Law Wire</h3>
                  <p className="text-xs text-gray-300">FOR THE PEOPLE</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed text-sm">
                Your premier destination for legal news, court updates, and judicial insights across India. Powered by
                cutting-edge technology and expert analysis.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {["About Us", "Contact", "Privacy Policy", "Terms of Service", "Careers"].map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center space-x-2 group text-sm"
                    >
                      <span className="w-1 h-1 bg-[#ff9295] rounded-full group-hover:w-2 transition-all duration-300"></span>
                      <span>{link}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Categories</h4>
              <ul className="space-y-3">
                {["Supreme Court", "High Courts", "Legal Analysis", "Breaking News", "Expert Opinions"].map(
                  (category) => (
                    <li key={category}>
                      <Link
                        href="#"
                        className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center space-x-2 group text-sm"
                      >
                        <span className="w-1 h-1 bg-[#ff9295] rounded-full group-hover:w-2 transition-all duration-300"></span>
                        <span>{category}</span>
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Connect With Us</h4>
              <p className="text-gray-300 mb-4 text-sm">
                Join our community of legal professionals and stay ahead of the curve.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Twitter", "LinkedIn", "YouTube"].map((social) => (
                  <Button
                    key={social}
                    size="sm"
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-[#ff9295] hover:border-[#ff9295] hover:text-white rounded-lg transition-all duration-300 text-xs bg-transparent"
                  >
                    {social}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 md:mt-12 pt-6 md:pt-8 text-center">
            <p className="text-gray-300 text-sm">
              © 2025 Law Wire. All rights reserved. | Revolutionizing legal journalism with innovation and integrity.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
