import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function Learn() {
  const courses = [
    {
      id: 1,
      title: "What is Bitcoin?",
      description: "Learn the basics of Bitcoin and how it works",
      reward: "$3",
      duration: "5 min",
      icon: "₿"
    },
    {
      id: 2,
      title: "What is Ethereum?",
      description: "Discover Ethereum and smart contracts",
      reward: "$3",
      duration: "5 min",
      icon: "Ξ"
    },
    {
      id: 3,
      title: "Crypto Security",
      description: "Learn how to keep your crypto safe",
      reward: "$2",
      duration: "7 min",
      icon: "🔐"
    },
    {
      id: 4,
      title: "DeFi Basics",
      description: "Introduction to decentralized finance",
      reward: "$3",
      duration: "8 min",
      icon: "💰"
    },
    {
      id: 5,
      title: "NFTs Explained",
      description: "Understanding non-fungible tokens",
      reward: "$2",
      duration: "6 min",
      icon: "🎨"
    },
    {
      id: 6,
      title: "Blockchain Technology",
      description: "How blockchain works under the hood",
      reward: "$3",
      duration: "10 min",
      icon: "⛓️"
    }
  ];

  const articles = [
    {
      title: "Getting started with crypto",
      category: "Basics",
      readTime: "3 min read",
      image: "bg-linear-to-br from-blue-500 to-purple-600"
    },
    {
      title: "How to buy your first Bitcoin",
      category: "Tutorial",
      readTime: "5 min read",
      image: "bg-linear-to-br from-orange-400 to-red-500"
    },
    {
      title: "Market analysis for beginners",
      category: "Trading",
      readTime: "7 min read",
      image: "bg-linear-to-br from-green-400 to-teal-500"
    },
    {
      title: "Top 10 cryptocurrencies to watch",
      category: "Market",
      readTime: "6 min read",
      image: "bg-linear-to-br from-blue-400 to-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden text-white bg-linear-to-r from-slate-900 to-slate-700">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 rounded-full w-96 h-96 bg-white/5"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 -translate-x-1/2 translate-y-1/2 rounded-full bg-black/10"></div>
        
        <div className="relative px-4 mx-auto max-w-7xl lg:px-6">
          <div className="max-w-3xl">
            <h1 className="mb-6 text-4xl font-bold md:text-5xl">
              Learn and earn crypto
            </h1>
            <p className="mb-8 text-xl text-gray-200">
              Learn about cryptocurrency and earn rewards. Complete educational tasks and get free crypto sent to your account.
            </p>
            <div className="flex items-center gap-2 text-gray-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">Over $5 million in rewards already claimed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Earn Crypto Section */}
      <section className="relative py-16 -mt-8">
        <div className="px-4 mx-auto max-w-7xl lg:px-6">
          <div className="p-8 bg-white shadow-lg rounded-2xl">
            <div className="mb-8">
              <h2 className="mb-3 text-3xl font-bold text-gray-900">Start earning crypto today</h2>
              <p className="text-lg text-gray-600">
                Watch lessons, take quizzes, and earn crypto. All lessons are free!
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <div 
                  key={course.id} 
                  className="p-6 transition-all duration-300 border border-gray-100 group rounded-xl hover:border-gray-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center justify-center w-12 h-12 text-2xl text-gray-700 bg-gray-100 border border-gray-200 rounded-full shadow-xs">
                      <span className="grayscale">{course.icon}</span>
                    </div>
                    <span className="px-3 py-1 text-sm font-semibold text-gray-700 bg-gray-100 rounded-full">
                      Earn {course.reward}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">{course.title}</h3>
                  <p className="mb-4 text-sm text-gray-600">{course.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-sm text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </span>
                    <Link
                      to="/signin"
                      className="inline-flex items-center justify-center px-3 py-1.5 text-sm font-medium text-white transition-colors bg-gray-900 rounded-lg hover:bg-black focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                    >
                      Start lesson
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-white">
        <div className="px-4 mx-auto max-w-7xl lg:px-6">
          <h2 className="mb-4 text-3xl font-bold text-center text-gray-900">How it works</h2>
          <p className="max-w-2xl mx-auto mb-12 text-center text-gray-600">
            Earn crypto while learning about the blockchain ecosystem
          </p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center group">
              <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 transition-transform bg-gray-100 border border-gray-200 rounded-2xl group-hover:scale-110">
                <svg className="w-10 h-10 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">1. Watch lessons</h3>
              <p className="text-gray-600">Watch short video lessons about different cryptocurrencies and blockchain technology</p>
            </div>
            <div className="text-center group">
              <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 transition-transform bg-gray-100 border border-gray-200 rounded-2xl group-hover:scale-110">
                <svg className="w-10 h-10 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">2. Complete quizzes</h3>
              <p className="text-gray-600">Answer simple questions to test your knowledge and earn rewards</p>
            </div>
            <div className="text-center group">
              <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 transition-transform bg-gray-100 border border-gray-200 rounded-2xl group-hover:scale-110">
                <svg className="w-10 h-10 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">3. Earn rewards</h3>
              <p className="text-gray-600">Get crypto directly deposited into your wallet instantly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-16 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl lg:px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Latest articles</h2>
            <Link to="/" className="text-[#2563eb] font-semibold hover:underline flex items-center gap-1">
              View all 
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {articles.map((article, index) => (
              <div 
                key={index} 
                className="overflow-hidden transition-all duration-300 bg-white shadow-sm cursor-pointer rounded-xl hover:shadow-xl hover:-translate-y-1 group"
              >
                <div className={`${article.image} h-40 flex items-center justify-center`}>
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full">
                    {article.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#2563eb] transition-colors">{article.title}</h3>
                  <div className="flex items-center text-sm text-gray-500">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {article.readTime}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-[#2563eb] to-[#7C3AED] text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute w-64 h-64 -translate-y-1/2 rounded-full top-1/2 left-1/4 bg-white/10"></div>
          <div className="absolute bottom-0 w-48 h-48 rounded-full right-1/4 bg-white/5"></div>
        </div>
        
        <div className="relative max-w-4xl px-4 mx-auto text-center lg:px-6">
          <h2 className="mb-4 text-4xl font-bold">Ready to start learning?</h2>
          <p className="max-w-2xl mx-auto mb-8 text-xl text-blue-100">
            Create an account to start earning crypto rewards today. It's free and only takes a minute.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link 
              to="/signup"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-blue-600 transition-colors bg-white rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 w-full sm:w-auto"
            >
              Get started
            </Link>
            <Link 
              to="/explore"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-colors border-2 border-white rounded-xl hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 w-full sm:w-auto"
            >
              Browse cryptocurrencies
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Learn;
