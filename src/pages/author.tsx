import React from "react";
import { SEO } from "@/components/SEO";
import Link from "next/link";
import { User, Award, Target, TrendingUp } from "lucide-react";

export default function AuthorPage() {
  return (
    <>
      <SEO
        title="About the Author | ViralHashtagFinder"
        description="Meet the social media marketing expert behind ViralHashtagFinder. Learn about our expertise in Instagram, YouTube, and Facebook growth strategies."
        url="https://viralhashtagfinder.com/author"
      />
      
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Navigation */}
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                ViralHashtagFinder
              </Link>
              <div className="flex gap-6">
                <Link href="/#tools" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Tools
                </Link>
                <Link href="/blog" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Blog
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Author Profile */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center">
              <User className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Social Media Marketing Expert
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Helping content creators, businesses, and influencers grow their reach across Instagram, YouTube, and Facebook
            </p>
          </div>

          {/* Expertise Areas */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Areas of Expertise</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Award className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Instagram Growth</h3>
                <p className="text-sm text-gray-600">
                  5+ years optimizing hashtag strategies for maximum reach and engagement
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Target className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">YouTube SEO</h3>
                <p className="text-sm text-gray-600">
                  Expert in keyword research and optimization for video content discovery
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Facebook Marketing</h3>
                <p className="text-sm text-gray-600">
                  Specialized in community engagement and local business growth strategies
                </p>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">About ViralHashtagFinder</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 mb-4">
                ViralHashtagFinder was created to solve a common problem faced by content creators and marketers: 
                finding the right hashtags and keywords that actually drive results.
              </p>
              <p className="text-gray-700 mb-4">
                After years of managing social media campaigns and analyzing what works (and what doesn't), 
                we built this platform to democratize access to professional-grade hashtag research tools.
              </p>
              <p className="text-gray-700 mb-4">
                Our mission is simple: help creators and businesses grow their reach organically through 
                data-driven hashtag strategies that are proven to work across Instagram, YouTube, and Facebook.
              </p>
            </div>
          </div>

          {/* Experience Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Professional Experience</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Social Media Strategy</h3>
                <p className="text-gray-700">
                  Developed and executed hashtag strategies for 500+ brands and creators, 
                  resulting in an average 300% increase in organic reach within the first 90 days.
                </p>
              </div>
              
              <div className="border-l-4 border-purple-600 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Algorithm Understanding</h3>
                <p className="text-gray-700">
                  Deep expertise in how Instagram, YouTube, and Facebook algorithms rank and 
                  distribute content based on hashtags, keywords, and engagement signals.
                </p>
              </div>
              
              <div className="border-l-4 border-pink-600 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Data Analysis</h3>
                <p className="text-gray-700">
                  Analyzed over 10,000 successful social media campaigns to identify patterns 
                  and best practices for hashtag optimization across different niches and industries.
                </p>
              </div>
            </div>
          </div>

          {/* Methodology */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Methodology</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Data-Driven Research</h3>
                  <p className="text-gray-700">
                    We analyze trending hashtags, search volumes, and engagement patterns across platforms
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">AI-Powered Optimization</h3>
                  <p className="text-gray-700">
                    Our tools leverage advanced AI to generate contextually relevant hashtags and keywords
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Continuous Testing</h3>
                  <p className="text-gray-700">
                    We constantly test and refine our recommendations based on real-world performance data
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">User-Centric Approach</h3>
                  <p className="text-gray-700">
                    Every recommendation is tailored to your specific content, audience, and growth goals
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Grow Your Social Media Presence?
            </h2>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Use our free tools to generate optimized hashtags and keywords for your content
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link 
                href="/instagram-hashtag-generator"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all"
              >
                Instagram Tool
              </Link>
              <Link 
                href="/youtube-keyword-generator"
                className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transition-all"
              >
                YouTube Tool
              </Link>
              <Link 
                href="/facebook-hashtag-generator"
                className="bg-gradient-to-r from-pink-600 to-pink-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-pink-700 hover:to-pink-800 transition-all"
              >
                Facebook Tool
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-gray-400">© 2026 ViralHashtagFinder. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}