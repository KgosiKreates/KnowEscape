'use client'

import Image from 'next/image';
import Hypermenu from '@/components/Hypermenu';
import LandingFAQ from '@/components/LandingFAQ';
import ContactSection from '@/components/ContactSection';
import OnboardingHero from '@/components/OnboardingHero'

import Accreditations from '@/components/Accreditations';
import { BlurFade } from "@/components/ui/blur-fade"
import { TextAnimate } from "@/components/ui/text-animate"

import BBBEESection from '@/components/BBBEE-Landing';
import SkillsDevelopmentSection from '@/components/SkillsDevelopment-Section';
import '../styles/landing.css'
import { useEffect } from 'react';

export default function Landing() {

	useEffect(() => {
		const heartbeat = async () => {
			try {
				const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/heartbeat/`,
					{
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

				console.log("database heartbeat test: ", res.status)
			} catch (error) {
				console.log(error)
			}
		}

		heartbeat()
	}, [])

	return (
		<>
			<header id="landing">

				<div className="content">
					<TextAnimate
						animation="blurInUp"
						by="word"
						as="h1"
						// Target the last animated word element using Tailwind's [&_*:last-child] modifier
						className="site-heading"
						>
						Development Through Empowerment
					</TextAnimate>
					<div className="description">
						<TextAnimate
							delay={.5}
							animation="blurInUp"
							by="word"
							as="p"
							// Target the last animated word element using Tailwind's [&_*:last-child] modifier
							className="site-body"
							>
							Business is built on the right strategy, the right compliance, and the right opportunities. 
							Through Skills Development training and Enterprise & Supplier Development solutions,
						</TextAnimate>
						<TextAnimate
							delay={.5}
							animation="blurInUp"
							by="word"
							as="p"
							// Target the last animated word element using Tailwind's [&_*:last-child] modifier
							className="site-body span"
							>
							we help you put all three in place.
						</TextAnimate>
					</div>
					<BlurFade className="actions" inView inViewMargin='0px' direction='up'>
						{/* Application intake is not ready yet.
						<Link href='/' className="site-btn primary">
							Apply
						</Link>
						*/}
						<a
							className="site-btn primary site-btn--conversation"
							href="https://cal.com/knowescape/30min"
							target="_blank"
							rel="noopener noreferrer"
						>
							Talk to our team
						</a>
					</BlurFade>
				</div>
				<div className="header-backdrop">
					{/* <Image
						alt='Knowescape Consulting'
						src='/logo-textless.png'
						fill
						priority
					/> */}
					<svg id='landing-backdrop' viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg">
						<g clip-path="url(#clip0_448_163)">
						<rect width="1600" height="900" fill="#141414"/>
						<rect width="100" height="900" fill="url(#paint0_linear_448_163)"/>
						<rect x="100" y="75" width="100" height="825" fill="url(#paint1_linear_448_163)"/>
						<rect x="200" y="150" width="100" height="750" fill="url(#paint2_linear_448_163)"/>
						<rect x="300" y="225" width="100" height="675" fill="url(#paint3_linear_448_163)"/>
						<rect x="400" y="300" width="100" height="600" fill="url(#paint4_linear_448_163)"/>
						<rect x="500" y="375" width="100" height="525" fill="url(#paint5_linear_448_163)"/>
						<rect x="600" y="450" width="100" height="450" fill="url(#paint6_linear_448_163)"/>
						<rect x="700" y="525" width="100" height="375" fill="url(#paint7_linear_448_163)"/>
						<rect x="800" y="525" width="100" height="375" fill="url(#paint8_linear_448_163)"/>
						<rect x="900" y="450" width="100" height="450" fill="url(#paint9_linear_448_163)"/>
						<rect x="1000" y="375" width="100" height="525" fill="url(#paint10_linear_448_163)"/>
						<rect x="1100" y="300" width="100" height="600" fill="url(#paint11_linear_448_163)"/>
						<rect x="1200" y="225" width="100" height="675" fill="url(#paint12_linear_448_163)"/>
						<rect x="1300" y="150" width="100" height="750" fill="url(#paint13_linear_448_163)"/>
						<rect x="1400" y="75" width="100" height="825" fill="url(#paint14_linear_448_163)"/>
						<rect x="1500" width="100" height="900" fill="url(#paint15_linear_448_163)"/>
						</g>
						<defs>
						<linearGradient id="paint0_linear_448_163" x1="49.9999" y1="0" x2="49.9999" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint1_linear_448_163" x1="150" y1="75" x2="150" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint2_linear_448_163" x1="250" y1="150" x2="250" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint3_linear_448_163" x1="350" y1="225" x2="350" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint4_linear_448_163" x1="450" y1="300" x2="450" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint5_linear_448_163" x1="550" y1="375" x2="550" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint6_linear_448_163" x1="650" y1="450" x2="650" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint7_linear_448_163" x1="750" y1="525" x2="750" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint8_linear_448_163" x1="850" y1="525" x2="850" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint9_linear_448_163" x1="950" y1="450" x2="950" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint10_linear_448_163" x1="1050" y1="375" x2="1050" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint11_linear_448_163" x1="1150" y1="300" x2="1150" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint12_linear_448_163" x1="1250" y1="225" x2="1250" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint13_linear_448_163" x1="1350" y1="150" x2="1350" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint14_linear_448_163" x1="1450" y1="75" x2="1450" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<linearGradient id="paint15_linear_448_163" x1="1550" y1="0" x2="1550" y2="900" gradientUnits="userSpaceOnUse">
						<stop stop-color="#E66901" stop-opacity="0"/>
						<stop offset="0.5" stop-color="#8B440A"/>
						<stop offset="1" stop-color="#FF7400" stop-opacity="0"/>
						</linearGradient>
						<clipPath id="clip0_448_163">
						<rect width="1600" height="900" fill="white"/>
						</clipPath>
						</defs>
					</svg>

				</div>
			</header>
			<Accreditations />
			<OnboardingHero />
			<SkillsDevelopmentSection />
			<BBBEESection />
			<LandingFAQ />
			<ContactSection />
		</>
	);
}
