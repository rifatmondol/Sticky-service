'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import SimpleParallax from 'simple-parallax-js'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RichText from '@/components/RichText'

import type { DetailedServicesBlock } from '@/payload-types'

gsap.registerPlugin(ScrollTrigger)

export const DetailedServices: React.FC<DetailedServicesBlock> = ({ services }) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || window.innerWidth <= 991) return

    const container = containerRef.current
    const items = gsap.utils.toArray<HTMLElement>('.wooprex-service-item', container)
    const totalItems = items.length

    // Set container height
    container.style.height = '100vh'

    // Set initial height for items
    items.forEach((item, i) => {
      gsap.set(item, {
        height: i < totalItems - 1 ? '100vh' : 'auto',
      })
    })

    // Store all ScrollTriggers to kill only these later
    const triggers: ScrollTrigger[] = []

    // Master timeline
    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 150',
        end: 'bottom top',
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    })

    items.forEach((item, i) => {
      if (i < totalItems - 1) {
        masterTl.to(
          item,
          {
            height: '0vh',
            ease: 'power1.inOut',
            duration: 3,
          },
          i,
        )

        // Save the ScrollTrigger instance
        triggers.push(masterTl.scrollTrigger!)
      }
    })

    // Cleanup only this component's ScrollTriggers
    return () => {
      triggers.forEach((st) => st.kill())
      container.style.height = 'auto'
    }
  }, [services])

  return (
    <section className="pt-36 px-5 md:pt-52 sm:px-8 bg-off-black relative z-[555]">
      <div className="container relative z-10" ref={containerRef}>
        <div className="flex flex-col gap-8">
          <div className="sticky top-28 z-[99999] bg-off-black">
            <h3 className="text-lg xl:text-xl text-dark-orange font-medium uppercase">
              OUR SERVICES
            </h3>
          </div>

          <div className="relative z-[999] bg-off-black sc-fixed-box">
            <div className="flex flex-col">
              {services?.map((service, index) => (
                <div
                  key={index}
                  className={`wooprex-service-item item-${index + 1} w-full overflow-hidden`}
                >
                  <div
                    className={`pt-8 border-t border-t-dark-gray flex flex-col md:flex-row gap-6 gap-y-14 w-full bg-off-black`}
                  >
                    <div className="md:w-6/12">
                      <h5 className="text-lg xl:text-xl text-dark-orange font-medium uppercase">
                        {service.topLabel}
                      </h5>
                      <h3 className="text-xl md:text-2xl xl:text-[40px] text-off-white font-medium uppercase mt-4">
                        {service.title}
                      </h3>

                      <div className="flex flex-col items-start gap-3 mt-14 md:mt-16">
                        {service.items?.map((item, i) => (
                          <Link
                            key={i}
                            href={item.link || '#'}
                            className="pb-3 text-[rgba(240,240,240,0.77)] font-regular text-lg lg:text-2xl xl:text-3xl border-b border-b-dark-gray"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="md:w-6/12">
                      <div className="pb-6 md:pb-16 xl:pb-[100px] md:ps-5 lg:ps-16 xl:ps-32">
                        {service.content && (
                          <RichText
                            data={service.content}
                            className="text-base lg:text-xl xl:text-[25px] leading-[1.4em] text-[#B7B7B7] font-regular"
                          />
                        )}
                      </div>
                      <div className="flex flex-col sm:flex-row justify-between gap-8 pt-6 border-t border-t-dark-gray">
                        <div className="order-2 sm:order-1">
                          <Link
                            href={service.buttonLink || '#'}
                            className="wooprex-btn white-btn text-base lg:text-xl"
                          >
                            {service.buttonText}
                            <Image src="/arrow-right.svg" alt="arrow" width={12} height={12} />
                          </Link>
                        </div>
                        <div className="order-1 sm:order-2">
                          {typeof service.image === 'object' && service.image?.url && (
                            <SimpleParallax
                              delay={1}
                              scale={1.2}
                              orientation={'up'}
                              transition="cubic-bezier(0,0,0,1)"
                            >
                              <Image
                                src={service.image.url}
                                alt={service.image.alt || 'service-image'}
                                width={400}
                                height={300}
                                className="w-[350px] max-w-full h-[300px] object-cover"
                              />
                            </SimpleParallax>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
