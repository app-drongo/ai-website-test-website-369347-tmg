'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, Play, ArrowRight, Sparkles, Zap, Rocket } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);
  const [currentImageSet, setCurrentImageSet] = useState(0);

  const config = {
    title: 'Build Something Amazing',
    subtitle: 'Test Your Ideas',
    description:
      'Transform your concepts into reality with our cutting-edge platform. Simple, powerful, and designed for creators who demand excellence.',
    primaryCta: 'Get Started',
    primaryCtaHref: '#pricing',
    secondaryCta: 'Watch Demo',
    secondaryCtaHref: '#demo',
    scrollText: 'Scroll to explore',
    features: ['Lightning Fast', 'Secure & Reliable', 'Easy to Use'],
  };

  const animatedWords = ['Amazing', 'Incredible', 'Revolutionary', 'Powerful'];

  // Innovative floating image sets that rotate
  const imageSets = [
    [
      {
        src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
        alt: 'Innovation 1',
        delay: '0ms',
      },
      {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
        alt: 'Innovation 2',
        delay: '200ms',
      },
      {
        src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=300&fit=crop',
        alt: 'Innovation 3',
        delay: '400ms',
      },
    ],
    [
      {
        src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop',
        alt: 'Tech 1',
        delay: '0ms',
      },
      {
        src: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&h=300&fit=crop',
        alt: 'Tech 2',
        delay: '200ms',
      },
      {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
        alt: 'Tech 3',
        delay: '400ms',
      },
    ],
  ];

  useEffect(() => {
    setIsVisible(true);

    const wordInterval = setInterval(() => {
      setCurrentWord(prev => (prev + 1) % animatedWords.length);
    }, 2000);

    const imageInterval = setInterval(() => {
      setCurrentImageSet(prev => (prev + 1) % imageSets.length);
    }, 4000);

    return () => {
      clearInterval(wordInterval);
      clearInterval(imageInterval);
    };
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrimaryClick = () => {
    scrollToSection(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    scrollToSection(config.secondaryCtaHref);
  };

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Enhanced Background with Gradient Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,119,198,0.1),transparent_50%)]" />

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] animate-pulse" />

      {/* Floating Images - Left Side */}
      <div className="absolute left-4 sm:left-8 lg:left-16 top-1/2 -translate-y-1/2 space-y-8 hidden lg:block">
        {imageSets[currentImageSet].map((image, index) => (
          <div
            key={`left-${currentImageSet}-${index}`}
            className={`relative transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
            style={{
              transitionDelay: image.delay,
              transform: `translateY(${Math.sin((index + currentImageSet) * 0.5) * 20}px)`,
            }}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <img
                src={image.src}
                alt={image.alt}
                className="relative w-32 h-24 sm:w-40 sm:h-30 object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-300 border border-border/50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
            </div>
          </div>
        ))}
      </div>

      {/* Floating Images - Right Side */}
      <div className="absolute right-4 sm:right-8 lg:right-16 top-1/2 -translate-y-1/2 space-y-8 hidden lg:block">
        {imageSets[(currentImageSet + 1) % imageSets.length].map((image, index) => (
          <div
            key={`right-${currentImageSet}-${index}`}
            className={`relative transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
            style={{
              transitionDelay: `${parseInt(image.delay) + 300}ms`,
              transform: `translateY(${Math.sin((index + currentImageSet + 1) * 0.5) * -20}px)`,
            }}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-l from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <img
                src={image.src}
                alt={image.alt}
                className="relative w-32 h-24 sm:w-40 sm:h-30 object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-300 border border-border/50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Floating Images */}
      <div className="absolute inset-0 lg:hidden">
        <div className="absolute top-20 left-4 w-20 h-16 rounded-xl overflow-hidden opacity-30">
          <img
            src={imageSets[currentImageSet][0].src}
            alt="Mobile bg 1"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute top-32 right-4 w-24 h-18 rounded-xl overflow-hidden opacity-30">
          <img
            src={imageSets[currentImageSet][1].src}
            alt="Mobile bg 2"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-32 left-8 w-20 h-16 rounded-xl overflow-hidden opacity-30">
          <img
            src={imageSets[currentImageSet][2].src}
            alt="Mobile bg 3"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Content */}
        <div
          className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Enhanced Badge with Icon */}
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 backdrop-blur-sm hover:bg-primary/15 transition-colors duration-300">
            <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
            <span data-editable="subtitle">{config.subtitle}</span>
            <div className="ml-2 flex space-x-1">
              <div className="w-1 h-1 bg-primary rounded-full animate-bounce" />
              <div
                className="w-1 h-1 bg-primary rounded-full animate-bounce"
                style={{ animationDelay: '0.1s' }}
              />
              <div
                className="w-1 h-1 bg-primary rounded-full animate-bounce"
                style={{ animationDelay: '0.2s' }}
              />
            </div>
          </div>

          {/* Enhanced Main Title with Gradient */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              <span data-editable="title">Build Something </span>
            </span>
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent transition-all duration-500 ease-in-out">
                {animatedWords[currentWord]}
              </span>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 blur-lg opacity-30 animate-pulse" />
            </span>
          </h1>

          {/* Enhanced Description */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* Enhanced Feature Pills with Icons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {config.features.map((feature, index) => {
              const icons = [Zap, Rocket, Sparkles];
              const Icon = icons[index % icons.length];
              return (
                <div
                  key={index}
                  className={`group px-6 py-3 bg-card/80 backdrop-blur-sm border border-border rounded-full text-sm text-card-foreground transition-all duration-300 hover:bg-accent hover:border-accent-foreground/20 hover:scale-105 hover:shadow-lg ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${index * 100 + 600}ms` }}
                >
                  <div className="flex items-center space-x-2">
                    <Icon className="w-4 h-4 text-primary group-hover:animate-pulse" />
                    <span data-editable={`feature${index + 1}`}>{feature}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enhanced CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <button
              onClick={handlePrimaryClick}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
              className="group relative inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-primary/90 hover:scale-105 hover:shadow-xl hover:shadow-primary/25 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 transition-transform duration-300 group-hover:scale-105" />
              <span className="relative flex items-center">
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>

            <button
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="group relative inline-flex items-center px-8 py-4 bg-card/80 backdrop-blur-sm border border-border text-card-foreground rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-accent hover:border-accent-foreground/20 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <Play className="mr-2 w-5 h-5 transition-transform group-hover:scale-110" />
              <span data-editable="secondaryCta">{config.secondaryCta}</span>
            </button>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div
          className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '1200ms' }}
        >
          <button
            onClick={handleScrollDown}
            className="group flex flex-col items-center text-muted-foreground hover:text-foreground transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg p-3"
            aria-label="Scroll down"
          >
            <span className="text-sm mb-2 font-medium">
              <span data-editable="scrollText">{config.scrollText}</span>
            </span>
            <div className="relative">
              <ChevronDown className="w-6 h-6 animate-bounce group-hover:animate-none group-hover:translate-y-1 transition-transform" />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </button>
        </div>
      </div>

      {/* Enhanced Floating Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-xl animate-pulse" />
      <div
        className="absolute top-1/3 right-10 w-32 h-32 bg-gradient-to-l from-secondary/20 to-accent/20 rounded-full blur-xl animate-pulse"
        style={{ animationDelay: '1s' }}
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-xl animate-pulse"
        style={{ animationDelay: '2s' }}
      />

      {/* Additional Floating Orbs */}
      <div
        className="absolute top-1/2 left-1/3 w-12 h-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-lg animate-pulse"
        style={{ animationDelay: '0.5s' }}
      />
      <div
        className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-gradient-to-l from-accent/10 to-primary/10 rounded-full blur-lg animate-pulse"
        style={{ animationDelay: '1.5s' }}
      />
    </section>
  );
}
